// Exports the decks to PowerPoint, with their speaker notes, into ../downloads/ (published on the site).
//
// Slidev's PPTX export renders each slide as a picture but leaves the speaker notes out; this
// script exports, then writes each slide's notes into the PPTX notes pages.
//
// From the slides/ folder:
//   npm i --no-save playwright-chromium      (needed by Slidev's export; see README)
//   npm run pptx                             all files below
//   npm run pptx -- bisemweb                 only the files whose name contains "bisemweb"

import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from '@slidev/parser'
import JSZip from 'jszip' // installed with @slidev/cli (its PPTX export uses it)

const SLIDES = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.resolve(SLIDES, '../downloads')

// clicks: true exports one slide per click step (the welcome map then builds up edition by edition).
const FILES = [
  { deck: 'slides.md', file: 'healthcare-semantic-interoperability-talk.pptx', clicks: false },
  { deck: 'bisemweb-welcome.md', file: 'bisemweb-2026-welcome.pptx', clicks: false },
  { deck: 'bisemweb-welcome.md', file: 'bisemweb-2026-welcome-map-steps.pptx', clicks: true },
  { deck: 'ontology-engineering.md', file: 'ontology-engineering-course.pptx', clicks: false },
  { deck: 'hands-on.md', file: 'hands-on-linked-data-sparql.pptx', clicks: false },
]

const filter = process.argv[2]
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pptx-'))
fs.mkdirSync(OUT, { recursive: true })

for (const job of FILES.filter(f => !filter || f.file.includes(filter))) {
  const out = path.join(tmp, job.file)
  console.log(`\n▶ ${job.deck} → downloads/${job.file}`)
  const r = spawnSync('npx', ['slidev', 'export', job.deck, '--format', 'pptx', `--with-clicks=${job.clicks}`, '--output', out],
    { cwd: SLIDES, stdio: 'inherit' })
  if (r.status !== 0) throw new Error(`slidev export failed for ${job.deck}`)

  const notes = await deckNotes(path.join(SLIDES, job.deck), job.clicks)
  const zip = await JSZip.loadAsync(fs.readFileSync(out))
  const count = Object.keys(zip.files).filter(f => /^ppt\/slides\/slide\d+\.xml$/.test(f)).length
  if (count !== notes.length)
    throw new Error(`${job.file}: ${count} slides exported but ${notes.length} expected (click counts not declared with "clicks:"?)`)

  for (let i = 1; i <= count; i++) {
    const rels = await zip.file(`ppt/slides/_rels/slide${i}.xml.rels`).async('string')
    const target = rels.match(/Target="\.\.\/notesSlides\/(notesSlide\d+\.xml)"/)?.[1]
    if (!target) throw new Error(`${job.file}: slide ${i} has no notes page`)
    const name = `ppt/notesSlides/${target}`
    zip.file(name, withNotes(await zip.file(name).async('string'), notes[i - 1]))
  }
  fs.writeFileSync(path.join(OUT, job.file), await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }))
  console.log(`✓ downloads/${job.file}: ${count} slides, notes on ${notes.filter(Boolean).length}`)
}
fs.rmSync(tmp, { recursive: true, force: true })

// Speaker notes in export order. With clicks, a slide is exported once per click step; only steps
// declared with `clicks:` in the frontmatter are counted (enough for these decks).
async function deckNotes(file, clicks) {
  const data = await parse(fs.readFileSync(file, 'utf8'), file)
  return data.slides.flatMap((s) => {
    const note = (s.note || '').trim()
    const steps = clicks ? Number(s.frontmatter?.clicks || 0) + 1 : 1
    return Array.from({ length: steps }, (_, k) => (steps > 1 && note ? `[Step ${k + 1} of ${steps}]\n${note}` : note))
  })
}

// Replace the text body of the notes placeholder (<p:ph type="body">) with the notes, one paragraph per line.
function withNotes(xml, note) {
  if (!note) return xml
  const ph = xml.indexOf('<p:ph type="body"')
  const start = xml.indexOf('<p:txBody>', ph)
  const end = xml.indexOf('</p:txBody>', start)
  if (ph < 0 || start < 0 || end < 0) throw new Error('notes placeholder not found')
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const paras = note.split('\n').map(line => line.trim()
    ? `<a:p><a:r><a:rPr lang="en-GB" dirty="0"/><a:t>${esc(line)}</a:t></a:r></a:p>`
    : '<a:p><a:endParaRPr lang="en-GB" dirty="0"/></a:p>').join('')
  return `${xml.slice(0, start)}<p:txBody><a:bodyPr/><a:lstStyle/>${paras}${xml.slice(end)}`
}
