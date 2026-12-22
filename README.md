# Good Vibes

Small web games, one folder each. The GitHub Pages site opens on a menu (`index.html`) that
links to every game that runs as a static site.

| Folder | Game | On the site |
| --- | --- | --- |
| [`ho-ho-hobo/`](ho-ho-hobo/) | Broke Santa on a tiny snowy planet (Three.js, Vite) | yes |
| [`klockan/`](klockan/) | Learn to read the clock, in Swedish (plain HTML, no build) | yes |
| [`hotswap/`](hotswap/) | Co-op cable-and-machines puzzler (Rust server + Three.js) | no: needs its server |

## Run

```sh
just hobo          # Ho Ho Hobo dev server
just klockan       # Klockan on http://localhost:8001
just hotswap       # Hotswap server + client
just site          # build the whole Pages site and preview it at http://localhost:8000/goodvibes/
just deploy        # build the site and push it to the `release` branch
```

Each game folder has its own README and tooling.

## Deploy

`just deploy` needs a clean working tree and an `origin` remote on GitHub. It runs
`scripts/build-site.sh` with the base path `/<repo>/` (override with `--base /path/` or
`DEPLOY_BASE`), commits `dist/` to the `release` branch without touching your checkout, pushes it
and prints the Pages URL. `--no-push` stops before pushing. GitHub Pages serves the `release`
branch from the root.

## Adding a game

1. Put it in its own folder.
2. Add a build or copy step to `scripts/build-site.sh` that puts it in `dist/<folder>/`. Build
   tools need the base path `${base}<folder>/`; plain static files need only relative links.
3. Add a card to `index.html`.
