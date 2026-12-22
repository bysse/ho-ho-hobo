#!/usr/bin/env bash
# Runs the Rust server (port 8080) and the Vite dev server (proxies /ws to it) together.
set -euo pipefail
cd "$(dirname "$0")"
[ -d client/node_modules ] || (cd client && npm install)
(cd server && cargo run) &
SERVER=$!
trap 'kill $SERVER 2>/dev/null' EXIT
cd client && npm run dev
