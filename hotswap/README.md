# Hotswap

A low-poly co-op game for 1–4 players in the browser: grab a plug, run, and bring odd machines
back to life. The concept is in [docs/concept.md](docs/concept.md).

The current build is milestone 1, "run with a plug": a fenced yard with two dynamos, a pump,
a lamp and a duck fountain. Each player has a 3rd-person character. You carry cable and hose
ends around; lines wrap around posts, walls and machines, have a hard length limit that stops
you (or yanks the plug out of your hands), and plug into sockets. Pulling a plugged end
unplugs it (hot-swap).

## Layout

- `server/` — Rust (tokio + axum). Owns the world, cables (wrapping, length, plugging) and the
  flow simulation. In milestone 1 each client moves its own character and reports its pose;
  the server owns everything to do with cables. One small process serves the WebSocket
  (`/ws`) and the built client. Idles at ~5 MB RSS.
- `client/` — TypeScript + Three.js + Vite. Renders the world and runs your own character
  (movement, collision, camera); everything else comes from the server. `client/src/protocol.ts` mirrors
  `server/src/protocol.rs` by hand; keep them in sync.

Cable wrapping (`server/src/cable.rs`): a line is a polyline from end to end through obstacle
corners. When the segment to a moving end is blocked, it bends around the tangent corner on
the side it came from; when a bend straightens out (its turn direction flips), the corner is
released.

## Run

Dev (hot reload for the client):

    ./dev.sh            # then open http://localhost:5173

Production-style single process:

    (cd client && npm install && npm run build)
    cd server && cargo run --release   # http://localhost:8080 (PORT, STATIC_DIR env vars)

Open the URL in several tabs or machines and enter the same workshop code (or use
"Copy link").

## Controls

WASD move · Shift run · Space jump · E or click: pick up / plug in / drop · Q drop ·
mouse look (click the game to capture the mouse) · wheel zoom.

## Tests

    cd server && cargo test       # wrapping, length limits, plug rules, a scripted solve of the yard
    cd client && npm run typecheck

The world is defined in `server/src/world.rs`. When you change it, keep the scripted solve in
`server/tests/yard.rs` passing, so the test proves the yard can still be completed.
