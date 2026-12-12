# GeoGame

A tiny static collection of games built on Barcelona open data. The first one is
**Més Gran**: two names appear; pick the one with the higher average age. Ten
rounds, streaks, a personal record and a Catalan/English interface.

## Play it

No build step and no dependencies. Open `index.html` directly in a browser, or
serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

The homepage links to each game. Més Gran lives at
[`games/mes-gran/index.html`](games/mes-gran/index.html).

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
data.js                     Generated name/age/people data (shared)
data/noms_edat_freq.csv     Source dataset
scripts/build-data.mjs      CSV → data.js generator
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
scores (Més Gran uses `mesgran.record`).

## How Més Gran works

- Every round shows two names drawn from 3,565 unique names.
- The game reveals both average ages and the number of people with each name.
- Each run lasts 10 rounds. The number of correct answers and the best streak
  are tracked.
- The best score is stored in `localStorage`.
- Keyboard shortcuts: `1`/`2` (or `A`/`D`, or the arrow keys) pick a card,
  `Enter` advances. On the results screen, `R` replays.

## Data

Source file: [`data/noms_edat_freq.csv`](data/noms_edat_freq.csv).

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

The script has no external dependencies.

## Notes

- The site works from `file://` because the data is loaded as a regular script
  instead of being fetched at runtime.
- Sharing uses the Web Share API when available and falls back to the
  clipboard.
- The layout respects `prefers-reduced-motion` and includes focus styles,
  keyboard controls and an `aria-live` feedback region.
