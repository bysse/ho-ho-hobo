#!/usr/bin/env bash
# Build the GitHub Pages site into dist/: the menu at the root and one folder per game.
#
# Usage: scripts/build-site.sh BASE
#   BASE  the site's URL path, starting and ending with '/', e.g. /goodvibes/
#
# To add a game: add a build step below and a card in index.html.
set -euo pipefail

base="${1:?usage: build-site.sh BASE}"
case "$base" in /*/|/) ;; *) echo "build-site: BASE must start and end with '/': $base" >&2; exit 2 ;; esac

cd "$(dirname "$0")/.."
rm -rf dist
mkdir -p dist

# Menu
cp index.html dist/

# Ho Ho Hobo: Vite build with the game's own sub-path as base
just -f ho-ho-hobo/justfile install
(cd ho-ho-hobo && npm run build -- --base "${base}ho-ho-hobo/")
cp -r ho-ho-hobo/dist dist/ho-ho-hobo

# Klockan: plain static files, no build. audio/ only exists once the clips are labelled.
mkdir -p dist/klockan
cp -r klockan/index.html klockan/style.css klockan/js dist/klockan/
[ ! -d klockan/audio ] || cp -r klockan/audio dist/klockan/

# Hotswap needs its Rust server, so it is not part of the static site.

touch dist/.nojekyll
echo "build-site: dist/ ready for base $base"
