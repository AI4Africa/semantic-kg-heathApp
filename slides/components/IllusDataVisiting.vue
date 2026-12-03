<!-- Central collection moves the records; data visiting (VODAN-Africa) sends the algorithm to each FAIR Data Point and brings back results only. -->
<template>
  <svg viewBox="0 0 880 188" class="illus" role="img" aria-label="Left: patient records are copied from three facilities into a central store, so they leave the facility. Right: in data visiting, an algorithm visits FAIR Data Points at three facilities and only results come back, so records stay in residence under local ownership">
    <defs>
      <marker id="dv-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#9aa6b5" /></marker>
      <marker id="dv-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
      <marker id="dv-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2e7d32" /></marker>
    </defs>

    <!-- central collection -->
    <rect x="0" y="0" width="400" height="188" rx="10" fill="#f6f7f9" />
    <text x="14" y="20" class="ti s">Moving data to a central store</text>
    <g stroke="#9aa6b5" stroke-width="2" fill="none">
      <line v-for="y in ys" :key="'l' + y" x1="62" :y1="y" x2="266" :y2="100 + (y - 100) * 0.25" marker-end="url(#dv-s)" />
    </g>
    <text x="160" y="90" text-anchor="middle" class="lab s">records copied</text>
    <g v-for="y in ys" :key="'f' + y">
      <circle cx="42" :cy="y" r="18" fill="#8f9bab" />
    </g>
    <ph-hospital x="32" y="38" width="20" height="20" style="color:#fff" />
    <ph-hospital x="32" y="90" width="20" height="20" style="color:#fff" />
    <ph-hospital x="32" y="142" width="20" height="20" style="color:#fff" />
    <circle cx="300" cy="100" r="30" fill="#8f9bab" />
    <ph-database x="286" y="86" width="28" height="28" style="color:#fff" />
    <text x="300" y="148" text-anchor="middle" class="cap s">central store</text>
    <ph-x-circle x="318" y="62" width="22" height="22" style="color:#a12a2a" />
    <text x="200" y="180" text-anchor="middle" class="foot r">records leave the facility</text>

    <!-- data visiting -->
    <rect x="420" y="0" width="460" height="188" rx="10" fill="#eef3f9" />
    <text x="434" y="20" class="ti n">Data visiting <tspan class="sub">(VODAN-Africa)</tspan></text>
    <g stroke-width="2" fill="none">
      <line v-for="y in ys" :key="'o' + y" x1="548" y1="90" x2="734" :y2="y - 7" stroke="#1d4f8a" marker-end="url(#dv-n)" />
      <path v-for="y in ys" :key="'i' + y" :d="`M738 ${y + 7} L643 ${(y + 117) / 2} L548 110`" stroke="#2e7d32" stroke-dasharray="5 3" marker-mid="url(#dv-g)" />
    </g>
    <text x="640" y="54" text-anchor="middle" class="lab n">algorithm visits</text>
    <text x="640" y="152" text-anchor="middle" class="lab g">results only</text>
    <circle cx="520" cy="100" r="30" fill="#1d4f8a" />
    <ph-code x="506" y="86" width="28" height="28" style="color:#fff" />
    <text x="520" y="148" text-anchor="middle" class="cap n">algorithm</text>
    <g v-for="(y, i) in ys" :key="'p' + y">
      <rect x="740" :y="y - 19" width="132" height="38" rx="8" fill="#fff" stroke="#c84a64" stroke-width="1.5" />
      <text x="772" :y="y - 3" class="fdp">FAIR Data Point</text>
      <text x="772" :y="y + 11" class="fsub">facility {{ i + 1 }} · RDF</text>
    </g>
    <ph-database x="748" y="40" width="18" height="18" style="color:#c84a64" />
    <ph-database x="748" y="91" width="18" height="18" style="color:#c84a64" />
    <ph-database x="748" y="141" width="18" height="18" style="color:#c84a64" />
    <text x="650" y="180" text-anchor="middle" class="foot n">records stay in residence, under local ownership</text>
  </svg>
</template>

<script setup>
const ys = [50, 100, 150]
</script>

<style scoped>
.ti { font-size: 13px; font-weight: 700; }
.sub { font-weight: 400; font-style: italic; }
.s { fill: #6b7a8f; }
.n { fill: #1d4f8a; }
.g { fill: #2e7d32; }
.r { fill: #a12a2a; }
.lab { font-size: 10.5px; font-style: italic; font-weight: 700; paint-order: stroke; stroke: #fff; stroke-width: 4px; }
.cap { font-size: 11px; font-weight: 700; }
.foot { font-size: 11.5px; font-style: italic; font-weight: 700; }
.fdp { font-size: 11px; font-weight: 700; fill: #a03a52; }
.fsub { font-size: 9.5px; fill: #5b6675; }
</style>
