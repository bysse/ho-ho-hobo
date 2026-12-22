use axum::extract::ws::{Message, WebSocket, WebSocketUpgrade};
use axum::extract::State;
use axum::response::IntoResponse;
use axum::routing::get;
use axum::Router;
use futures_util::{SinkExt, StreamExt};
use hotswap_server::protocol::{ClientMsg, ServerMsg};
use hotswap_server::room::Room;
use std::collections::HashMap;
use std::sync::{Arc, Mutex};
use std::time::Duration;
use tokio::sync::mpsc;
use tower_http::services::{ServeDir, ServeFile};

type Rooms = Arc<Mutex<HashMap<String, Arc<Mutex<Room>>>>>;

#[tokio::main]
async fn main() {
    let port: u16 = std::env::var("PORT").ok().and_then(|p| p.parse().ok()).unwrap_or(8080);
    let static_dir = std::env::var("STATIC_DIR").unwrap_or_else(|_| "client/dist".into());
    let rooms: Rooms = Arc::default();

    // Simulate cables and send snapshots at 30 Hz.
    let tick_rooms = rooms.clone();
    tokio::spawn(async move {
        let mut iv = tokio::time::interval(Duration::from_millis(33));
        loop {
            iv.tick().await;
            let list: Vec<_> = tick_rooms.lock().unwrap().values().cloned().collect();
            for r in list {
                r.lock().unwrap().tick();
            }
        }
    });

    // Serves the built client too, so one small process hosts everything.
    let index = format!("{static_dir}/index.html");
    let app = Router::new()
        .route("/ws", get(ws_handler))
        .route("/healthz", get(|State(r): State<Rooms>| async move { format!("{{\"rooms\":{}}}", r.lock().unwrap().len()) }))
        .fallback_service(ServeDir::new(&static_dir).fallback(ServeFile::new(index)))
        .with_state(rooms);

    let listener = tokio::net::TcpListener::bind(("0.0.0.0", port)).await.expect("bind port");
    println!("hotswap server on http://localhost:{port} (ws at /ws, static from {static_dir})");
    axum::serve(listener, app).await.unwrap();
}

async fn ws_handler(ws: WebSocketUpgrade, State(rooms): State<Rooms>) -> impl IntoResponse {
    ws.max_message_size(16 * 1024).on_upgrade(move |socket| session(socket, rooms))
}

fn room_code(raw: &str) -> String {
    let code: String =
        raw.to_lowercase().chars().filter(|c| c.is_ascii_alphanumeric() || *c == '-').take(24).collect();
    if code.is_empty() { "lobby".into() } else { code }
}

async fn session(socket: WebSocket, rooms: Rooms) {
    let (mut sink, mut stream) = socket.split();
    let (tx, mut rx) = mpsc::unbounded_channel::<Arc<str>>();

    let writer = tokio::spawn(async move {
        while let Some(msg) = rx.recv().await {
            if sink.send(Message::Text(msg.as_ref().into())).await.is_err() {
                break;
            }
        }
        let _ = sink.close().await;
    });

    let mut joined: Option<(Arc<Mutex<Room>>, String)> = None;
    while let Some(Ok(frame)) = stream.next().await {
        let Message::Text(text) = frame else {
            if matches!(frame, Message::Close(_)) {
                break;
            }
            continue;
        };
        let Ok(msg) = serde_json::from_str::<ClientMsg>(&text) else { continue };
        match (&joined, msg) {
            (Some((room, pid)), msg) => room.lock().unwrap().handle(pid, msg),
            (None, ClientMsg::Hello { room, name }) => {
                let code = room_code(&room);
                // Lock order everywhere: room map, then room.
                let mut map = rooms.lock().unwrap();
                let room = map.entry(code.clone()).or_insert_with(|| Arc::new(Mutex::new(Room::new(code)))).clone();
                let pid = room.lock().unwrap().join(&name, tx.clone());
                drop(map);
                match pid {
                    Some(pid) => joined = Some((room, pid)),
                    None => {
                        let _ = tx.send(ServerMsg::Error { text: "That workshop is full (4 players)." }.json().into());
                        break;
                    }
                }
            }
            (None, _) => {}
        }
    }

    if let Some((room, pid)) = joined {
        let mut map = rooms.lock().unwrap();
        let mut r = room.lock().unwrap();
        r.leave(&pid);
        if r.is_empty() {
            map.remove(&r.code);
        }
    }
    drop(tx);
    let _ = writer.await;
}
