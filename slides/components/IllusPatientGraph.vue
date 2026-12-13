<!-- patient-example.ttl as a graph: the patient, the clinical facts that point to it (ex:subject), and the concepts and organisation the facts point to. ex:encounter links are left out to keep the drawing readable. -->
<template>
  <svg viewBox="0 0 830 304" class="illus" role="img" aria-label="Patient p001 in the middle of six facts: encounter enc001 at clinic A; diagnosis dx002 coded ICD-11 3A51, sickle cell disease; diagnosis dx001 coded with the invented local code MAL-F; medication request med001 for ATC P01BF01, artemether and lumefantrine, with reason dx001; and two lab observations, 7.2 and 10.8 g/dL, both coded LOINC 718-7">
    <defs>
      <marker id="pg-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#7b8797" /></marker>
      <marker id="pg-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2e8b57" /></marker>
    </defs>

    <!-- ex:subject: every fact points to the patient -->
    <g stroke="#9aa6b5" stroke-width="1.3" fill="none">
      <line v-for="f in facts" :key="'s' + f.id" :x1="FX" :y1="f.y" :x2="toPatient(f.y)[0]" :y2="toPatient(f.y)[1]" marker-end="url(#pg-a)" />
    </g>
    <text x="58" y="112" text-anchor="middle" class="edge">ex:subject</text>

    <!-- the patient -->
    <circle :cx="PX" :cy="PY" r="26" fill="#f2a93b" />
    <ph-user x="44" y="141" width="28" height="28" style="color:#fff" />
    <text :x="PX" y="200" text-anchor="middle" class="id">pat:p001</text>
    <text :x="PX" y="213" text-anchor="middle" class="sub">Patient 001</text>
    <text :x="PX" y="225" text-anchor="middle" class="sub">(fictitious)</text>

    <!-- fact → concept edges -->
    <g stroke="#7b8797" stroke-width="1.3" fill="none">
      <line v-for="e in edges" :key="'e' + e.from" :x1="FX + FW" :y1="e.y1" :x2="CX - 2" :y2="e.y2" marker-end="url(#pg-a)" />
    </g>
    <text v-for="e in edges.filter(e => e.label)" :key="'l' + e.from" x="487" :y="e.ly" text-anchor="middle" class="edge">{{ e.label }}</text>

    <!-- ex:reason: the medication points to the malaria diagnosis -->
    <line x1="300" y1="170" x2="300" y2="141" stroke="#2e8b57" stroke-width="1.6" marker-end="url(#pg-g)" />
    <text x="308" y="160" class="edge g">ex:reason</text>

    <!-- the clinical facts -->
    <g v-for="f in facts" :key="f.id">
      <rect :x="FX" :y="f.y - 16" :width="FW" height="32" rx="5" fill="#fff" stroke="#d3dce8" />
      <rect :x="FX" :y="f.y - 16" width="5" height="32" rx="2" :fill="f.color" />
      <text :x="FX + 13" :y="f.y - 2" class="id">{{ f.id }}</text>
      <text :x="FX + 13" :y="f.y + 11" class="sub">{{ f.text }}</text>
    </g>

    <!-- concepts and the organisation -->
    <g v-for="c in concepts" :key="c.id">
      <rect :x="CX" :y="c.y - 16" :width="CW" height="32" rx="16" :fill="c.fill" :stroke="c.stroke" :stroke-dasharray="c.dash || null" stroke-width="1.4" />
      <text :x="CX + 14" :y="c.y - 2" class="id" :style="{ fill: c.ink }">{{ c.id }}</text>
      <text :x="CX + 14" :y="c.y + 11" class="sub">{{ c.text }}</text>
    </g>
  </svg>
</template>

<script setup>
const PX = 58, PY = 155
const FX = 180, FW = 230
const CX = 566, CW = 258
const facts = [
  { id: 'pat:enc001', text: 'Encounter · 2026-03-14', y: 26, color: '#7b8797' },
  { id: 'pat:dx002', text: 'Diagnosis · "Sickle cell disease"', y: 74, color: '#c84a64' },
  { id: 'pat:dx001', text: 'Diagnosis · "Falciparum malaria"', y: 122, color: '#c84a64' },
  { id: 'pat:med001', text: 'Medication request · 2026-03-14', y: 186, color: '#2e8b57' },
  { id: 'pat:obs001', text: 'Lab observation · 7.2 g/dL · 2026-03-14', y: 238, color: '#4a78ad' },
  { id: 'pat:obs002', text: 'Lab observation · 10.8 g/dL · 2026-03-28', y: 286, color: '#4a78ad' },
]
const concepts = [
  { id: 'pat:clinicA', text: 'Health Centre A (fictitious) · prov:Organization', y: 26, fill: '#f1f3f6', stroke: '#c3cad4', ink: '#4a5566' },
  { id: 'icd11:975559344', text: 'ICD-11 3A51 · Sickle cell disease', y: 74, fill: '#eef3f9', stroke: '#1d4f8a', ink: '#1d4f8a' },
  { id: 'loc:MAL-F', text: 'local code, invented · Falciparum malaria', y: 122, fill: '#fff6e6', stroke: '#c8902c', ink: '#8a5a00', dash: '4 3' },
  { id: 'atc:P01BF01', text: 'ATC · artemether and lumefantrine', y: 186, fill: '#eef3f9', stroke: '#1d4f8a', ink: '#1d4f8a' },
  { id: 'loinc:718-7', text: 'LOINC · Hemoglobin [Mass/volume] in Blood', y: 262, fill: '#eef3f9', stroke: '#1d4f8a', ink: '#1d4f8a' },
]
const edges = [
  { from: 'enc001', y1: 26, y2: 26, label: 'ex:facility', ly: 21 },
  { from: 'dx002', y1: 74, y2: 74, label: 'ex:code', ly: 69 },
  { from: 'dx001', y1: 122, y2: 122, label: 'ex:code', ly: 117 },
  { from: 'med001', y1: 186, y2: 186, label: 'ex:medication', ly: 181 },
  { from: 'obs001', y1: 238, y2: 255, label: 'ex:code', ly: 238 },
  { from: 'obs002', y1: 286, y2: 269 },
]
// End point of an ex:subject arrow, on the patient's circle.
function toPatient(y) {
  const dx = FX - PX, dy = y - PY, l = Math.hypot(dx, dy)
  return [PX + (30 * dx) / l, PY + (30 * dy) / l]
}
</script>

<style scoped>
.id { font-size: 10.5px; font-weight: 700; fill: #1b2430; font-family: ui-monospace, Menlo, monospace; }
.sub { font-size: 9.5px; fill: #5a6778; }
.edge { font-size: 9.5px; font-style: italic; fill: #5a6778; font-family: ui-monospace, Menlo, monospace; }
.g { fill: #2e8b57; }
</style>
