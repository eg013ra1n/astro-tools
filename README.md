# Atlas of astronomy software

A catalog of astronomy software for [tools.artfrom.space](https://tools.artfrom.space): what each tool does, where to download it, its documentation, source code and videos.

Every tool is one Markdown file. The site, the map and the search are built from these files: a category is a galaxy, a group is a constellation, a tool is a star, a category of its plugins is a planet, and the plugins are the moons.

| Path | What it holds |
|---|---|
| `tools/<name>/index.md` | One tool |
| `categories.yml` | Galaxies and the constellations inside them |
| `tags.yml` | Allowed tags |
| `data/releases.json` | Latest versions, written by a script |
| `site/` | The website (Astro). `site/src/assets/galaxies/` holds the pictures of the galaxies, painted by `site/scripts/galaxies.mjs` |
| `site/COLORS.md` | What each color is for |
| `scripts/` | Release and link checks |

To add or correct a tool, read [CONTRIBUTING.md](CONTRIBUTING.md).

## Run it on your computer

You need Node.js 22.23 or newer.

```sh
cd site
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # checks every file and the colors, writes site/dist
npm run preview    # serves site/dist, with full-text search
npm run galaxies   # repaints the galaxies after a change of their look in categories.yml
```

Run these from the repository root:

```sh
node scripts/update-releases.mjs   # refresh data/releases.json
node scripts/check-links.mjs       # look for dead links
```

## How the site works

Every galaxy, tool and group of plug-ins is a page of its own with all its text in it: `/capture/`, `/nina/`, `/nina/focus-and-optics/`. One plug-in is an anchor there: `/nina/focus-and-optics/#hocus-focus`. The pages work without JavaScript, and search engines read them as they are.

With JavaScript, a click on an internal link swaps only the text while the map and the dial move on. The code is in `site/src/scripts/`:

| File | What it does |
|---|---|
| `state.ts` | Where the visitor is, addresses, filters, search. Loads `/atlas.json` |
| `app.ts` | Moves between pages, shows results, keyboard and touch |
| `dial.ts` | The lists around the black hole |
| `hole.ts` | The black hole, a WebGL shader |
| `map.ts` | The galaxies, stars, planets and moons |

## Publishing

`.github/workflows/site.yml` checks each pull request. It publishes `main` to GitHub Pages after every push and once a day, so new releases appear by themselves. `.github/workflows/links.yml` checks the links every Monday, opens an issue when one is dead and closes it when all work again.

### First time

1. Push this repository to `eg013ra1n/astro-tools`, public. If you pick another name, change `REPO` in `site/src/lib/catalog.ts`.
2. In Settings, Pages, set Source to "GitHub Actions".
3. On the same page, set the custom domain to `tools.artfrom.space`.
4. In the DNS of `artfrom.space`, add a CNAME record: `tools` to `eg013ra1n.github.io`. In Cloudflare, set it to "DNS only" until GitHub has issued the certificate.
5. In Actions, run the Site workflow, then turn on "Enforce HTTPS".

The site works only at the root of a domain. It will look broken at `eg013ra1n.github.io/astro-tools/` before the domain is connected.

GitHub turns off scheduled workflows in a public repository after 60 days without activity. If versions stop updating, turn the Site and Links workflows on again in the Actions tab.

## License

The code is under the [MIT license](LICENSE). The texts in `tools/` and the pictures of the galaxies are under [CC BY 4.0](tools/LICENSE): use them freely and name this atlas as the source. Names, logos and screenshots of the tools belong to their owners.
