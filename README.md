# 🌳 Midwest Trees

A static, dependency-free study app (plain HTML, CSS and JavaScript) for learning to identify the trees of the US Midwest — and what each one is good for: edible nuts, fruit and syrup, traditional medicine, and wood, craft and practical uses, along with the toxic parts and look-alikes to watch out for.

## Features

- **Field guide**: 66 species. Search names or uses (try “syrup”, “dye” or “cough”) and filter by group, habitat, use or how well you know them. Each species page has field-ID tips (leaves, bark, buds, fruit), a **Uses** section, cautions, facts, other common names, a photo gallery and links to Wikipedia and iNaturalist.
- **Uses**: every tree has notes under 🍽️ food & drink, 🌿 traditional medicine and/or 🛠️ wood, craft & practical uses, plus a ⚠️ caution where parts are toxic or a dangerous look-alike exists.
- **Flashcards**: spaced repetition with a 5-box Leitner system. The front of a card can be a photo, a field description, a use (“which tree is good for this?”) or the tree's name; the back shows ID tips and uses. Decks can be built from a group or a use (e.g. only edible trees). Cards that are due come first, then new ones.
- **Quiz**: four modes (photo → name, name → photo, description → name, use → name), with streaks and scores. Wrong answers can be sent straight to a flashcard session.
- **Progress**: saved in `localStorage`, so it needs no account or backend.
- Keyboard shortcuts, light/dark theme, mobile layout. The description quiz still works when photos can't load.

### Where the photos come from

The repo contains no photos. The browser loads them at runtime:

1. The lead image and summary of the **Wikipedia** article (REST summary API), and
2. Extra community photos from **iNaturalist**, each with its own credit and license.

Every photo links to its source. Responses are cached in `localStorage` for 30 days, and requests are rate-limited so the app stays polite to both APIs. Any image that fails to load is skipped; if none load, flashcards and quizzes show the tree's field description instead.

## Run locally

ES modules need an HTTP server (opening `file://` won't work):

```sh
python3 -m http.server 8000   # or: npm start
# open http://localhost:8000
```

Check the species data:

```sh
node scripts/validate-data.mjs   # or: npm run validate
```

## Project layout

```
index.html               app shell
css/styles.css           all styles (light + dark themes)
js/data.js               species data (edit this to add trees)
js/media.js              Wikipedia / iNaturalist lookup and caching
js/store.js              spaced-repetition progress and preferences
js/app.js                hash router and views
scripts/validate-data.mjs  data checks (run in CI)
.github/workflows/deploy.yml
```

### Adding a tree

Add an entry to `SPECIES` in `js/data.js`. Use the scientific name as `sci`; photos are looked up by it. Give it a `uses` object with at least one of `edible`, `medicinal` or `practical` (arrays of short notes), and a `caution` if any part is toxic or easily confused with something dangerous. Keep medicinal notes to traditional or studied uses — no doses or recommendations. If the Wikipedia article title is different, set `wiki`. Each group needs at least 4 species so quizzes have good wrong answers. Then run the validator.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` does the following:

- **On every PR to `main`**: validates the data and assembles the site, without deploying.
- **On push / merge to `main`**: validates, then deploys to GitHub Pages.
- Can also be started by hand from the Actions tab.

One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

The site will be served at `https://<owner>.github.io/<repo>/`. All paths are relative, so it works from a sub-path.

## Disclaimer

The field notes are for learning, not advice. Never eat, drink or treat yourself with a wild plant on the strength of an app: buckeye nuts, raw Kentucky coffeetree seeds and black cherry pits are all poisonous, and several "medicinal" trees contain compounds that are harmful in quantity or interact with medicines. Check with a doctor before using any plant medicinally.
