<!-- "Things, not strings": four labels in four languages, one identifier. -->
<template>
  <svg viewBox="0 0 440 132" class="illus" role="img" aria-label="The labels malaria, paludisme, sibiru and Zazzaɓin cizon Sauro all point to one thing, wd:Q12156">
    <defs>
      <marker id="str-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#c8902c" /></marker>
    </defs>
    <g stroke="#e0a64a" stroke-width="2" fill="none">
      <line x1="198" y1="18" x2="323" y2="48.9" marker-end="url(#str-g)" />
      <line x1="198" y1="48" x2="322" y2="55.7" marker-end="url(#str-g)" />
      <line x1="198" y1="78" x2="322" y2="62.7" marker-end="url(#str-g)" />
      <line x1="198" y1="108" x2="323" y2="69.4" marker-end="url(#str-g)" />
    </g>
    <g v-for="(s, i) in labels" :key="s.t">
      <rect x="0" :y="6 + i * 30" width="196" height="24" rx="12" fill="#fff" stroke="#b9cfe9" stroke-width="1.5" />
      <text x="12" :y="22.5 + i * 30" class="s">“{{ s.t }}”</text>
      <text x="184" :y="22.5 + i * 30" text-anchor="end" class="lang">{{ s.l }}</text>
    </g>
    <text x="262" y="125" text-anchor="middle" class="lbl">rdfs:label</text>
    <circle cx="360" cy="58" r="34" fill="#c84a64" />
    <ph-virus x="342" y="40" width="36" height="36" style="color:#fff" />
    <text x="360" y="110" text-anchor="middle" class="id">wd:Q12156</text>
    <text x="360" y="125" text-anchor="middle" class="sub">one thing, many names</text>
  </svg>
</template>

<script setup>
const labels = [
  { t: 'malaria', l: 'en' },
  { t: 'paludisme', l: 'fr' },
  { t: 'sibiru', l: 'wo' },
  { t: 'Zazzaɓin cizon Sauro', l: 'ha' },
]
</script>

<style scoped>
.s { font-size: 12.5px; fill: #1b2430; }
.lang { font-size: 10px; fill: #6b7a8f; font-family: ui-monospace, Menlo, monospace; }
.lbl { font-size: 10.5px; fill: #8a5a00; font-style: italic; }
.id { font-size: 12.5px; font-weight: 700; fill: #1d4f8a; font-family: ui-monospace, Menlo, monospace; }
.sub { font-size: 10.5px; fill: #5b6675; }
</style>
