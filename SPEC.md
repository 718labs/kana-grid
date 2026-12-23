# Kana Grid — SPEC

Live: https://718labs.github.io/kana-grid/

## Purpose / audience
Japanese script trainer. Goal: read magazines and newspapers. Audience: Japanese learners (Akito converses but not at native level).

## Feature set (as built)
- Hiragana, katakana, all 2,136 joyo kanji in frequency order, 8,022 JLPT N5–N1 vocabulary words.
- SM-2-like spaced repetition; frequency curriculum; milestones at 500/1,000/2,000 kanji; 2,136-cell kanji grid; dictionary; speed reading; confusion-pair drills.
- Answer by romaji typing (Hepburn variants accepted) or tap-kana keyboard. Listening reviews via speech synthesis.
- Stroke order: animated diagrams for every kana and all 2,136 kanji (replay, speed, numbered stroke starts, ghost outline, trace practice with coverage scoring). Data: KanjiVG (CC BY-SA 3.0), `data/strokes-kana.json` with app, `data/strokes-kanji.json` lazy-loaded.
- Example sentences: real Tatoeba sentences (CC BY 2.0 FR), Japanese <=40 chars, up to 2 per word, 7,136/8,022 vocab coverage (89.0%); no template filler where no corpus sentence exists. Target word highlighted; sentence-reading reviews.
- Data sources: kanji davidluzgouveia/kanji-data (KANJIDIC-derived); vocab jamsinclair/open-anki-jlpt-decks; strokes KanjiVG; sentences Tatoeba. Attributions in README/footer — keep them.
- PWA: works offline after first load (service worker, cache `kanagrid-20261223-1717e7a`).

## Design / UX rules (718labs family)
- Responsive, modern, clean design; phone-first.
- Dark Grid family look where applicable; PNG favicon/apple-touch-icon (Safari ignores SVG-only favicons).
- No horizontal scrolling for code/content on a 360px phone; short code lines (<=41 chars) where code is shown.
- Content voice: plain, specific, no AI tells. Banned: "wearing a costume", "wearing [x]'s clothes", "in disguise" and that cute-metaphor family; verbal tics ("here's the thing", "the whole ___", "sit with that"); em-dash overuse; antithesis as a default move.

## Tech constraints
- Static site, vanilla JS, no build step, zero external requests.
- Deploy: GitHub Pages from `main` root under 718labs; relative paths only.
- Asset cache-busting: `index.html` loads `style.css` and `app.js` with a shared `?v=YYYYMMDD-<short-sha>` query (currently `?v=20261223-1717e7a`). **Bump that version in `index.html` whenever `style.css` or `app.js` changes**, and bump the `sw.js` CACHE name and its precached asset URLs to match, so browsers and the service worker never serve stale CSS/JS.

## Storage
localStorage key `kanagrid.v1`, with export/import. No account, nothing uploaded.

## Monetization stance
Free currently. Closest Grid to a consumer product: language apps charge; paid layer candidates are SRS sync, listening drills, JLPT mock tests. Not built.

## Open / next
- Paid-tier decision pending (see monetization).
