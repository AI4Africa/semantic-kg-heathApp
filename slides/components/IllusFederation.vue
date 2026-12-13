<!-- Exercise 13 of the hands-on: Wikidata runs the query and sends one block to UniProt with SERVICE; each value of a result row comes from one of the two endpoints. -->
<template>
  <svg viewBox="0 0 880 224" class="illus" role="img" aria-label="On Wikidata: sickle-cell disease, genetic association, gene, encodes, protein, UniProt ID P68871. The UniProt IRI is built with BIND and sent with SERVICE to UniProt, which returns the recommended full name, Hemoglobin subunit beta. In the result row, the gene label and UniProt ID come from Wikidata and the full name from UniProt">
    <defs>
      <marker id="fd-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
      <marker id="fd-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#6a4c9c" /></marker>
    </defs>

    <!-- panels -->
    <rect x="0" y="22" width="566" height="150" rx="10" fill="#eef3f9" />
    <text x="14" y="42" class="ptitle b">Wikidata <tspan class="pnote">query.wikidata.org · runs the query</tspan></text>
    <rect x="606" y="22" width="274" height="150" rx="10" fill="#f3eefb" />
    <text x="620" y="42" class="ptitle p">UniProt <tspan class="pnote">sparql.uniprot.org</tspan></text>

    <!-- Wikidata part -->
    <g fill="none" stroke="#1d4f8a" stroke-width="1.6">
      <line x1="138" y1="84" x2="204" y2="84" marker-end="url(#fd-b)" />
      <line x1="330" y1="84" x2="396" y2="84" marker-end="url(#fd-b)" />
      <line x1="472" y1="102" x2="472" y2="122" marker-end="url(#fd-b)" />
    </g>
    <text x="171" y="77" text-anchor="middle" class="lab">wdt:P2293</text>
    <text x="363" y="77" text-anchor="middle" class="lab">wdt:P688</text>
    <text x="464" y="116" text-anchor="end" class="lab">wdt:P352</text>
    <g v-for="n in wd" :key="n.id">
      <rect :x="n.x" :y="n.y - 18" :width="n.w" height="36" rx="8" fill="#fff" stroke="#1d4f8a" stroke-width="1.4" />
      <text :x="n.x + n.w / 2" :y="n.y - 3" text-anchor="middle" class="id b">{{ n.id }}</text>
      <text :x="n.x + n.w / 2" :y="n.y + 11" text-anchor="middle" class="sub">{{ n.text }}</text>
    </g>
    <text x="14" y="163" class="key">P2293 genetic association · P688 encodes · P352 UniProt protein ID</text>

    <!-- SERVICE -->
    <line x1="548" y1="140" x2="636" y2="140" stroke="#6a4c9c" stroke-width="2.4" marker-end="url(#fd-p)" />
    <text x="592" y="133" text-anchor="middle" class="svc">SERVICE</text>

    <!-- UniProt part -->
    <line x1="652" y1="122" x2="652" y2="102" stroke="#6a4c9c" stroke-width="1.6" marker-end="url(#fd-p)" />
    <text x="660" y="116" class="lab p">up:recommendedName/up:fullName</text>
    <g v-for="n in up" :key="n.id">
      <rect :x="n.x" :y="n.y - 18" :width="n.w" height="36" rx="8" fill="#fff" stroke="#6a4c9c" stroke-width="1.4" />
      <text :x="n.x + n.w / 2" :y="n.y - 3" text-anchor="middle" class="id p">{{ n.id }}</text>
      <text :x="n.x + n.w / 2" :y="n.y + 11" text-anchor="middle" class="sub">{{ n.text }}</text>
    </g>

    <!-- one result row -->
    <text x="14" y="208" class="key">One result row:</text>
    <g v-for="c in row" :key="c.k">
      <rect :x="c.x" y="190" :width="c.w" height="26" :fill="c.fill" :stroke="c.stroke" />
      <text :x="c.x + 8" y="207" class="cell"><tspan class="ck">{{ c.k }}</tspan> {{ c.v }}</text>
    </g>
  </svg>
</template>

<script setup>
const wd = [
  { id: 'wd:Q185034', text: 'sickle-cell disease', x: 14, y: 84, w: 124 },
  { id: '?gene', text: 'HBB · NPRL3 · BCL11A', x: 206, y: 84, w: 124 },
  { id: '?protein', text: 'the encoded protein', x: 398, y: 84, w: 150 },
  { id: '?uniprotId', text: '"P68871" …', x: 398, y: 140, w: 150 },
]
const up = [
  { id: '"Hemoglobin subunit beta"', text: 'recommended full name', x: 638, y: 84, w: 228 },
  { id: 'uniprot:P68871', text: 'IRI built with BIND(IRI(CONCAT(…)))', x: 638, y: 140, w: 228 },
]
const blue = { fill: '#eef3f9', stroke: '#9db7d8' }
const purple = { fill: '#f3eefb', stroke: '#c3b0e0' }
const row = [
  { k: 'geneLabel', v: 'HBB', x: 120, w: 130, ...blue },
  { k: 'uniprotId', v: 'P68871', x: 250, w: 150, ...blue },
  { k: 'fullName', v: 'Hemoglobin subunit beta', x: 400, w: 236, ...purple },
]
</script>

<style scoped>
.ptitle { font-size: 12px; font-weight: 800; }
.pnote { font-size: 10px; font-weight: 400; fill: #5a6778; }
.b { fill: #1d4f8a; }
.p { fill: #6a4c9c; }
.id { font-size: 10.5px; font-weight: 700; font-family: ui-monospace, Menlo, monospace; }
.sub { font-size: 9.5px; fill: #5a6778; }
.lab { font-size: 9.5px; font-style: italic; fill: #1d4f8a; font-family: ui-monospace, Menlo, monospace; }
.lab.p { fill: #6a4c9c; }
.svc { font-size: 10px; font-weight: 800; letter-spacing: 0.06em; fill: #6a4c9c; font-family: ui-monospace, Menlo, monospace; }
.key { font-size: 9.5px; fill: #5a6778; }
.cell { font-size: 10.5px; fill: #1b2430; font-family: ui-monospace, Menlo, monospace; }
.ck { font-size: 9px; fill: #6b7a8f; }
</style>
