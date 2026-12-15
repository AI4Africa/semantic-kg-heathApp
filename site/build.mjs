// Builds the static site published on GitHub Pages (or GitLab Pages).
//
//   public/
//     index.html                 landing page
//     slides/                    Slidev deck of the talk (SPA, hash routing)
//     ontology-engineering/      Slidev deck of the ontology engineering course
//     bisemweb-2026/             Slidev welcome deck of the BI&SemWeb 2026 event
//     hands-on-slides/           Slidev deck of the hands-on session
//     quiz/                      interactive quiz on that course (static, copied as is)
//     spatial-epi-quiz/          interactive quiz on the BI&SemWeb 2026 spatial epidemiology workshop (static)
//     downloads/                 PowerPoint versions of the decks (made by `npm run pptx` in slides/)
//     reports/…, research-notes/…, hands-on/…
//                                Markdown rendered to HTML, plus the raw files
//
// Usage: node site/build.mjs            (from the repository root or anywhere)
// Env:   SITE_BASE    URL path the site is served under, e.g. /semantic-kg-heathApp/.
//                     On GitHub Actions it comes from actions/configure-pages; on GitLab,
//                     from $CI_PAGES_URL; otherwise "/".
//        SITE_OUT     output directory (default: <repo>/public)
//        SKIP_SLIDES  set to 1 to skip the Slidev builds (faster local previews)

import { spawnSync } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Marked } from 'marked'
import { gfmHeadingId, getHeadingList } from 'marked-gfm-heading-id'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(HERE, '..')
const OUT = path.resolve(process.env.SITE_OUT || path.join(ROOT, 'public'))
const BASE = siteBase()

// Folders published as documents, in landing-page order.
const SECTIONS = [
  { dir: 'reports', id: 'reports', label: 'Reports' },
  { dir: 'research_notes', id: 'research-notes', label: 'Research notes' },
  { dir: 'hands-on', id: 'hands-on', label: 'Hands-on session' },
]
// Slidev decks: entry file in slides/ → output folder.
const DECKS = [
  { entry: 'slides.md', out: 'slides' },
  { entry: 'ontology-engineering.md', out: 'ontology-engineering' },
  { entry: 'bisemweb-welcome.md', out: 'bisemweb-2026' },
  { entry: 'hands-on.md', out: 'hands-on-slides' },
]
// Static folders copied as they are.
const STATIC_DIRS = ['quiz', 'spatial-epi-quiz', 'downloads']
// Files of downloads/ listed on the landing page, in order. Missing files are left out.
const DOWNLOADS = [
  { file: 'healthcare-semantic-interoperability-talk.pptx', title: 'Semantic Interoperability &amp; Knowledge Graphs for Healthcare',
    text: 'The 30-minute talk: the state of the art and the African context. The speaker notes give the timings.' },
  { file: 'bisemweb-2026-welcome.pptx', title: 'Welcome to BI&amp;SemWeb 2026',
    text: 'The welcome deck; the map slide shows all eight editions at once.' },
  { file: 'bisemweb-2026-welcome-map-steps.pptx', title: 'Welcome to BI&amp;SemWeb 2026, map step by step',
    text: 'The same deck, with the map slide repeated for each click: the venues appear one edition at a time, as in the browser.' },
  { file: 'ontology-engineering-course.pptx', title: 'Introduction to Ontology Engineering',
    text: 'The four-part course, with health examples throughout.' },
  { file: 'hands-on-linked-data-sparql.pptx', title: 'Hands-on: Linked Data and SPARQL for health data',
    text: 'The slides of the 3-hour session, with the 15 SPARQL exercises; the speaker notes give the answers. The Run links work in the browser version only.' },
]
const SKIP = new Set(['.DS_Store', 'node_modules', '__pycache__', '.venv', 'venv', '.ipynb_checkpoints'])
const BOILERPLATE_HEADINGS = new Set(['Takeaway', 'Cited Findings', 'Inferences', 'Gaps'])

function siteBase() {
  let b = process.env.SITE_BASE
  if (!b && process.env.CI_PAGES_URL) b = new URL(process.env.CI_PAGES_URL).pathname
  b = b || '/'
  if (!b.startsWith('/')) b = `/${b}`
  if (!b.endsWith('/')) b += '/'
  return b
}

// Path segments with spaces or capitals become kebab-case; README.md becomes index.html.
function slugSegment(seg) {
  if (/^[a-z0-9._-]+$/.test(seg)) return seg
  return seg.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9._]+/g, '-').replace(/^-+|-+$/g, '')
}
function outPath(srcRel, { asHtml = false } = {}) {
  const parts = srcRel.split('/').map(slugSegment)
  if (asHtml) {
    const last = parts.pop()
    parts.push(/^readme\.md$/i.test(last) ? 'index.html' : last.replace(/\.md$/i, '.html'))
  }
  return parts.join('/')
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const rel = (fromFile, toFile) => {
  const r = path.posix.relative(path.posix.dirname(fromFile), toFile)
  return r === '' ? path.posix.basename(toFile) : r
}

async function walk(dir) {
  const out = []
  let entries
  try { entries = await fs.readdir(path.join(ROOT, dir), { withFileTypes: true }) } catch { return out }
  for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (SKIP.has(e.name)) continue
    const p = `${dir}/${e.name}`
    if (e.isDirectory()) out.push(...await walk(p))
    else out.push(p)
  }
  return out
}

async function exists(p) { try { await fs.access(p); return true } catch { return false } }

// Folders with files but no README.md (and not a section's top folder). GitHub Pages shows no
// folder contents, so each gets a generated index.html listing its files, and links such as
// [results/](results/) point there.
function listingDirs(files) {
  const dirs = new Set()
  for (const f of files) {
    for (let d = path.posix.dirname(f); d !== '.' && !SECTIONS.some(s => s.dir === d); d = path.posix.dirname(d)) dirs.add(d)
  }
  return new Set([...dirs].filter(d => !files.includes(`${d}/README.md`)))
}

// Map a relative link found in srcRel to its location in the built site.
function mapLink(href, srcRel, pageOut, sources, listings) {
  if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(href)) return href
  const [target, frag] = href.split('#')
  if (!target) return href
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(srcRel), decodeURI(target)))
  const hash = frag ? `#${frag}` : ''
  const deck = DECKS.find(d => resolved === `slides/${d.entry}`)
  if (deck) return rel(pageOut, `${deck.out}/`) + '/'
  if (resolved === 'slides' || resolved.startsWith('slides/')) return rel(pageOut, 'slides/') + '/'
  const staticDir = STATIC_DIRS.find(d => resolved === d || resolved.startsWith(`${d}/`))
  if (staticDir) return /\.[a-z0-9]+$/i.test(resolved) ? rel(pageOut, resolved) + hash : rel(pageOut, `${staticDir}/`) + '/'
  if (/\.md$/i.test(resolved) && sources.has(resolved)) return rel(pageOut, outPath(resolved, { asHtml: true })) + hash
  const asDir = resolved.replace(/\/$/, '')
  if (sources.has(`${asDir}/README.md`)) return rel(pageOut, outPath(`${asDir}/README.md`, { asHtml: true })) + hash
  const section = SECTIONS.find(s => asDir === s.dir)
  if (section) return rel(pageOut, 'index.html') + `#${section.id}`
  if (listings.has(asDir)) return rel(pageOut, `${outPath(asDir)}/index.html`) + hash
  if (sources.has(resolved)) return rel(pageOut, outPath(resolved)) + hash
  return href
}

// Evidence-confidence tags become badges, as in the slides.
function badges(html) {
  return html
    .replace(/\[((?:not re-verified|secondary|vendor|unverified|conflict|self-reported)[^\]<\n]{0,80})\]/g,
      '<span class="ev ev-warn">$1</span>')
    .replace(/\[((?:Research|Pilot|Production|Draft standard|Prototype|Theoretical|Preliminary)[^\]<\n]{0,40})\]/g,
      '<span class="ev ev-info">$1</span>')
}

function firstHeading(md) {
  const m = md.match(/^#\s+(.+)$/m)
  return m ? m[1].replace(/[*_`]/g, '').trim() : null
}

const NAV = (pageOut, hasHandsOn) => {
  const h = p => rel(pageOut, p)
  return `<nav class="top"><a class="brand" href="${h('index.html')}">Semantic KGs for Health</a>
<a href="${h('bisemweb-2026/')}/">BI&amp;SemWeb 2026</a><a href="${h('slides/')}/">Talk</a><a href="${h('ontology-engineering/')}/">Course</a><a href="${h('quiz/')}/">Quiz</a><a href="${h('index.html')}#reports">Reports</a><a href="${h('index.html')}#research-notes">Notes</a>${hasHandsOn ? `<a href="${h('hands-on/index.html')}">Hands-on</a>` : ''}</nav>`
}

function page({ title, pageOut, body, toc = '', hasHandsOn, footer = '' }) {
  const css = rel(pageOut, 'assets/site.css')
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${css}">
</head>
<body>
<header>${NAV(pageOut, hasHandsOn)}</header>
<div class="layout${toc ? ' with-toc' : ''}">
${toc ? `<aside class="toc"><div class="toc-inner"><p class="toc-title">On this page</p>${toc}</div></aside>` : ''}
<main>${body}</main>
</div>
<footer>${footer}</footer>
</body>
</html>
`
}

function buildToc(headings) {
  const items = headings
    .filter((h, i) => h.level <= 3 && !(i === 0 && h.level === 1) && !BOILERPLATE_HEADINGS.has(h.raw.trim()))
    .map(h => `<li class="l${h.level}"><a href="#${h.id}">${h.text}</a></li>`)
  return items.length > 2 ? `<ul>${items.join('')}</ul>` : ''
}

function buildInfo() {
  const sha = process.env.CI_COMMIT_SHORT_SHA
  const when = (process.env.CI_COMMIT_TIMESTAMP || new Date().toISOString()).slice(0, 10)
  return `Built ${when}${sha ? ` from commit <code>${esc(sha)}</code>` : ''}.`
}

async function main() {
  await fs.rm(OUT, { recursive: true, force: true })
  await fs.mkdir(path.join(OUT, 'assets'), { recursive: true })
  await fs.copyFile(path.join(HERE, 'site.css'), path.join(OUT, 'assets', 'site.css'))

  const files = (await Promise.all(SECTIONS.map(s => walk(s.dir)))).flat()
  const sources = new Set(files)
  const listings = listingDirs(files)
  const hasHandsOn = sources.has('hands-on/README.md')
  const docs = []

  for (const srcRel of files) {
    // Raw copy of every file (Markdown sources, Turtle, SPARQL, scripts, CSV snapshots).
    const raw = path.join(OUT, outPath(srcRel))
    await fs.mkdir(path.dirname(raw), { recursive: true })
    await fs.copyFile(path.join(ROOT, srcRel), raw)
    if (!/\.md$/i.test(srcRel)) continue

    const md = await fs.readFile(path.join(ROOT, srcRel), 'utf8')
    const pageOut = outPath(srcRel, { asHtml: true })
    const marked = new Marked({ gfm: true })
    marked.use(gfmHeadingId(), {
      walkTokens(tok) {
        if ((tok.type === 'link' || tok.type === 'image') && tok.href) tok.href = mapLink(tok.href, srcRel, pageOut, sources, listings)
      },
    })
    const html = badges(marked.parse(md))
      .replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>')
    const heading = firstHeading(md)
    const name = path.posix.basename(srcRel, '.md')
    const title = /^readme$/i.test(name) ? (heading || srcRel) : name
    const toc = buildToc(getHeadingList())
    const srcLink = rel(pageOut, outPath(srcRel))
    const footer = `Source: <code>${esc(srcRel)}</code> · <a href="${srcLink}">Markdown</a> · ${buildInfo()}`
    await fs.writeFile(path.join(OUT, pageOut), page({ title, pageOut, body: `<article class="doc">${html}</article>`, toc, hasHandsOn, footer }))
    docs.push({ srcRel, pageOut, title, heading, section: srcRel.split('/')[0] })
  }

  // File lists for the folders without a README (see listingDirs).
  const pageOfDir = d => sources.has(`${d}/README.md`) ? outPath(`${d}/README.md`, { asHtml: true }) : `${outPath(d)}/index.html`
  for (const dir of [...listings].sort()) {
    const pageOut = `${outPath(dir)}/index.html`
    const subdirs = [...listings, ...files.filter(f => /\/README\.md$/i.test(f)).map(f => path.posix.dirname(f))]
      .filter(d => path.posix.dirname(d) === dir)
    const own = files.filter(f => path.posix.dirname(f) === dir)
    const item = (href, label) => `<li><a href="${esc(href)}"><code>${esc(label)}</code></a></li>`
    const items = [
      ...[...new Set(subdirs)].sort().map(d => item(rel(pageOut, pageOfDir(d)), `${path.posix.basename(d)}/`)),
      ...own.map(f => item(rel(pageOut, /\.md$/i.test(f) ? outPath(f, { asHtml: true }) : outPath(f)), path.posix.basename(f))),
    ]
    const parent = path.posix.dirname(dir)
    const up = SECTIONS.some(s => s.dir === parent) && !sources.has(`${parent}/README.md`)
      ? rel(pageOut, 'index.html') + `#${SECTIONS.find(s => s.dir === parent).id}` : rel(pageOut, pageOfDir(parent))
    await fs.writeFile(path.join(OUT, pageOut), page({
      title: `${dir}/`, pageOut, hasHandsOn, footer: `Folder: <code>${esc(dir)}/</code> · ${buildInfo()}`,
      body: `<article class="doc"><h1><code>${esc(dir)}/</code></h1><p>${items.length} item${items.length === 1 ? '' : 's'} in this folder. <a href="${esc(up)}">Up one level</a>.</p><ul>${items.join('')}</ul></article>`,
    }))
  }

  for (const dir of STATIC_DIRS) {
    for (const srcRel of await walk(dir)) {
      const dest = path.join(OUT, srcRel)
      await fs.mkdir(path.dirname(dest), { recursive: true })
      await fs.copyFile(path.join(ROOT, srcRel), dest)
    }
  }

  await fs.writeFile(path.join(OUT, 'index.html'), landing(docs, hasHandsOn, await downloads()))
  await fs.writeFile(path.join(OUT, '404.html'), page({
    title: 'Page not found', pageOut: '404.html', hasHandsOn, footer: buildInfo(),
    body: `<article class="doc"><h1>Page not found</h1><p>Go to the <a href="${BASE}">home page</a>.</p></article>`,
  }))

  if (process.env.SKIP_SLIDES === '1') {
    console.log('Skipping the Slidev build (SKIP_SLIDES=1).')
  } else {
    await buildSlides()
  }
  console.log(`Site written to ${OUT} (base ${BASE}); ${docs.length} documents rendered.`)
}

async function buildSlides() {
  const slidesDir = path.join(ROOT, 'slides')
  const bin = path.join(slidesDir, 'node_modules', '.bin', process.platform === 'win32' ? 'slidev.cmd' : 'slidev')
  if (!await exists(bin)) throw new Error('Slidev is not installed: run `npm ci --prefix slides` first.')
  for (const deck of DECKS) {
    const args = ['build', deck.entry, '--base', `${BASE}${deck.out}/`, '--out', path.join(OUT, deck.out)]
    console.log(`> slidev ${args.join(' ')}`)
    const r = spawnSync(bin, args, { cwd: slidesDir, stdio: 'inherit' })
    if (r.status !== 0) throw new Error(`Slidev build of ${deck.entry} failed with exit code ${r.status}`)
  }
}

// Size and slide count of each file in DOWNLOADS that exists. Slides are counted from the zip's
// entry names (ppt/slides/slideN.xml), which are stored uncompressed.
async function downloads() {
  const out = []
  for (const d of DOWNLOADS) {
    const file = path.join(ROOT, 'downloads', d.file)
    if (!await exists(file)) { console.warn(`downloads/${d.file} not found: left off the landing page`); continue }
    const buf = await fs.readFile(file)
    const slides = new Set(buf.toString('latin1').match(/ppt\/slides\/slide\d+\.xml/g)).size
    out.push({ ...d, slides, mb: (buf.length / 1e6).toFixed(1) })
  }
  return out
}

function landing(docs, hasHandsOn, files) {
  const pageOut = 'index.html'
  const bySection = s => docs.filter(d => d.section === s)
  const reports = bySection('reports')
  const notes = bySection('research_notes')
  const handsOn = bySection('hands-on')
  const r1 = reports.find(d => /interoperability and KGs/i.test(d.srcRel))
  const r2 = reports.find(d => /ARIMA/i.test(d.srcRel))

  const card = (href, kicker, title, text) =>
    `<a class="card" href="${href}"><span class="kicker">${kicker}</span><span class="card-title">${title}</span><span class="card-text">${text}</span></a>`

  const cards = [
    card('bisemweb-2026/', 'Event · 15–17 December 2026', 'Welcome to BI&amp;SemWeb 2026', 'Opening slides of the 8th edition at Bayelsa Medical University, Yenagoa: the journey from Yaoundé to Yenagoa on a map, past themes, and this year’s topics, speakers and programme.'),
    card('slides/', '30-minute talk', 'Slides', 'The talk in the browser. Use the arrow keys to move, <kbd>o</kbd> for the overview and <kbd>p</kbd> for presenter mode with speaker notes.'),
    card('ontology-engineering/', 'Course · 36 slides', 'Introduction to Ontology Engineering', 'From data to knowledge, the Web of Data, ontologies and knowledge graphs, and the methods to build them (NeOn, LOT, SAMOD, ACIMOV), with health examples throughout.'),
    card('quiz/', 'Interactive · 20 questions', 'Quiz: test yourself', 'Twenty questions on the ontology engineering course. Every answer is explained, with a link back to its slide.'),
    card('spatial-epi-quiz/', 'BI&amp;SemWeb 2026 · 15 questions', 'Quiz: spatial epidemiology in R', 'Fifteen questions on the workshop by Anwar Musah (UCL): RStudio, mapping malaria prevalence in Nigeria with sf and tmap, and clusters with Moran’s I. Scan its QR code to take it on a phone.'),
    r1 && card(r1.pageOut, 'Report · October 2026, addendum December 2026', 'Healthcare semantic interoperability and knowledge graphs', 'The global state of the art and the African context: standards, terminologies, biomedical and scholarly KGs, LLMs, policy, and a research agenda for Africa.'),
    r2 && card(r2.pageOut, 'Extended edition', 'With the ARIMA and Episciences journals', 'The same report plus a full harvest of ARIMA (281 papers) and the Episciences library (8,328 records): where African semantic-health work is, and is not, published.'),
    hasHandsOn && card('hands-on/index.html', 'Half-day session', 'Hands-on: Linked Data for eHealth', 'A crash course on RDF and SPARQL with medical examples, then practical queries on open SPARQL endpoints such as Wikidata and UniProt.'),
    hasHandsOn && card('hands-on-slides/', 'Slides · 3-hour session', 'Hands-on slides', 'The slides to present the session: the crash course, the eHealth context, the patient-record examples and the 15 SPARQL exercises, each with its query, a Run link and the expected result.'),
  ].filter(Boolean).join('\n')

  const groupNotes = () => {
    const groups = new Map()
    for (const d of notes) {
      const g = d.srcRel.split('/')[1]
      if (!groups.has(g)) groups.set(g, [])
      groups.get(g).push(d)
    }
    return [...groups].map(([g, ds]) => `<h3>${esc(g)}</h3><ul class="doclist">${ds.map(d =>
      `<li><a href="${d.pageOut}">${esc(d.heading || d.title)}</a> <span class="muted">${esc(path.posix.basename(d.srcRel))}</span></li>`).join('')}</ul>`).join('\n')
  }

  const handsOnList = handsOn.length
    ? `<section id="hands-on"><h2>Hands-on session</h2><ul class="doclist">${handsOn.map(d =>
      `<li><a href="${d.pageOut}">${esc(d.heading || d.title)}</a> <span class="muted">${esc(d.srcRel.replace(/^hands-on\//, ''))}</span></li>`).join('')}</ul></section>`
    : ''

  const downloadList = files.length
    ? `<section id="downloads"><h2>Downloads</h2><p>PowerPoint versions of the decks, to present offline. Each slide is a picture of the web slide, so its text cannot be edited; the speaker notes are included.</p><ul class="doclist">${files.map(d =>
      `<li><a href="downloads/${d.file}" download>${d.title}</a> <span class="muted">PowerPoint · ${d.slides} slides · ${d.mb} MB</span><br>${d.text}</li>`).join('')}</ul></section>`
    : ''

  const body = `<section class="hero">
<p class="eyebrow">State of the art · Africa · 2026</p>
<h1>Semantic Interoperability &amp; Knowledge Graphs for Healthcare</h1>
<p class="lede">How health data standards, terminologies and knowledge graphs fit together in 2026, what this means for Africa, and how to start working with Linked Data on open medical sources.</p>
<p class="byline">Ghislain Atemezing</p>
</section>
<section class="cards">${cards}</section>
${downloadList}
<section id="reports"><h2>Reports</h2><ul class="doclist">${reports.map(d =>
    `<li><a href="${d.pageOut}">${esc(d.title)}</a> <span class="muted">${esc(d.heading || '')}</span> · <a class="muted" href="${outPath(d.srcRel)}">Markdown</a></li>`).join('')}</ul></section>
<section id="research-notes"><h2>Research notes</h2><p>The cited notes behind the reports. Each one separates cited findings, the researchers' inferences and the gaps.</p>${groupNotes()}</section>
${handsOnList}
<section id="evidence"><h2>How to read the evidence tags</h2>
<p>Untagged claims were checked against the cited source on the research date. <span class="ev ev-warn">conflict</span> means the sources disagree and both values are given; <span class="ev ev-warn">secondary</span>, <span class="ev ev-warn">vendor</span> and <span class="ev ev-warn">unverified</span> mark claims that do not come from a primary source; <span class="ev ev-warn">not re-verified</span> marks background figures that were not re-checked. Maturity labels such as <span class="ev ev-info">Pilot</span> or <span class="ev ev-info">Production</span> describe African initiatives.</p></section>`

  return page({ title: 'Semantic Interoperability & Knowledge Graphs for Healthcare', pageOut, body, hasHandsOn, footer: buildInfo() })
}

main().catch(err => { console.error(err); process.exit(1) })
