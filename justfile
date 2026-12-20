# Ho Ho Hobo. Run `just` to play.

# Install dependencies if needed, start the dev server and open the game in the browser
default: dev

# Start the dev server with hot reload and open the browser
dev: install
    npx vite --open

# Build and serve the production version
play: build
    npx vite preview --open

# Type-check and build into dist/
build: install
    npm run build

# Build for GitHub Pages and push dist/ to the release branch: `just deploy`, `just deploy --no-push`, `just deploy --base /x/`
deploy *args: install
    scripts/deploy.sh {{args}}

# Regenerate models with Blender: `just models` for all, `just models santa tree` for some
models *names:
    blender --background --python blender/make_models.py -- {{names}}

# Render a PNG preview of every model into previews/
previews *names:
    blender --background --python blender/render_previews.py -- previews {{names}}

# Install npm packages only when package.json or the lockfile changed
install:
    #!/usr/bin/env bash
    set -euo pipefail
    if [ ! -d node_modules ] || [ package.json -nt node_modules ] || [ package-lock.json -nt node_modules ]; then
        npm install
        touch node_modules
    fi

# Remove build output and previews
clean:
    rm -rf dist previews
