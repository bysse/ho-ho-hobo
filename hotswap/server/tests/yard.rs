use hotswap_server::protocol::ClientMsg;
use hotswap_server::room::Room;
use serde_json::Value;
use std::sync::Arc;
use tokio::sync::mpsc::{unbounded_channel, UnboundedReceiver};

struct Client {
    id: String,
    rx: UnboundedReceiver<Arc<str>>,
    at: [f64; 2],
}

impl Client {
    fn join(room: &mut Room, name: &str) -> Client {
        let (tx, rx) = unbounded_channel();
        let id = room.join(name, tx).expect("room has space");
        let p = room.player(&id).unwrap().p;
        Client { id, rx, at: [p[0], p[2]] }
    }
    fn drain(&mut self) -> Vec<Value> {
        let mut v = vec![];
        while let Ok(m) = self.rx.try_recv() {
            v.push(serde_json::from_str(&m).unwrap());
        }
        v
    }
    fn errors(&mut self) -> Vec<String> {
        self.drain().into_iter().filter(|m| m["t"] == "error").map(|m| m["text"].as_str().unwrap().to_string()).collect()
    }
    fn pose(&mut self, room: &mut Room, x: f64, z: f64) {
        self.at = [x, z];
        room.handle(&self.id, ClientMsg::Pose { p: [x, 0.0, z], yaw: 0.0, moving: true, air: false });
        room.tick();
    }
    /// Walks through waypoints in small steps, ticking the room as a real client would.
    fn walk(&mut self, room: &mut Room, pts: &[[f64; 2]]) {
        for &p in pts {
            let d = ((p[0] - self.at[0]).powi(2) + (p[1] - self.at[1]).powi(2)).sqrt();
            let n = (d / 0.15).ceil().max(1.0) as usize;
            let s = self.at;
            for i in 1..=n {
                let k = i as f64 / n as f64;
                self.pose(room, s[0] + (p[0] - s[0]) * k, s[1] + (p[1] - s[1]) * k);
            }
        }
    }
    fn holding(&self, room: &Room) -> bool {
        room.player(&self.id).unwrap().holding.is_some()
    }
}

fn grab(room: &mut Room, c: &mut Client, cable: &str, end: usize) {
    room.handle(&c.id, ClientMsg::Grab { cable: cable.into(), end });
    assert!(c.holding(room), "grab {cable}: {:?}", c.errors());
}

fn plug(room: &mut Room, c: &mut Client, m: &str, p: &str) {
    room.handle(&c.id, ClientMsg::Plug { m: m.into(), p: p.into() });
    assert!(!c.holding(room), "plug {m}.{p}: {:?}", c.errors());
    room.tick();
}

#[test]
fn one_player_can_solve_the_yard_by_walking_it() {
    let mut room = Room::new("t".into());
    let mut a = Client::join(&mut room, "Ada");

    // Power the pump from the second dynamo.
    a.walk(&mut room, &[[-6.0, 15.3]]);
    grab(&mut room, &mut a, "c2", 1);
    a.walk(&mut room, &[[0.3, 12.6]]);
    plug(&mut room, &mut a, "pump", "pin");
    assert_eq!(room.sim().active["pump"], true);

    // Run the hose around the shed to the duck.
    a.walk(&mut room, &[[0.3, 13.9], [3.8, 13.9]]);
    grab(&mut room, &mut a, "h1", 1);
    a.walk(&mut room, &[[4.5, 12.0], [6.3, 4.4], [12.2, 3.4]]);
    let hose = room.cable_views().into_iter().find(|c| c.id == "h1").unwrap();
    assert!(!hose.anchors.is_empty(), "the hose wraps the shed corner");
    assert!(hose.used <= hose.length);
    plug(&mut room, &mut a, "duck", "win");
    assert_eq!(room.sim().active["duck"], true);

    // Long cable from the first dynamo through the gap in the wall to the lamp.
    a.pose(&mut room, -10.0, 7.0); // not carrying anything: teleporting is fine for the test
    grab(&mut room, &mut a, "c1", 1);
    a.walk(&mut room, &[[-8.0, 2.5], [-3.0, 0.8], [-3.0, -1.0], [4.6, -5.7]]);
    plug(&mut room, &mut a, "lamp", "pin");

    let msgs = a.drain();
    assert!(room.sim().solved, "solved: {:?}", room.sim());
    assert!(msgs.iter().any(|m| m["t"] == "event" && m["kind"] == "solved"));
}

#[test]
fn walking_past_the_cable_length_clamps_then_yanks_the_plug() {
    let mut room = Room::new("t".into());
    let mut a = Client::join(&mut room, "Ada");
    a.walk(&mut room, &[[-6.0, 15.3]]);
    grab(&mut room, &mut a, "c2", 1);
    // c2 is 12 m long from the dynamo socket at (-7.05, 14). Walk east (clear of the crate) to
    // 12.8 m away: the end is clamped, still held.
    a.walk(&mut room, &[[-6.0, 13.0], [-7.05 + (12.8f64 * 12.8 - 1.0).sqrt(), 13.0]]);
    assert!(a.holding(&room));
    let c2 = room.cable_views().into_iter().find(|c| c.id == "c2").unwrap();
    assert!(c2.used <= 12.0 + 1e-6, "used {}", c2.used);
    // Way past the limit in one jump (lag, teleport): the plug pops out.
    a.pose(&mut room, -7.05 + 16.0, 13.0);
    assert!(!a.holding(&room));
    assert!(a.drain().iter().any(|m| m["t"] == "event" && m["kind"] == "pop"));
}

#[test]
fn hot_swap_and_plug_rules() {
    let mut room = Room::new("t".into());
    let mut a = Client::join(&mut room, "Ada");
    let mut b = Client::join(&mut room, "Bob");
    // Grab the plugged end of the hose at the pump: unplugs it (hot-swap).
    a.walk(&mut room, &[[3.5, 12.0]]);
    grab(&mut room, &mut a, "h1", 0);
    // Bob can't take the end Ada holds.
    b.walk(&mut room, &[[3.5, 12.3]]);
    room.handle(&b.id, ClientMsg::Grab { cable: "h1".into(), end: 0 });
    assert!(b.errors().iter().any(|e| e.contains("Someone else")));
    // Water into a power socket is refused.
    a.walk(&mut room, &[[0.3, 12.0]]);
    room.handle(&a.id, ClientMsg::Plug { m: "pump".into(), p: "pin".into() });
    assert!(a.errors().iter().any(|e| e.contains("water into power")));
    // Dropping leaves it loose on the ground.
    room.handle(&a.id, ClientMsg::Drop);
    assert!(!a.holding(&room));
    // Leaving releases whatever you hold.
    b.walk(&mut room, &[[0.3, 12.2]]);
    grab(&mut room, &mut b, "h1", 0);
    room.leave(&b.id);
    let h1 = room.cable_views().into_iter().find(|c| c.id == "h1").unwrap();
    assert_eq!(h1.ends[0].state, "loose");
}

#[test]
fn hose_wraps_the_shed_on_a_shallow_approach() {
    // The path a real client took: hugging the shed's west wall, then turning east past its
    // corner at a shallow angle. This once slipped through the corner without wrapping.
    let mut room = Room::new("t".into());
    let mut a = Client::join(&mut room, "Ada");
    a.walk(&mut room, &[[3.8, 13.9]]);
    grab(&mut room, &mut a, "h1", 1);
    a.walk(&mut room, &[[4.5, 12.0], [5.9, 6.1], [6.22, 4.74], [6.33, 4.63], [6.8, 4.46], [12.0, 3.5]]);
    let hose = room.cable_views().into_iter().find(|c| c.id == "h1").unwrap();
    assert!(!hose.anchors.is_empty(), "the hose must wrap the shed corner");
}
