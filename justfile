# Good Vibes: small web games, one folder each. `just --list` for everything.

default:
    @just --list

# Serve the menu and the static games locally: http://localhost:8000 (Ho Ho Hobo needs `just hobo` for dev)
serve:
    python3 -m http.server 8000

# Ho Ho Hobo dev server with hot reload
hobo:
    just -f ho-ho-hobo/justfile dev

# Klockan on http://localhost:8001
klockan:
    cd klockan && python3 -m http.server 8001

# Hotswap: Rust server + Vite dev server
hotswap:
    hotswap/dev.sh

# Build the whole Pages site into dist/ (menu + games) and preview it at http://localhost:8000/goodvibes/
site base="/goodvibes/":
    scripts/build-site.sh {{base}}
    rm -rf .site-preview && mkdir -p .site-preview && cp -r dist ".site-preview{{base}}"
    @echo "Previewing at http://localhost:8000{{base}}"
    python3 -m http.server 8000 -d .site-preview

# Build the site and push it to the release branch for GitHub Pages: `just deploy`, `just deploy --no-push`
deploy *args:
    scripts/deploy.sh {{args}}
