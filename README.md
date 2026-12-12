# GeoGame

A tiny static collection of games built on Barcelona open data. The first one is
**Més Gran**: two names appear; pick the one with the higher average age. Ten
rounds, streaks, a personal record and a Catalan/English interface. The second
is **Troba el Barri**: we name a neighbourhood and you click it on a map of the
city's 73 neighbourhoods and 10 districts. Five rounds, three attempts per
neighbourhood and more points the fewer attempts you need. The third is
**Ruta Metro**: get an origin and destination metro station and name the stops
along the way without making 5 mistakes.
The fourth is **Renda: més o menys**: compare the disposable income of two
Barcelona census sections and build an endless streak until you miss.

## Play it

No build step and no dependencies. Open `index.html` directly in a browser, or
serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

The homepage links to each game. Més Gran lives at
[`games/mes-gran/index.html`](games/mes-gran/index.html), Troba el Barri at
[`games/troba-el-barri/index.html`](games/troba-el-barri/index.html) and Ruta
Metro at [`games/ruta-metro/index.html`](games/ruta-metro/index.html).

## Project layout

```
index.html                  Homepage and game catalog
base.css                    Shared theme, header, footer and buttons
home.css                    Homepage layout
home.js                     Homepage language switch and live data stats
games/
  mes-gran/
    index.html              Game markup
    game.css                Game-specific styles
    app.js                  Game logic, i18n, scoring, sharing and confetti
  troba-el-barri/
    index.html              Game markup
    game.css                Map game styles
    app.js                  Map rendering, game logic, i18n and scoring
  ruta-metro/
    index.html              Game markup
    game.css                Metro route game styles
    app.js                  Network routing, progressive map, i18n and scoring
data.js                     Generated name/age/people data (shared)
barris.js                   Generated neighbourhood/district map paths (shared)
metro.js                    Generated metro lines, stations and edges (shared)
data/noms_edat_freq.csv     Source dataset for Més Gran
data/barcelona/BarcelonaCiutat_Barris.json       Neighbourhood boundaries
data/barcelona/BarcelonaCiutat_Districtes.json   District boundaries
data/metro/                 Source datasets for Ruta Metro (TMB lines & stations)
scripts/build-data.mjs      CSV → data.js generator
scripts/build-barris.mjs    Boundary GeoJSON → barris.js generator
scripts/build-metro.mjs     Metro GeoJSON → metro.js generator
favicon.svg                 Site icon
```

## Adding a game

1. Create a folder under `games/`, for example `games/my-game/`, with its own
   `index.html`, styles and script.
2. Link the shared theme first (`../../base.css`) and load shared assets with
   paths relative to the game folder (`../../data.js`, `../../favicon.svg`).
3. Add a `.game-card` to `index.html` pointing at the new page. Copy the Més
   Gran card as a template.
4. Add any card text to the `I18N` object in `home.js` if it needs translating.

Language choice is stored under the shared `geogame.lang` key, so it carries
across the homepage and every game. Each game can keep its own storage keys for
scores (Més Gran uses `mesgran.record`, Troba el Barri uses `trobabarri.record`
and Ruta Metro uses `rutametro.record`).

## How Més Gran works

- Every round shows two names drawn from 3,565 unique names.
- The game reveals both average ages and the number of people with each name.
- Each run lasts 10 rounds. The number of correct answers and the best streak
  are tracked.
- The best score is stored in `localStorage`.
- Keyboard shortcuts: `1`/`2` (or `A`/`D`, or the arrow keys) pick a card,
  `Enter` advances. On the results screen, `R` replays.

## How Troba el Barri works

- The map is drawn from the official neighbourhood and district boundary files,
  projected and stored as SVG paths in `barris.js`.
- Each run samples 5 different neighbourhoods out of the 73 in the city.
- The prompt names a neighbourhood; click its area on the map. District borders
  are drawn with thicker golden lines as orientation.
- Each neighbourhood allows 3 attempts. A wrong click stays red, shows the name
  of the neighbourhood you picked on the map, and you can try again; a correct
  answer is worth 3, 2 or 1 point depending on how many attempts you needed.
- When the round ends, the correct neighbourhood turns green and the target
  district is highlighted. The neighbourhood's name is shown on the map and the
  feedback names its district.
- The best score (out of 15) is stored in `localStorage` under
  `trobabarri.record`.
- Map areas are focusable: use `Tab`, then `Enter` or `Space` to pick one.
  `Enter` advances after an answer and `R` replays on the results screen.

## How Ruta Metro works

- Built from the 10 Barcelona Metro lines (`L1`–`L11`) and 138 metro stations in
  [`data/metro/linies_metro.json`](data/metro/linies_metro.json) and
  [`data/metro/estacions_metro.json`](data/metro/estacions_metro.json).
- Each game picks an origin and destination pair 4–8 stops apart and shows their
  lines.
- Type the stations you pass through step by step (with accent-insensitive
  matching and an autocomplete list). Both shortest-stop routes and
  fewest-transfer routes are accepted.
- You can make up to 5 errors (wrong direction or skipped stop) before losing
  the game; when lost, the remaining optimal route is revealed on the map.
- The best win streak is stored in `localStorage` under `rutametro.record`.

## Data

Source files for Més Gran: [`data/noms_edat_freq.csv`](data/noms_edat_freq.csv).

- `NOM` is the name and `Valor` is the average age.
- Some names appear twice because the source dataset splits rows by `SEXE`
  (sex). The build script merges those rows into one value using a
  **frequency-weighted mean**, with `Valor_Freq` (number of people) as the
  weight. This gives every name a single representative average age.
- No names are filtered out; all 3,565 names in the source are playable.

`data.js` holds the compact generated payload used by the site. Regenerate it
after changing the CSV:

```bash
node scripts/build-data.mjs
```

Source files for Troba el Barri:
[`data/barcelona/BarcelonaCiutat_Barris.json`](data/barcelona/BarcelonaCiutat_Barris.json) and
[`data/barcelona/BarcelonaCiutat_Districtes.json`](data/barcelona/BarcelonaCiutat_Districtes.json).
The geometries are ETRS89 / UTM zone 31N. They are kept in planar coordinates,
flipped vertically for SVG and rounded to whole metres. Regenerate the map
payload after changing either file:

```bash
node scripts/build-barris.mjs
```

Both scripts have no external dependencies.

## Notes

- The site works from `file://` because the data is loaded as a regular script
  instead of being fetched at runtime.
- Sharing uses the Web Share API when available and falls back to the
  clipboard.
- The layout respects `prefers-reduced-motion` and includes focus styles,
  keyboard controls and an `aria-live` feedback region.
