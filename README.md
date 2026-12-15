# Semantic Interoperability & Knowledge Graphs for Healthcare

State-of-the-art research on healthcare semantic interoperability and knowledge graphs (KGs), with a focus on Africa. The repository also holds:

- a 30-minute talk;
- an introductory course on ontology engineering, with an interactive quiz;
- a hands-on session on Linked Data for eHealth.

## What is in this repository

| Folder | Contents |
|---|---|
| [`reports/`](reports/) | The state-of-the-art report (October 2026, with a December 2026 addendum on ORKG and UniProt) and its extended edition covering the ARIMA and Episciences journals. |
| [`research_notes/`](research_notes/) | The cited research notes behind both reports. Each note separates cited findings, inferences and gaps, and tags the confidence of each claim. |
| [`slides/`](slides/) | Four Slidev decks: the 30-minute talk (`slides.md`, with speaker notes and timings), *Introduction to Ontology Engineering* (`ontology-engineering.md`), an English course adapted from two French courses, with health examples, the welcome deck of the BI&SemWeb 2026 event (`bisemweb-welcome.md`), and the slides of the hands-on session (`hands-on.md`). |
| [`downloads/`](downloads/) | PowerPoint versions of the talk, the welcome deck, the course and the hands-on slides, with speaker notes, generated from the decks with `npm run pptx` (see [`slides/README.md`](slides/README.md)). |
| [`quiz/`](quiz/) | A 20-question interactive quiz on the ontology engineering course, as a single HTML page. Every answer is explained, with a link to its slide. |
| [`spatial-epi-quiz/`](spatial-epi-quiz/) | A 15-question interactive quiz on the BI&SemWeb 2026 workshop *Introduction to Spatial Epidemiology in R* (Anwar Musah, UCL), with a QR code (`qr.svg`) that opens it on a phone. Every answer links back to the workshop materials. |
| [`hands-on/`](hands-on/) | A half-day hands-on session: a Linked Data crash course, why it matters in eHealth, medical examples, and practical SPARQL on open endpoints. |
| [`site/`](site/) | The script that builds the published website. |

## The published site

The site is built by GitHub Actions ([`.github/workflows/pages.yml`](.github/workflows/pages.yml)) and served by GitHub Pages at **https://ai4africa.github.io/semantic-kg-heathApp/**:

- `/` — landing page with links to everything
- `/slides/` — the talk (arrow keys to move, `o` for the overview, `p` for presenter mode)
- `/ontology-engineering/` — the ontology engineering course
- `/bisemweb-2026/` — the BI&SemWeb 2026 welcome deck (8th edition, Yenagoa, 15–17 December 2026)
- `/hands-on-slides/` — the slides of the hands-on session, with the 15 SPARQL exercises
- `/quiz/` — the quiz on the course
- `/spatial-epi-quiz/` — the quiz on the spatial epidemiology workshop, with its QR code
- `/downloads/…` — the PowerPoint files, listed under **Downloads** on the landing page
- `/reports/…`, `/research_notes/…`, `/hands-on/…` — the Markdown files rendered as web pages, with the raw files alongside

Every push to `main` rebuilds and redeploys the site; pull requests only build it. In the repository settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.

A GitLab CI file ([`.gitlab-ci.yml`](.gitlab-ci.yml)) does the same on GitLab Pages, should the repository be mirrored there. It reads the base path from `CI_PAGES_URL`.

### Build the site locally

Requires Node.js 22 or 24.

```sh
npm install            # installs slides/ and site/ too (postinstall)
npm run build          # node site/build.mjs: writes public/ for the base path "/"
npm run preview        # serves public/ at http://localhost:8000/
```

Set `SKIP_SLIDES=1` to rebuild only the documents and the quiz (faster). In CI, the workflow runs `npm ci --prefix slides` and `npm ci --prefix site` instead.

## Working on the decks

From the repository root:

```sh
npm run dev            # the talk: http://localhost:3030, press p for presenter mode
npm run dev:ontology   # the ontology engineering course
npm run dev:hands-on   # the hands-on session
```

The quiz needs no build: open [`quiz/index.html`](quiz/index.html) in a browser. Its links to the slides point to the published course (`../ontology-engineering/`), so they work on the built site.
The same goes for [`spatial-epi-quiz/index.html`](spatial-epi-quiz/index.html). Its QR code encodes the published address, https://ai4africa.github.io/semantic-kg-heathApp/spatial-epi-quiz/; to regenerate it, run `renderSVG(url, { ecc: 'M', border: 2 })` from the `uqr` package (in `slides/node_modules`) and save the result as `qr.svg`.

See [`slides/README.md`](slides/README.md) for PDF and PowerPoint export and the shared footer logo.
