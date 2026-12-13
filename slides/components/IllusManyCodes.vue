<!-- One clinical idea, four labels or codes in four systems; a computer cannot tell they are the same unless someone writes the link down. -->
<template>
  <svg viewBox="0 0 520 196" class="illus" role="img" aria-label="Four systems name one idea, malaria, in four ways: a clinic writes malaria, a national report paludisme, a lab system the local code MAL-F, a research database D008288. Without an explicit link, a computer cannot know they are the same">
    <!-- spokes, each with a question mark -->
    <g stroke="#9aa6b5" stroke-width="1.6" stroke-dasharray="5 4" fill="none">
      <path v-for="s in sources" :key="'l' + s.label" :d="`M${s.ex},${s.ey} L260,90`" />
    </g>
    <g v-for="s in sources" :key="'q' + s.label">
      <circle :cx="(s.ex + 260) / 2" :cy="(s.ey + 90) / 2" r="9" fill="#fff" stroke="#c84a64" stroke-width="1.5" />
      <text :x="(s.ex + 260) / 2" :y="(s.ey + 90) / 2 + 4" text-anchor="middle" class="q">?</text>
    </g>

    <!-- the four systems -->
    <g v-for="s in sources" :key="s.label">
      <rect :x="s.x" :y="s.y" width="156" height="52" rx="8" fill="#f4f7fb" stroke="#dbe6f3" />
      <circle :cx="s.x + 24" :cy="s.y + 26" r="15" fill="#1d4f8a" />
      <text :x="s.x + 47" :y="s.y + 21" class="who">{{ s.label }}</text>
      <text :x="s.x + 47" :y="s.y + 39" class="code">{{ s.code }}</text>
    </g>
    <g style="color:#fff">
      <ph-first-aid-kit x="22" y="24" width="20" height="20" />
      <ph-chart-bar x="22" y="132" width="20" height="20" />
      <ph-flask x="370" y="24" width="20" height="20" />
      <ph-books x="370" y="132" width="20" height="20" />
    </g>

    <!-- the one idea -->
    <circle cx="260" cy="90" r="30" fill="#c84a64" />
    <ph-virus x="245" y="75" width="30" height="30" style="color:#fff" />
    <text x="260" y="140" text-anchor="middle" class="idea">malaria</text>
    <text x="260" y="154" text-anchor="middle" class="cap">one idea</text>
    <text x="260" y="190" text-anchor="middle" class="note">The same thing? A computer cannot know unless someone writes it down.</text>
  </svg>
</template>

<script setup>
const sources = [
  { label: 'Clinic', code: '"malaria"', x: 8, y: 8, ex: 164, ey: 34 },
  { label: 'National report', code: '"paludisme"', x: 8, y: 116, ex: 164, ey: 142 },
  { label: 'Lab system', code: 'MAL-F (local)', x: 356, y: 8, ex: 356, ey: 34 },
  { label: 'Research database', code: 'D008288 (MeSH)', x: 356, y: 116, ex: 356, ey: 142 },
]
</script>

<style scoped>
.who { font-size: 10.5px; font-weight: 700; fill: #1b2430; }
.code { font-size: 11px; fill: #1d4f8a; font-family: ui-monospace, Menlo, monospace; }
.idea { font-size: 13px; font-weight: 800; fill: #c84a64; }
.cap { font-size: 10px; fill: #5a6778; }
.q { font-size: 11px; font-weight: 800; fill: #c84a64; }
.note { font-size: 10.5px; font-style: italic; fill: #5a6778; }
</style>
