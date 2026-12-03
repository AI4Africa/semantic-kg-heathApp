<!-- Ungrounded LLM answers carry no source; grounded ones pass through a KG that checks them and returns provenance. -->
<template>
  <svg viewBox="0 0 880 172" class="illus" role="img" aria-label="Ungrounded: a clinical question goes to an LLM, which returns a fluent answer with no source to check. Grounded: the LLM proposes, a knowledge graph or terminology retrieves and checks, and the answer comes back with codes, identifiers and sources">
    <defs>
      <marker id="gr-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
      <marker id="gr-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#9aa6b5" /></marker>
    </defs>

    <!-- lane labels -->
    <rect x="0" y="4" width="880" height="72" rx="10" fill="#f6f7f9" />
    <rect x="0" y="92" width="880" height="76" rx="10" fill="#eef3f9" />
    <text x="14" y="36" class="lane s">Ungrounded</text>
    <text x="14" y="53" class="lsub">LLM alone</text>
    <text x="14" y="126" class="lane n">Grounded</text>
    <text x="14" y="143" class="lsub">LLM + KG</text>

    <!-- arrows -->
    <g stroke-width="2" fill="none">
      <line x1="262" y1="40" x2="318" y2="40" stroke="#9aa6b5" marker-end="url(#gr-s)" />
      <line x1="372" y1="40" x2="634" y2="40" stroke="#9aa6b5" marker-end="url(#gr-s)" />
      <line x1="262" y1="130" x2="318" y2="130" stroke="#1d4f8a" marker-end="url(#gr-n)" />
      <line x1="372" y1="130" x2="458" y2="130" stroke="#1d4f8a" marker-end="url(#gr-n)" />
      <line x1="512" y1="130" x2="634" y2="130" stroke="#1d4f8a" marker-end="url(#gr-n)" />
    </g>
    <text x="414" y="122" text-anchor="middle" class="edge">proposes</text>
    <text x="572" y="122" text-anchor="middle" class="edge">checked</text>

    <!-- questions -->
    <g v-for="y in [18, 108]" :key="'q' + y">
      <rect x="120" :y="y" width="140" height="44" rx="8" fill="#fff" stroke="#9aa6b5" stroke-width="1.4" />
      <text x="156" :y="y + 27" class="t">Clinical question</text>
    </g>
    <ph-chat-circle-dots x="128" y="30" width="20" height="20" style="color:#5b6675" />
    <ph-chat-circle-dots x="128" y="120" width="20" height="20" style="color:#5b6675" />

    <!-- LLMs -->
    <circle cx="345" cy="40" r="24" fill="#8f9bab" />
    <ph-robot x="333" y="28" width="24" height="24" style="color:#fff" />
    <circle cx="345" cy="130" r="24" fill="#1d4f8a" />
    <ph-robot x="333" y="118" width="24" height="24" style="color:#fff" />
    <text x="345" y="162" text-anchor="middle" class="cap">LLM</text>

    <!-- KG -->
    <circle cx="485" cy="130" r="24" fill="#f2a93b" />
    <ph-graph x="473" y="118" width="24" height="24" style="color:#fff" />
    <text x="485" y="162" text-anchor="middle" class="cap">KG · terminology</text>

    <!-- answers -->
    <rect x="638" y="18" width="240" height="44" rx="8" fill="#fbeff2" stroke="#c84a64" stroke-width="1.4" />
    <ph-question x="648" y="30" width="20" height="20" style="color:#a12a2a" />
    <text x="676" y="36" class="t b r">Fluent answer</text>
    <text x="676" y="52" class="note">no source to check</text>
    <rect x="638" y="108" width="240" height="44" rx="8" fill="#eaf5ea" stroke="#2e7d32" stroke-width="1.4" />
    <ph-seal-check x="648" y="120" width="20" height="20" style="color:#2e7d32" />
    <text x="676" y="126" class="t b g">Answer + provenance</text>
    <text x="676" y="142" class="note">codes, identifiers, sources</text>
  </svg>
</template>

<style scoped>
.lane { font-size: 13px; font-weight: 700; }
.s { fill: #6b7a8f; }
.n { fill: #1d4f8a; }
.lsub { font-size: 11px; font-style: italic; fill: #5b6675; }
.t { font-size: 12px; fill: #1b2430; }
.b { font-weight: 700; }
.r { fill: #a12a2a; }
.g { fill: #2e7d32; }
.note { font-size: 10.5px; font-style: italic; fill: #5b6675; }
.edge { font-size: 10.5px; font-style: italic; fill: #1d4f8a; }
.cap { font-size: 10.5px; font-weight: 700; fill: #1d4f8a; }
</style>
