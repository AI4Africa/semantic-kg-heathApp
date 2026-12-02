<!-- Closed world (what is not stored is false) vs open world (what is not stated is unknown). -->
<template>
  <svg viewBox="0 0 440 112" class="illus" role="img" aria-label="Closed world: an allergy that is not stored means no. Open world: an allergy that is not stated is unknown">
    <defs>
      <linearGradient id="ow-fade" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#eef3f9" />
        <stop offset="1" stop-color="#eef3f9" stop-opacity="0" />
      </linearGradient>
    </defs>

    <!-- closed world -->
    <text x="0" y="12" class="ti">Closed world · SQL</text>
    <rect x="1" y="20" width="206" height="52" rx="8" fill="#eef3f9" stroke="#1d4f8a" stroke-width="2" />
    <g v-for="(c, i) in facts" :key="'c' + i">
      <rect :x="10 + i * 66" y="35" width="60" height="22" rx="11" fill="#fff" stroke="#b9cfe9" />
      <text :x="40 + i * 66" y="50" text-anchor="middle" class="chip">{{ c }}</text>
    </g>
    <ph-x x="0" y="82" width="16" height="16" style="color:#a12a2a" />
    <text x="20" y="95" class="no">allergy not stored → No</text>

    <!-- open world -->
    <text x="232" y="12" class="ti">Open world · RDF and OWL</text>
    <rect x="233" y="20" width="206" height="52" rx="8" fill="url(#ow-fade)" stroke="#1d4f8a" stroke-width="2" stroke-dasharray="6 4" />
    <g v-for="(c, i) in facts" :key="'o' + i">
      <rect :x="242 + i * 66" y="35" width="60" height="22" rx="11" fill="#fff" stroke="#b9cfe9" />
      <text :x="272 + i * 66" y="50" text-anchor="middle" class="chip">{{ c }}</text>
    </g>
    <ph-question x="232" y="82" width="16" height="16" style="color:#c8902c" />
    <text x="252" y="95" class="unk">allergy not stated → Unknown</text>
  </svg>
</template>

<script setup>
const facts = ['fever', 'RDT +', '38.9 °C']
</script>

<style scoped>
.ti { font-size: 12px; font-weight: 700; fill: #1d4f8a; }
.chip { font-size: 10.5px; fill: #1b2430; }
.no { font-size: 11.5px; font-weight: 700; fill: #a12a2a; }
.unk { font-size: 11.5px; font-weight: 700; fill: #8a5a00; }
</style>
