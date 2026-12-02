<!-- The ontology gives the meaning (classes); the knowledge graph holds the facts (instances), linked by rdf:type. -->
<template>
  <svg viewBox="0 0 440 176" class="illus" role="img" aria-label="Ontology layer with the classes Patient, MalariaCase and Disease; knowledge-graph layer with P-017, case-42 and wd:Q12156, each linked to its class by rdf:type">
    <defs>
      <marker id="kg-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#c8902c" /></marker>
    </defs>
    <!-- ontology layer -->
    <rect x="0" y="2" width="440" height="60" rx="8" fill="#eef3f9" />
    <text x="10" y="16" class="band n">Ontology: the meaning</text>
    <g v-for="(c, i) in classes" :key="c">
      <rect :x="cx[i] - 58" y="24" width="116" height="28" rx="6" fill="#fff" stroke="#1d4f8a" stroke-width="1.5" />
      <text :x="cx[i]" y="42" text-anchor="middle" class="cls">{{ c }}</text>
    </g>

    <!-- rdf:type -->
    <g stroke="#9aa6b5" stroke-width="1.5" stroke-dasharray="4 3">
      <line v-for="(c, i) in cx" :key="'t' + i" :x1="c" y1="126" :x2="c" y2="53" />
    </g>
    <text x="81" y="86" class="type">rdf:type</text>

    <!-- knowledge graph layer -->
    <rect x="0" y="98" width="440" height="76" rx="8" fill="#fff6e6" />
    <text x="10" y="112" class="band g">Knowledge graph: the facts</text>
    <g stroke="#c8902c" stroke-width="2">
      <line x1="205" y1="140" x2="90" y2="140" marker-end="url(#kg-g)" />
      <line x1="235" y1="140" x2="350" y2="140" marker-end="url(#kg-g)" />
    </g>
    <text x="147" y="133" text-anchor="middle" class="edge">ex:patient</text>
    <text x="292" y="133" text-anchor="middle" class="edge">ex:disease</text>
    <circle cx="75" cy="140" r="14" fill="#f2a93b" /><ph-user x="66" y="131" width="18" height="18" style="color:#fff" />
    <circle cx="220" cy="140" r="14" fill="#4a78ad" /><ph-file-text x="211" y="131" width="18" height="18" style="color:#fff" />
    <circle cx="365" cy="140" r="14" fill="#c84a64" /><ph-virus x="356" y="131" width="18" height="18" style="color:#fff" />
    <text x="75" y="168" text-anchor="middle" class="inst">ex:P-017</text>
    <text x="220" y="168" text-anchor="middle" class="inst">ex:case-42</text>
    <text x="365" y="168" text-anchor="middle" class="inst">wd:Q12156</text>
  </svg>
</template>

<script setup>
const classes = ['ex:Patient', 'ex:MalariaCase', 'ex:Disease']
const cx = [75, 220, 365]
</script>

<style scoped>
.band { font-size: 10.5px; font-weight: 700; letter-spacing: 0.02em; }
.n { fill: #1d4f8a; }
.g { fill: #8a5a00; }
.cls { font-size: 11px; font-weight: 700; fill: #1d4f8a; font-family: ui-monospace, Menlo, monospace; }
.inst { font-size: 10px; fill: #1b2430; font-family: ui-monospace, Menlo, monospace; }
.edge { font-size: 10px; font-style: italic; fill: #8a5a00; }
.type { font-size: 10px; font-style: italic; fill: #6b7a8f; }
</style>
