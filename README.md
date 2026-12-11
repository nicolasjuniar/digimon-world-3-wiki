# Digimon World 3 Wiki

A complete, well-organized community wiki for **Digimon World 3** — released in 2002 for the original
PlayStation and known in Europe as **Digimon World 2003**. Built with Next.js and Tailwind CSS, with a
light/dark theme and all reference data bundled into the site, so it runs without an internet connection.

## Features

- **25-part walkthrough** — from choosing a starter pack in the MAGAMI Online Center to the final battle
  against Galacticmon. Each part has a table of contents, quick guide and full walkthrough text.
- **Game mechanics** — all 13 attributes, gyms and the main story bosses.
- **Digivolutions** — a dedicated digivolution tree for each of the seven starters (Agumon, Guilmon,
  Kotemon, Kumamon, Monmon, Patamon and Renamon).
- **Item database** — accessories, weapons and shields, body gear, consumables, head gear, important
  items and the five epic weapon quest lines.
- **Extras** — optional bosses and the postgame Legendary Gym.
- **Game database** — Digimon roster, card battle rules and card list, locations, characters, reception
  and trivia.
- **Overview** — release information, story, gameplay rules, stats and card battle system.
- **Search** — client-side search across every page in the wiki.
- **Theme** — light and dark modes with a no-flash initializer and a persistent preference.
- **Local-first** — content is pre-rendered into static HTML and the service worker caches assets, so the
  whole wiki continues to work without a network connection.
- **Screenshots** — 686 in-game screenshots from the source guides plus section artwork are bundled as WebP,
  so guide images are shown directly in the walkthroughs without loading anything remotely.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, static export) |
| Styling | Tailwind CSS 3 with CSS-variable theming |
| Icons | lucide-react |
| Markdown | react-markdown + remark-gfm |
| Hosting | Any static file server (`npm start` uses `serve`) |

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

To produce a deployable static build:

```bash
npm run build
npm start        # serves the generated out/ folder on port 3000
```

The entire site is written to `out/` as static HTML, CSS and JavaScript.

## Project structure

```
.
├── public/
│   ├── icons/icon.svg          # App icon
│   ├── images/                 # Bundled WebP screenshots and section artwork
│   ├── manifest.webmanifest    # Web app manifest
│   └── sw.js                   # Service worker (asset caching)
├── scripts/
│   ├── download-images.sh      # Downloads and converts source screenshots to WebP
│   └── prepare-data.mjs        # Cleans scraped pages into JSON data files
├── scraped/                    # Raw source pages kept for reproducibility
├── src/
│   ├── app/                    # Routes (walkthrough, mechanics, items, etc.)
│   ├── components/             # Header, Footer, Markdown renderer, TOC, cards
│   ├── data/                   # Generated JSON consumed by every page
│   └── lib/data.js             # Shared data helpers and search index
├── next.config.mjs
├── tailwind.config.js
└── README.md
```

## Data pipeline

The raw source pages are stored in `scraped/`. `scripts/prepare-data.mjs` removes site navigation,
footers and remote image links from those pages, keeps the guide text and tables, rewrites source links to
internal routes and writes the following files into `src/data/`:

- `walkthrough.json` — 25 parts
- `mechanics.json` — attributes, gyms, bosses
- `digivolutions.json` — seven starter trees
- `items.json` — seven item categories
- `epic-weapons.json` — five epic weapon guides
- `extras.json` — optional bosses, Legendary Gym
- `database.json` — Digimon, cards, locations, characters, trivia
- `overview.json`, `references.json` — game information

To rebuild the data after editing anything in `scraped/`:

```bash
npm run prepare-data
npm run build
```

Screenshot images live in `public/images/dw3/` and are referenced by path from the generated JSON. To fetch
them again from the source site (requires `curl` and `cwebp`):

```bash
npm run download-images
npm run prepare-data
npm run build
```

External hyperlinks are intentionally not preserved: the referenced information is kept as plain text
inside this wiki instead.

## Sources

- [StratsWiki — Digimon World 3](https://stratswiki.com/digimon-world-3/) — walkthrough, mechanics,
  digivolutions, items, epic weapons and side quests.
- [Wikimon — Digimon World 3: The Door of A New Adventure](https://wikimon.net/Digimon_World_3) — game
  information, story, gameplay, roster, cards, locations, characters and trivia.
- [Wikipedia — Digimon World 3](https://en.wikipedia.org/wiki/Digimon_World_3) — background and reception.
- [GameFAQs — Digimon World 3](https://gamefaqs.gamespot.com/ps/562323-digimon-world-3/faqs) — community
  FAQ directory (the site blocks automated requests, so no text was copied from it).

Digimon and all related marks are trademarks of Bandai Namco Entertainment. This is an unofficial fan-made
reference and is not affiliated with Bandai Namco.
