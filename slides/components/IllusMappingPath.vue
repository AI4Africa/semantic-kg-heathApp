<!-- Query 03 of the medical examples: from each diagnosis code to MeSH through SKOS mappings. The path follows exactMatch and closeMatch; broadMatch is left out (the exercise adds it). -->
<template>
  <svg viewBox="0 0 880 214" class="illus" role="img" aria-label="Diagnosis dx001 is coded with the local code MAL-F, which is a closeMatch of ICD-11 1F40, which is an exactMatch of MeSH D016778, Malaria, Falciparum. 1F40 also has a broadMatch to MeSH D008288, Malaria, which the path does not follow. Diagnosis dx002 is coded ICD-11 3A51, an exactMatch of MeSH D000755, Anemia, Sickle Cell">
    <defs>
      <marker id="mp-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
      <marker id="mp-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#9aa6b5" /></marker>
    </defs>
    <text v-for="h in heads" :key="h.t" :x="h.x" y="12" text-anchor="middle" class="head">{{ h.t }}</text>

    <!-- edges -->
    <g fill="none" stroke-width="1.6">
      <line x1="132" y1="52" x2="188" y2="52" stroke="#9aa6b5" marker-end="url(#mp-g)" />
      <line x1="332" y1="52" x2="398" y2="52" stroke="#1d4f8a" stroke-width="2.4" marker-end="url(#mp-b)" />
      <line x1="572" y1="52" x2="648" y2="52" stroke="#1d4f8a" stroke-width="2.4" marker-end="url(#mp-b)" />
      <path d="M560,70 C600,108 610,114 648,114" stroke="#9aa6b5" stroke-dasharray="5 4" marker-end="url(#mp-g)" />
      <line x1="132" y1="174" x2="398" y2="174" stroke="#9aa6b5" marker-end="url(#mp-g)" />
      <line x1="572" y1="174" x2="648" y2="174" stroke="#1d4f8a" stroke-width="2.4" marker-end="url(#mp-b)" />
    </g>
    <text x="160" y="45" text-anchor="middle" class="lab">ex:code</text>
    <text x="365" y="45" text-anchor="middle" class="lab b">closeMatch</text>
    <text x="610" y="45" text-anchor="middle" class="lab b">exactMatch</text>
    <text x="596" y="126" text-anchor="middle" class="lab">broadMatch</text>
    <text x="596" y="138" text-anchor="middle" class="tiny">not followed</text>
    <text x="265" y="167" text-anchor="middle" class="lab">ex:code</text>
    <text x="610" y="167" text-anchor="middle" class="lab b">exactMatch</text>

    <!-- nodes -->
    <g v-for="n in nodes" :key="n.id">
      <rect :x="n.x" :y="n.y - 18" :width="n.w" height="36" rx="8" :fill="n.fill" :stroke="n.stroke" :stroke-dasharray="n.dash || null" stroke-width="1.5" />
      <text :x="n.x + n.w / 2" :y="n.y - 3" text-anchor="middle" class="id" :style="{ fill: n.ink }">{{ n.id }}</text>
      <text :x="n.x + n.w / 2" :y="n.y + 11" text-anchor="middle" class="sub">{{ n.text }}</text>
    </g>

    <!-- legend -->
    <line x1="200" y1="205" x2="232" y2="205" stroke="#1d4f8a" stroke-width="2.4" />
    <text x="240" y="209" class="leg">followed by the path (exactMatch | closeMatch | their inverses)+</text>
    <line x1="590" y1="205" x2="622" y2="205" stroke="#9aa6b5" stroke-width="1.6" stroke-dasharray="5 4" />
    <text x="630" y="209" class="leg">not followed</text>
  </svg>
</template>

<script setup>
const heads = [
  { t: 'DIAGNOSIS', x: 70 }, { t: 'RECORDED CODE', x: 260 }, { t: 'ICD-11', x: 485 }, { t: 'MeSH (the answer)', x: 755 },
]
const dx = { fill: '#fff', stroke: '#c84a64', ink: '#c84a64' }
const icd = { fill: '#eef3f9', stroke: '#1d4f8a', ink: '#1d4f8a' }
const mesh = { fill: '#e6f6f3', stroke: '#2a9d8f', ink: '#17675e' }
const nodes = [
  { id: 'pat:dx001', text: 'Falciparum malaria', x: 10, y: 52, w: 122, ...dx },
  { id: 'loc:MAL-F', text: 'local, invented', x: 190, y: 52, w: 142, fill: '#fff6e6', stroke: '#c8902c', ink: '#8a5a00', dash: '4 3' },
  { id: 'icd11:579583286', text: '1F40 · P. falciparum malaria', x: 400, y: 52, w: 172, ...icd },
  { id: 'mesh:D016778', text: 'Malaria, Falciparum', x: 650, y: 52, w: 210, ...mesh },
  { id: 'mesh:D008288', text: 'Malaria (a wider concept)', x: 650, y: 114, w: 210, fill: '#fff', stroke: '#9aa6b5', ink: '#5a6778', dash: '4 3' },
  { id: 'pat:dx002', text: 'Sickle cell disease', x: 10, y: 174, w: 122, ...dx },
  { id: 'icd11:975559344', text: '3A51 · Sickle cell disease', x: 400, y: 174, w: 172, ...icd },
  { id: 'mesh:D000755', text: 'Anemia, Sickle Cell', x: 650, y: 174, w: 210, ...mesh },
]
</script>

<style scoped>
.head { font-size: 9.5px; font-weight: 700; letter-spacing: 0.1em; fill: #6b7a8f; }
.id { font-size: 11px; font-weight: 700; font-family: ui-monospace, Menlo, monospace; }
.sub { font-size: 9.5px; fill: #5a6778; }
.lab { font-size: 10px; font-style: italic; fill: #6b7a8f; font-family: ui-monospace, Menlo, monospace; }
.b { fill: #1d4f8a; font-weight: 700; }
.tiny { font-size: 9px; fill: #8a96a6; }
.leg { font-size: 10px; fill: #4a5566; }
</style>
