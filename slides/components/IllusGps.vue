<!-- Full SNOMED CT carries the IS-A hierarchy, so a descendant query works; the free Global Patient Set has IDs and terms only, so it cannot. -->
<template>
  <svg viewBox="0 0 880 116" class="illus" role="img" aria-label="Full SNOMED CT: P. falciparum malaria and P. vivax malaria are linked to Malaria by IS-A, so the ECL query descendants-or-self of Malaria returns three concepts. Global Patient Set: the same terms without IS-A links, so the query cannot be expanded">
    <defs>
      <marker id="gp-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
    </defs>

    <!-- full SNOMED CT -->
    <rect x="1" y="1" width="426" height="113" rx="8" fill="#eef3f9" stroke="#b9cfe9" />
    <text x="12" y="18" class="ti n">Full SNOMED CT <tspan class="sub">· member or Affiliate licence</tspan></text>
    <g stroke="#1d4f8a" stroke-width="1.6" fill="none">
      <line x1="80" y1="78" x2="128" y2="54" marker-end="url(#gp-n)" />
      <line x1="222" y1="78" x2="174" y2="54" marker-end="url(#gp-n)" />
    </g>
    <text x="90" y="64" text-anchor="end" class="isa">is-a</text>
    <text x="212" y="64" class="isa">is-a</text>
    <rect x="96" y="30" width="110" height="24" rx="12" fill="#c84a64" />
    <text x="151" y="46" text-anchor="middle" class="t w">Malaria</text>
    <rect x="10" y="78" width="138" height="24" rx="12" fill="#fff" stroke="#c84a64" stroke-width="1.4" />
    <text x="79" y="94" text-anchor="middle" class="t">P. falciparum malaria</text>
    <rect x="156" y="78" width="132" height="24" rx="12" fill="#fff" stroke="#c84a64" stroke-width="1.4" />
    <text x="222" y="94" text-anchor="middle" class="t">P. vivax malaria</text>

    <rect x="304" y="34" width="112" height="24" rx="5" fill="#fff" stroke="#1d4f8a" />
    <text x="360" y="50" text-anchor="middle" class="q">&lt;&lt; Malaria</text>
    <ph-check-circle x="306" y="72" width="16" height="16" style="color:#2e7d32" />
    <text x="326" y="85" class="ok">3 concepts</text>
    <text x="306" y="103" class="note">subsumption works</text>

    <!-- Global Patient Set -->
    <rect x="453" y="1" width="426" height="113" rx="8" fill="#fbeff2" stroke="#eac3cc" />
    <text x="464" y="18" class="ti r">Global Patient Set <tspan class="sub">· CC BY 4.0, free</tspan></text>
    <g v-for="c in chips" :key="c.t">
      <rect :x="c.x" y="32" :width="c.w" height="24" rx="12" fill="#fff" stroke="#c84a64" stroke-width="1.4" />
      <text :x="c.x + c.w / 2" y="48" text-anchor="middle" class="t">{{ c.t }}</text>
    </g>
    <text x="464" y="76" class="note">IDs + terms only: no IS-A, no attribute relationships</text>
    <ph-x-circle x="463" y="86" width="16" height="16" style="color:#a12a2a" />
    <text x="483" y="99" class="bad"><tspan class="q" style="fill:#a12a2a">&lt;&lt; Malaria</tspan> cannot be expanded: no subsumption</text>
  </svg>
</template>

<script setup>
const chips = [
  { t: 'Malaria', x: 464, w: 90 },
  { t: 'P. falciparum malaria', x: 562, w: 138 },
  { t: 'P. vivax malaria', x: 708, w: 132 },
]
</script>

<style scoped>
.ti { font-size: 12.5px; font-weight: 700; }
.n { fill: #1d4f8a; }
.r { fill: #a03a52; }
.sub { font-size: 11px; font-weight: 400; fill: #5b6675; }
.t { font-size: 11px; fill: #1b2430; }
.w { fill: #fff; font-weight: 700; }
.isa { font-size: 10px; font-style: italic; fill: #1d4f8a; }
.q { font-size: 11px; font-weight: 700; fill: #1d4f8a; font-family: ui-monospace, Menlo, monospace; }
.ok { font-size: 11.5px; font-weight: 700; fill: #2e7d32; }
.bad { font-size: 11.5px; font-weight: 700; fill: #a12a2a; }
.note { font-size: 10.5px; font-style: italic; fill: #5b6675; }
</style>
