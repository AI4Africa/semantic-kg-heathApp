<!-- The ontology spectrum, after Lassila & McGuinness (2001), with health resources placed on it. -->
<template>
  <svg viewBox="0 0 880 122" class="illus" role="img" aria-label="A spectrum from term lists to logical ontologies: term list, glossary, thesaurus, taxonomy, schema, axioms; SKOS covers glossaries to taxonomies, RDFS schemas, OWL axioms">
    <defs>
      <marker id="sp-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#9aa6b5" /></marker>
    </defs>
    <line x1="110" y1="11" x2="770" y2="11" stroke="#9aa6b5" stroke-width="1.5" marker-end="url(#sp-a)" />
    <text x="10" y="15" class="end">vocabulary</text>
    <text x="870" y="15" text-anchor="end" class="end">ontology</text>
    <text x="440" y="15" text-anchor="middle" class="mid">more formal meaning, more inference</text>

    <g v-for="(s, i) in steps" :key="s.t">
      <rect :x="x(i)" y="22" :width="w" height="42" rx="6" :fill="s.c" />
      <text :x="x(i) + w / 2" y="39" text-anchor="middle" class="st" :fill="i > 2 ? '#fff' : '#0f2f57'">{{ s.t }}</text>
      <text :x="x(i) + w / 2" y="55" text-anchor="middle" class="sd" :fill="i > 2 ? '#e6eefa' : '#2f4f78'">{{ s.d }}</text>
      <text :x="x(i) + w / 2" y="114" text-anchor="middle" class="ex">{{ s.e }}</text>
    </g>

    <g stroke="#1d4f8a" stroke-width="1.5" fill="none">
      <path :d="`M${x(1) + 6} 69 v6 H${x(3) + w - 6} v-6`" />
      <path :d="`M${x(4) + 6} 69 v6 H${x(4) + w - 6} v-6`" />
      <path :d="`M${x(5) + 6} 69 v6 H${x(5) + w - 6} v-6`" />
    </g>
    <text :x="(x(1) + x(3) + w) / 2" y="90" text-anchor="middle" class="lang">SKOS</text>
    <text :x="x(4) + w / 2" y="90" text-anchor="middle" class="lang">RDFS</text>
    <text :x="x(5) + w / 2" y="90" text-anchor="middle" class="lang">OWL</text>
  </svg>
</template>

<script setup>
const w = (860 - 5 * 6) / 6
const x = i => 10 + i * (w + 6)
const steps = [
  { t: 'Term list', d: 'codes, identifiers', e: 'local lab codes', c: '#dce8f6' },
  { t: 'Glossary', d: 'terms + definitions', e: 'a data dictionary', c: '#bcd2ec' },
  { t: 'Thesaurus', d: 'broader / narrower', e: 'MeSH', c: '#93b4dc' },
  { t: 'Taxonomy', d: 'formal is-a hierarchy', e: 'ICD-10, ICD-11 MMS', c: '#5f8fc6' },
  { t: 'Schema', d: 'classes, properties', e: 'schema.org', c: '#2f68a8' },
  { t: 'Axioms', d: 'logical constraints', e: 'SNOMED CT (OWL 2 EL)', c: '#0f2f57' },
]
</script>

<style scoped>
.end { font-size: 12.5px; font-weight: 700; fill: #1d4f8a; }
.mid { font-size: 11px; font-style: italic; fill: #5b6675; paint-order: stroke; stroke: #fff; stroke-width: 8px; }
.st { font-size: 13px; font-weight: 700; }
.sd { font-size: 10.5px; }
.lang { font-size: 11.5px; font-weight: 700; fill: #1d4f8a; font-family: ui-monospace, Menlo, monospace; }
.ex { font-size: 11px; font-style: italic; fill: #8a5a00; }
</style>
