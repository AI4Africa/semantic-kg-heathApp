# Slidev decks

This folder holds two decks that share the same dependencies, styles (`style.css`) and footer (`global-bottom.vue`, the AI4Africa logo in the bottom-right corner of every slide):

| Deck | Entry file | Published at |
|---|---|---|
| Semantic Interoperability & KGs for Healthcare (30-minute talk) | `slides.md` | `/slides/` |
| Introduction to Ontology Engineering (course, 36 slides) | `ontology-engineering.md` | `/ontology-engineering/`, with its quiz at `/quiz/` |

## Commands

```sh
npm install
npm run dev            # the talk: http://localhost:3030, press p for presenter mode
npm run dev:ontology   # the ontology engineering course
npm run build          # static build of the talk (dist/)
npm run build:ontology # static build of the course (dist/)
```

Export to PDF (Playwright is not a saved dependency, to keep CI installs light):

```sh
npm i --no-save playwright-chromium
npm run export            # slides-export.pdf
npm run export:ontology   # ontology-engineering-export.pdf
```

`npm install` or `npm ci` removes the unsaved Playwright package again; reinstall it before the next export.

## Notes

- **Content sources of the talk:** `../reports/Healthcare semantic interoperability and KGs.md` and its extended edition `../reports/Healthcare semantics ARIMA and Episciences.md`. The ORKG/UniProt slide comes from the December 2026 addendum (`../research_notes/Healthcare semantic interoperability and KGs/orkg_scholarly_kg.md` and `uniprot_life_science_kg.md`).
- **Content sources of the course:** an English adaptation of two French courses, with health examples:
  - *Introduction à la formalisation des connaissances sous forme d'ontologies* (Roussey, Bernard and Atemezing, INRAE, November 2023), slides 1–20;
  - *Introduction au Web sémantique* (Atemezing, Master 2, Université de Paris, 2021–2022).

  Figures are redrawn as HTML or tables.
- **Deck links:** both decks use hash routing (`routerMode: hash`), so slide URLs look like `/#/14` and deep links work on static hosting. The quiz links to slides this way.
- **Links outside a deck:** write them as HTML `<a href="../quiz/">` and not as Markdown links. In hash mode, Slidev routes relative Markdown links inside the deck.
- **Publishing:** both decks are published with the rest of the site on GitHub Pages; see `../README.md`.
