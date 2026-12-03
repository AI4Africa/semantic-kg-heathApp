<!-- The OpenHIE pattern as deployed in Africa, with the proposed semantic layer (speaker's proposal) attached to the terminology service and the HMIS. -->
<template>
  <svg viewBox="0 0 532 294" class="illus" role="img" aria-label="OpenHIE pattern: OpenMRS 3 or KenyaEMR and community apps connect through the OpenHIM interoperability layer to registries, a shared health record, DHIS2 HMIS and a terminology service on OCL and CIEL. A proposed semantic layer with FHIR RDF, SSSOM and SKOS sits on the terminology service and the HMIS">
    <defs>
      <marker id="oh-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
      <marker id="oh-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b38b00" /></marker>
    </defs>

    <!-- arrows -->
    <g stroke="#1d4f8a" stroke-width="1.8" fill="none">
      <line x1="118" y1="65" x2="155" y2="80" marker-end="url(#oh-n)" />
      <line x1="118" y1="145" x2="155" y2="134" marker-end="url(#oh-n)" />
      <line x1="262" y1="44" x2="321" y2="27" marker-end="url(#oh-n)" />
      <line x1="262" y1="92" x2="321" y2="86" marker-end="url(#oh-n)" />
      <line x1="262" y1="140" x2="321" y2="146" marker-end="url(#oh-n)" />
      <line x1="262" y1="188" x2="321" y2="205" marker-end="url(#oh-n)" />
    </g>
    <g stroke="#b38b00" stroke-width="1.8" stroke-dasharray="5 4" fill="none">
      <line x1="418" y1="250" x2="418" y2="237" marker-end="url(#oh-g)" />
      <path d="M510 268 C 530 268, 530 146, 515 146" marker-end="url(#oh-g)" />
    </g>

    <!-- point of service -->
    <rect x="1" y="40" width="117" height="50" rx="8" fill="#fff" stroke="#1d4f8a" stroke-width="1.4" />
    <ph-first-aid-kit x="8" y="55" width="20" height="20" style="color:#c84a64" />
    <text x="34" y="61" class="t">OpenMRS 3 /</text>
    <text x="34" y="76" class="t">KenyaEMR</text>
    <rect x="1" y="120" width="117" height="50" rx="8" fill="#fff" stroke="#1d4f8a" stroke-width="1.4" />
    <ph-device-mobile x="8" y="135" width="20" height="20" style="color:#c84a64" />
    <text x="34" y="141" class="t">Community</text>
    <text x="34" y="156" class="t">apps</text>

    <!-- OpenHIM -->
    <rect x="160" y="30" width="102" height="170" rx="10" fill="#1d4f8a" />
    <ph-arrows-left-right x="199" y="62" width="24" height="24" style="color:#fff" />
    <text x="211" y="108" text-anchor="middle" class="t w">OpenHIM</text>
    <text x="211" y="126" text-anchor="middle" class="u w2">interoperability</text>
    <text x="211" y="140" text-anchor="middle" class="u w2">layer</text>

    <!-- shared services -->
    <g v-for="(s, i) in services" :key="s.t">
      <rect x="326" :y="i * 60" width="186" height="52" rx="8" :fill="s.hi ? '#e7f0fb' : '#fff'" stroke="#1d4f8a" :stroke-width="s.hi ? 2.2 : 1.4" />
      <text x="358" :y="i * 60 + (s.u2 ? 17 : s.u ? 21 : 31)" class="t">{{ s.t }}</text>
      <text v-if="s.u" x="358" :y="i * 60 + (s.u2 ? 31 : 37)" class="u">{{ s.u }}</text>
      <text v-if="s.u2" x="358" :y="i * 60 + 44" class="u">{{ s.u2 }}</text>
    </g>
    <ph-address-book x="333" y="16" width="20" height="20" style="color:#1d4f8a" />
    <ph-database x="333" y="76" width="20" height="20" style="color:#1d4f8a" />
    <ph-chart-bar x="333" y="136" width="20" height="20" style="color:#1d4f8a" />
    <ph-book-open-text x="333" y="196" width="20" height="20" style="color:#1d4f8a" />

    <!-- proposed semantic layer -->
    <rect x="326" y="250" width="186" height="42" rx="8" fill="#fff3cd" stroke="#b38b00" stroke-width="1.5" stroke-dasharray="5 3" />
    <ph-graph x="333" y="261" width="20" height="20" style="color:#8a6a00" />
    <text x="358" y="267" class="t o">Proposed semantic layer</text>
    <text x="358" y="283" class="u o2">FHIR RDF · SSSOM · SKOS</text>
    <text x="316" y="276" text-anchor="end" class="prop">speaker's proposal</text>
  </svg>
</template>

<script setup>
const services = [
  { t: 'Registries', u: 'client · facility ·', u2: 'health worker' },
  { t: 'Shared health record' },
  { t: 'DHIS2 HMIS', u: 'aggregate reporting' },
  { t: 'Terminology service', u: 'OCL + CIEL', hi: true },
]
</script>

<style scoped>
.t { font-size: 11.5px; font-weight: 700; fill: #1b2430; }
.u { font-size: 9.8px; fill: #5b6675; }
.w { fill: #fff; font-size: 13px; }
.w2 { fill: #dce8f6; }
.o { fill: #8a6a00; }
.o2 { fill: #6b5300; font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; }
.prop { font-size: 10px; font-style: italic; fill: #8a6a00; }
</style>
