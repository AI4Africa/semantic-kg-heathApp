<!-- Compose, don't choose: three data models, each with its job, bridged with loss, sharing terminologies; a knowledge graph keeps the mappings traceable. -->
<template>
  <svg viewBox="0 0 880 176" class="illus" role="img" aria-label="openEHR persists, FHIR exchanges, OMOP analyses; lossy bridges join them; SNOMED CT, LOINC and ICD-11 supply the meaning; a knowledge graph keeps the mappings explicit and traceable">
    <defs>
      <marker id="cp-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
    </defs>

    <!-- models -->
    <g v-for="m in models" :key="m.t">
      <rect :x="m.x" y="8" width="220" height="58" rx="10" fill="#fff" stroke="#1d4f8a" stroke-width="1.6" />
      <circle :cx="m.x + 30" cy="37" r="18" fill="#1d4f8a" />
      <text :x="m.x + 58" y="33" class="ti">{{ m.t }}</text>
      <text :x="m.x + 58" y="52" class="job">{{ m.job }}</text>
      <line :x1="m.x + 110" y1="66" :x2="m.x + 110" y2="95" stroke="#9aa6b5" stroke-width="1.5" stroke-dasharray="3 3" />
    </g>
    <ph-database x="59" y="26" width="22" height="22" style="color:#fff" />
    <ph-arrows-left-right x="349" y="26" width="22" height="22" style="color:#fff" />
    <ph-chart-bar x="639" y="26" width="22" height="22" style="color:#fff" />

    <!-- lossy bridges -->
    <g stroke="#1d4f8a" stroke-width="1.8" stroke-dasharray="5 3" fill="none">
      <line x1="266" y1="40" x2="324" y2="40" marker-start="url(#cp-n)" marker-end="url(#cp-n)" />
      <line x1="556" y1="40" x2="614" y2="40" marker-end="url(#cp-n)" />
    </g>
    <text x="295" y="31" text-anchor="middle" class="lossy">lossy</text>
    <text x="585" y="31" text-anchor="middle" class="lossy">lossy</text>
    <text x="585" y="82" text-anchor="middle" class="ig">FHIR-to-OMOP IG</text>

    <!-- terminologies -->
    <rect x="40" y="96" width="800" height="36" rx="8" fill="#1d4f8a" />
    <ph-translate x="52" y="104" width="20" height="20" style="color:#fff" />
    <text x="80" y="119" class="band">Terminologies supply the meaning</text>
    <g v-for="(c, i) in codes" :key="c">
      <rect :x="530 + i * 104" y="103" width="96" height="22" rx="11" fill="#fff" />
      <text :x="578 + i * 104" y="118" text-anchor="middle" class="code">{{ c }}</text>
    </g>

    <!-- knowledge graph -->
    <rect x="40" y="140" width="800" height="30" rx="8" fill="#fff3cd" stroke="#b38b00" stroke-width="1.3" />
    <ph-graph x="52" y="145" width="20" height="20" style="color:#8a6a00" />
    <text x="80" y="160" class="kg"><tspan font-weight="700">Knowledge graph:</tspan> explicit, traceable mappings between models and code systems</text>
  </svg>
</template>

<script setup>
const models = [
  { t: 'openEHR', job: 'persists', x: 40 },
  { t: 'FHIR', job: 'exchanges', x: 330 },
  { t: 'OMOP CDM', job: 'analyses', x: 620 },
]
const codes = ['SNOMED CT', 'LOINC', 'ICD-11']
</script>

<style scoped>
.ti { font-size: 15px; font-weight: 700; fill: #1d4f8a; }
.job { font-size: 12.5px; font-style: italic; fill: #5b6675; }
.lossy { font-size: 10.5px; font-style: italic; fill: #a12a2a; }
.ig { font-size: 10px; fill: #5b6675; font-family: ui-monospace, Menlo, monospace; }
.band { font-size: 13px; font-weight: 700; fill: #fff; }
.code { font-size: 11.5px; font-weight: 700; fill: #1d4f8a; }
.kg { font-size: 12px; fill: #6b5300; }
</style>
