<!-- Select, don't generate: the LLM extracts and selects, a terminology server proposes, a KG or shape check decides, and uncertain cases go to a human. -->
<template>
  <svg viewBox="0 0 880 124" class="illus" role="img" aria-label="Clinical text, then the LLM extracts a mention, a terminology server looks it up and translates it, the LLM selects a code and justifies it, and a KG or shape check either passes it as coded output with provenance or, when uncertain, sends it to human review">
    <defs>
      <marker id="sp-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
      <marker id="sp-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2e7d32" /></marker>
      <marker id="sp-o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b38b00" /></marker>
    </defs>

    <g stroke="#1d4f8a" stroke-width="2" fill="none">
      <line v-for="i in 4" :key="'a' + i" :x1="i * 156 - 28" y1="62" :x2="i * 156 - (i === 4 ? 10 : 4)" y2="62" marker-end="url(#sp-n)" />
    </g>
    <line x1="700" y1="40" x2="752" y2="24" stroke="#2e7d32" stroke-width="2" marker-end="url(#sp-g)" />
    <line x1="700" y1="84" x2="752" y2="100" stroke="#b38b00" stroke-width="2" marker-end="url(#sp-o)" />
    <text x="722" y="22" text-anchor="middle" class="lab g">pass</text>
    <text x="724" y="112" text-anchor="middle" class="lab o">uncertain</text>

    <g v-for="(s, i) in steps" :key="s.a">
      <rect :x="i * 156" y="32" width="128" height="60" rx="8" :fill="s.hi ? '#e7f0fb' : '#fff'" stroke="#1d4f8a" :stroke-width="s.hi ? 2.2 : 1.4" />
      <text :x="i * 156 + 64" y="74" text-anchor="middle" class="t">{{ s.a }}</text>
      <text :x="i * 156 + 64" y="87" text-anchor="middle" class="u">{{ s.b }}</text>
    </g>
    <ph-file-text x="54" y="38" width="20" height="20" style="color:#5b6675" />
    <ph-robot x="210" y="38" width="20" height="20" style="color:#1d4f8a" />
    <ph-book-open-text x="366" y="38" width="20" height="20" style="color:#1d4f8a" />
    <ph-robot x="522" y="38" width="20" height="20" style="color:#1d4f8a" />

    <!-- check -->
    <path d="M618 62 L668 22 L718 62 L668 102 Z" fill="#e7f0fb" stroke="#1d4f8a" stroke-width="2.2" />
    <ph-graph x="658" y="32" width="20" height="20" style="color:#1d4f8a" />
    <text x="668" y="68" text-anchor="middle" class="t">KG / shape</text>
    <text x="668" y="81" text-anchor="middle" class="u">check</text>

    <!-- outcomes -->
    <rect x="756" y="1" width="122" height="46" rx="8" fill="#eaf5ea" stroke="#2e7d32" stroke-width="1.4" />
    <ph-seal-check x="764" y="14" width="20" height="20" style="color:#2e7d32" />
    <text x="790" y="21" class="t g" text-anchor="start">Coded output</text>
    <text x="790" y="36" class="u">+ provenance</text>
    <rect x="756" y="77" width="122" height="46" rx="8" fill="#fff3cd" stroke="#b38b00" stroke-width="1.4" />
    <ph-user-check x="764" y="90" width="20" height="20" style="color:#8a6a00" />
    <text x="790" y="97" class="t o" text-anchor="start">Abstain:</text>
    <text x="790" y="112" class="u">human review</text>
  </svg>
</template>

<script setup>
const steps = [
  { a: 'Clinical text', b: 'notes, reports' },
  { a: 'LLM extracts', b: 'the mention' },
  { a: 'Terminology server', b: 'lookup · translate', hi: true },
  { a: 'LLM selects code', b: '+ justifies' },
]
</script>

<style scoped>
.t { font-size: 11.5px; font-weight: 700; fill: #1b2430; }
.u { font-size: 10.5px; fill: #5b6675; }
.g { fill: #2e7d32; }
.o { fill: #8a6a00; }
.lab { font-size: 10.5px; font-style: italic; font-weight: 700; }
</style>
