# Slidev decks

This folder holds four decks that share the same dependencies, styles (`style.css`) and footer (`global-bottom.vue`, the AI4Africa logo in the bottom-right corner of every slide; a slide can hide it with `hideLogo: true` in its frontmatter):

| Deck | Entry file | Published at |
|---|---|---|
| Semantic Interoperability & KGs for Healthcare (30-minute talk) | `slides.md` | `/slides/` |
| Introduction to Ontology Engineering (course, 36 slides) | `ontology-engineering.md` | `/ontology-engineering/`, with its quiz at `/quiz/` |
| Welcome to BI&SemWeb 2026 (event opening, 10 slides) | `bisemweb-welcome.md` | `/bisemweb-2026/` |
| Hands-on: Linked Data and SPARQL for health data (3-hour session, 65 slides) | `hands-on.md` | `/hands-on-slides/` |

## Commands

```sh
npm install
npm run dev            # the talk: http://localhost:3030, press p for presenter mode
npm run dev:ontology   # the ontology engineering course
npm run dev:welcome    # the BI&SemWeb 2026 welcome deck
npm run dev:hands-on   # the hands-on session
npm run build          # static build of the talk (dist/)
npm run build:ontology # static build of the course (dist/)
npm run build:welcome  # static build of the welcome deck (dist/)
npm run build:hands-on # static build of the hands-on deck (dist/)
```

Export to PDF (Playwright is not a saved dependency, to keep CI installs light):

```sh
npm i --no-save playwright-chromium
npm run export            # slides-export.pdf
npm run export:ontology   # ontology-engineering-export.pdf
npm run export:welcome    # bisemweb-welcome-export.pdf
npm run export:hands-on   # hands-on-export.pdf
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
- **Welcome deck (BI&SemWeb 2026):** the facts on its slides (editions, themes, speakers, programme) live in `data/bisemweb.js`, with their sources; edit them there. Its components are `components/Bsw*.vue`, its assets `assets/bisemweb/` (speaker photos from the speaker page of www.bisemweb.fr, the AI4Africa logo from the partners section of www.bisemweb.fr, the Bayelsa Medical University and Université de Bordeaux logos from the 2026 flyer, a QR code for www.bisemweb.fr). The map (`BswMap.vue`) reveals one edition per click; its data, `assets/bisemweb/map.json`, comes from Natural Earth (public domain) and is regenerated with `scripts/bisemweb-map.mjs` (instructions in the file). The deck uses system fonts only, so it also works offline at the venue.
- **Hands-on deck:** it presents the session in `../hands-on/` (parts 01–04). The exercise slides copy the queries of `../hands-on/04-practical-sparql/queries/*.rq`, the Run links of that folder's README and its saved results (`results/`, 2 December 2026). If you change a query, change its slide too. Its illustrations are `components/Illus{ManyCodes,Triple,PatientGraph,MappingPath,Federation}.vue` (it also reuses some from the talk and the course), and its QR codes, which point to the published `hands-on/` pages, are in `assets/hands-on/`. Its CSS classes in `style.css` start with `ho-`. The speaker notes hold the answers to the exercises.
- **Deck links:** all decks use hash routing (`routerMode: hash`), so slide URLs look like `/#/14` and deep links work on static hosting. The quiz links to slides this way.
- **Links outside a deck:** write them as HTML `<a href="../quiz/">` and not as Markdown links. In hash mode, Slidev routes relative Markdown links inside the deck.
- **Publishing:** all four decks are published with the rest of the site on GitHub Pages; see `../README.md`.
