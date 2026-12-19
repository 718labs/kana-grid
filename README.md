# Kana Grid
Japanese script trainer: hiragana, katakana, all 2,136 jōyō kanji (frequency order), 8,022 JLPT words, SM-2 spaced repetition. Goal: read magazines and newspapers.
Answer by romaji typing (variants accepted) or tap-kana keyboard. Listening reviews via speech synthesis. Progress in localStorage (`kanagrid.v1`) with export/import. Works offline after first load (service worker).

## Stroke order
Animated stroke-order diagrams for every kana and all 2,136 jōyō kanji in lessons, review feedback, and detail views: replay, speed control, numbered stroke starts, ghost outline, and a trace-practice mode with coverage scoring.
Data: [KanjiVG](https://kanjivg.tagaini.net) stroke paths, extracted to compact JSON (`data/strokes-kana.json` loads with the app; `data/strokes-kanji.json` lazy-loads on first kanji view). KanjiVG is © Ulrich Apel and contributors, licensed CC BY-SA 3.0; the extracted stroke data in this repo is distributed under the same license.

## Example sentences
Real Japanese–English example sentences from [Tatoeba](https://tatoeba.org) (CC BY 2.0 FR), matched to vocabulary words (including verb stems), Japanese ≤40 characters, up to 2 per word in `data/sentences.json` (lazy-loaded). Coverage: 7,136 of 8,022 vocabulary entries (89.0%); words without a corpus sentence show none rather than a template. Shown in vocab lessons, review feedback, and dictionary detail with the target word highlighted; occasional sentence-reading reviews ask for the highlighted word's reading.

## Data sources
Kanji: davidluzgouveia/kanji-data (KANJIDIC-derived). Vocabulary: jamsinclair/open-anki-jlpt-decks JLPT lists. Stroke order: KanjiVG (CC BY-SA 3.0). Sentences: Tatoeba (CC BY 2.0 FR).
