<!-- Interoperability as a four-layer stack; the semantic layer is drawn thin, and the knowledge graph plugs into it. -->
<template>
  <svg viewBox="0 0 520 284" class="illus" role="img" aria-label="Four interoperability layers: organizational, a thin semantic layer, structural and foundational. A knowledge graph for mappings, provenance and validation works on the semantic layer">
    <defs>
      <marker id="is-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b38b00" /></marker>
    </defs>

    <g v-for="b in bands" :key="b.t">
      <rect x="1" :y="b.y" width="350" :height="b.h" rx="8" :fill="b.fill" :stroke="b.sem ? '#1d4f8a' : '#b9cfe9'" stroke-width="1.5" />
      <circle cx="26" :cy="b.y + b.h / 2" :r="b.sem ? 12 : 15" :fill="b.sem ? '#fff' : '#1d4f8a'" />
      <template v-if="b.sem">
        <text x="48" :y="b.y + 20" class="ti" fill="#fff">{{ b.t }}</text>
        <text x="114" :y="b.y + 20" class="ex" fill="#e6eefa" style="font-size:9.8px">{{ b.ex }}</text>
      </template>
      <template v-else>
        <text x="50" :y="b.y + 22" class="ti" fill="#1d4f8a">{{ b.t }} <tspan class="sub">{{ b.s }}</tspan></text>
        <text x="50" :y="b.y + 42" class="ex" fill="#5b6675">{{ b.ex }}</text>
      </template>
    </g>

    <!-- icons (static tags: auto-imported icon components cannot be resolved dynamically) -->
    <ph-scales x="15" y="31" width="22" height="22" style="color:#fff" />
    <ph-translate x="17" y="90" width="18" height="18" style="color:#1d4f8a" />
    <ph-brackets-curly x="15" y="145" width="22" height="22" style="color:#fff" />
    <ph-plugs-connected x="15" y="219" width="22" height="22" style="color:#fff" />

    <!-- the semantic layer is thin -->
    <path d="M358 84 h6 v30 h-6" fill="none" stroke="#1d4f8a" stroke-width="1.2" />

    <!-- knowledge graph -->
    <path d="M440 146 C 440 112, 410 99, 368 99" fill="none" stroke="#b38b00" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#is-g)" />
    <rect x="376" y="146" width="142" height="82" rx="12" fill="#fff3cd" stroke="#b38b00" stroke-width="1.5" />
    <ph-graph x="436" y="153" width="22" height="22" style="color:#8a6a00" />
    <text x="447" y="191" text-anchor="middle" class="kg">Knowledge graph</text>
    <text x="447" y="207" text-anchor="middle" class="kgx">mappings · provenance</text>
    <text x="447" y="221" text-anchor="middle" class="kgx">validation</text>
  </svg>
</template>

<script setup>
const bands = [
  { t: 'Organizational', s: 'governance · law · policy', ex: 'EHDS · TEFCA · national acts', y: 10, h: 64, fill: '#eef3f9' },
  { t: 'Semantic', ex: 'SNOMED CT · LOINC · ICD-11 · mappings', y: 84, h: 30, fill: '#1d4f8a', sem: true },
  { t: 'Structural', s: 'syntax', ex: 'FHIR · openEHR · OMOP', y: 124, h: 64, fill: '#eef3f9' },
  { t: 'Foundational', s: 'connectivity', ex: 'networks · transport', y: 198, h: 64, fill: '#eef3f9' },
]
</script>

<style scoped>
.ti { font-size: 13px; font-weight: 700; }
.sub { font-size: 11px; font-weight: 400; fill: #5b6675; }
.ex { font-size: 10.5px; font-family: ui-monospace, Menlo, monospace; }
.kg { font-size: 12.5px; font-weight: 700; fill: #8a6a00; }
.kgx { font-size: 10.5px; fill: #6b5300; }
</style>
