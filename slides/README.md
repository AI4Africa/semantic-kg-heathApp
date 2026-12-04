# Slidev decks

This folder holds three decks that share the same dependencies, styles (`style.css`) and footer (`global-bottom.vue`, the AI4Africa logo in the bottom-right corner of every slide; a slide can hide it with `hideLogo: true` in its frontmatter):

| Deck | Entry file | Published at |
|---|---|---|
| Semantic Interoperability & KGs for Healthcare (30-minute talk) | `slides.md` | `/slides/` |
| Introduction to Ontology Engineering (course, 36 slides) | `ontology-engineering.md` | `/ontology-engineering/`, with its quiz at `/quiz/` |
| Welcome to BI&SemWeb 2026 (event opening, 10 slides) | `bisemweb-welcome.md` | `/bisemweb-2026/` |

## Commands

```sh
npm install
npm run dev            # the talk: http://localhost:3030, press p for presenter mode
npm run dev:ontology   # the ontology engineering course
npm run dev:welcome    # the BI&SemWeb 2026 welcome deck
npm run build          # static build of the talk (dist/)
npm run build:ontology # static build of the course (dist/)
npm run build:welcome  # static build of the welcome deck (dist/)
```

Export to PDF (Playwright is not a saved dependency, to keep CI installs light):

```sh
npm i --no-save playwright-chromium
npm run export            # slides-export.pdf
npm run export:ontology   # ontology-engineering-export.pdf
npm run export:welcome    # bisemweb-welcome-export.pdf
```

`npm install` or `npm ci` removes the unsaved Playwright package again; reinstall it before the next export.

Export to PowerPoint, for the site's downloads (needs the same Playwright package):

```sh
npm run pptx              # writes ../downloads/*.pptx, published on the site
npm run pptx -- bisemweb  # only the files whose name contains "bisemweb"
```

`scripts/export-pptx.mjs` lists the files it makes. In each file, every slide is a picture of the web slide, so the text cannot be edited in PowerPoint. Slidev leaves the speaker notes out of its PowerPoint export, so the script adds them afterwards. The `…-map-steps` version of the welcome deck has one slide for each click of the map. Its notes are repeated on each step, marked *[Step k of n]*. Regenerate the files after changing a deck, then commit them.

## Notes

- **Content sources of the talk:** `../reports/Healthcare semantic interoperability and KGs.md` and its extended edition `../reports/Healthcare semantics ARIMA and Episciences.md`. The ORKG/UniProt slide comes from the December 2026 addendum (`../research_notes/Healthcare semantic interoperability and KGs/orkg_scholarly_kg.md` and `uniprot_life_science_kg.md`).
- **Content sources of the course:** an English adaptation of two French courses, with health examples:
  - *Introduction à la formalisation des connaissances sous forme d'ontologies* (Roussey, Bernard and Atemezing, INRAE, November 2023), slides 1–20;
  - *Introduction au Web sémantique* (Atemezing, Master 2, Université de Paris, 2021–2022).

  Figures are redrawn as HTML or tables.
- **Welcome deck (BI&SemWeb 2026):** the facts on its slides (editions, themes, speakers, programme) live in `data/bisemweb.js`, with their sources; edit them there. Its components are `components/Bsw*.vue`, its assets `assets/bisemweb/` (speaker photos and partner logos from the 2026 flyer, a QR code for www.bisemweb.fr). The map (`BswMap.vue`) reveals one edition per click; its data, `assets/bisemweb/map.json`, comes from Natural Earth (public domain) and is regenerated with `scripts/bisemweb-map.mjs` (instructions in the file). The deck uses system fonts only, so it also works offline at the venue.
- **Deck links:** all decks use hash routing (`routerMode: hash`), so slide URLs look like `/#/14` and deep links work on static hosting. The quiz links to slides this way.
- **Links outside a deck:** write them as HTML `<a href="../quiz/">` and not as Markdown links. In hash mode, Slidev routes relative Markdown links inside the deck.
- **Publishing:** all three decks are published with the rest of the site on GitHub Pages; see `../README.md`.
