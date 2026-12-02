# Semantic Interoperability & Knowledge Graphs for Healthcare

State-of-the-art research on healthcare semantic interoperability and knowledge graphs (KGs), with a focus on Africa, plus a 30-minute talk and a hands-on session on Linked Data for eHealth.

## What is in this repository

| Folder | Contents |
|---|---|
| [`reports/`](reports/) | The state-of-the-art report (October 2026, with a December 2026 addendum on ORKG and UniProt) and its extended edition covering the ARIMA and Episciences journals. |
| [`research_notes/`](research_notes/) | The cited research notes behind both reports. Each note separates cited findings, inferences and gaps, and tags the confidence of each claim. |
| [`slides/`](slides/) | The Slidev deck for the 30-minute talk, with speaker notes and timings. |
| [`hands-on/`](hands-on/) | A half-day hands-on session: a Linked Data crash course, why it matters in eHealth, medical examples, and practical SPARQL on open endpoints. |
| [`site/`](site/) | The script that builds the published website. |

## The published site

The site is built by GitHub Actions ([`.github/workflows/pages.yml`](.github/workflows/pages.yml)) and served by GitHub Pages at **https://ai4africa.github.io/semantic-kg-heathApp/**:

- `/` — landing page with links to everything
- `/slides/` — the talk (arrow keys to move, `o` for the overview, `p` for presenter mode)
- `/reports/…`, `/research_notes/…`, `/hands-on/…` — the Markdown files rendered as web pages, with the raw files alongside

Every push to `main` rebuilds and redeploys the site; pull requests only build it. In the repository settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.

A GitLab CI file ([`.gitlab-ci.yml`](.gitlab-ci.yml)) does the same on GitLab Pages, should the repository be mirrored there. It reads the base path from `CI_PAGES_URL`.

### Build the site locally

Requires Node.js 22 or 24.

```sh
npm ci --prefix slides
npm ci --prefix site
SITE_BASE=/ node site/build.mjs        # writes public/
python3 -m http.server -d public 8000  # then open http://localhost:8000/
```

Set `SKIP_SLIDES=1` to rebuild only the documents (faster).

## Working on the talk

```sh
cd slides
npm install
npm run dev        # http://localhost:3030, press p for presenter mode
```

See [`slides/README.md`](slides/README.md) for PDF export.
