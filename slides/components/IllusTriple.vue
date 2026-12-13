<!-- Two triples about patient 001: an IRI object (a diagnosis) and a literal object (a typed value). -->
<template>
  <svg viewBox="0 0 520 172" class="illus" role="img" aria-label="Triple 1: subject pat:p001, predicate ex:diagnosis, object mesh:D016778, an IRI. Triple 2: subject pat:p001, predicate ex:lastHaemoglobin, object the literal 7.2 typed xsd:decimal">
    <defs>
      <marker id="tr-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
    </defs>
    <text x="80" y="14" text-anchor="middle" class="role">SUBJECT</text>
    <text x="254" y="14" text-anchor="middle" class="role">PREDICATE</text>
    <text x="430" y="14" text-anchor="middle" class="role">OBJECT</text>

    <!-- triple 1: IRI object -->
    <ellipse cx="80" cy="50" rx="64" ry="20" fill="#fff" stroke="#1d4f8a" stroke-width="1.8" />
    <text x="80" y="54" text-anchor="middle" class="iri">pat:p001</text>
    <line x1="145" y1="50" x2="347" y2="50" stroke="#1d4f8a" stroke-width="1.8" marker-end="url(#tr-a)" />
    <text x="248" y="43" text-anchor="middle" class="pred">ex:diagnosis</text>
    <ellipse cx="430" cy="50" rx="82" ry="20" fill="#fff" stroke="#1d4f8a" stroke-width="1.8" />
    <text x="430" y="54" text-anchor="middle" class="iri">mesh:D016778</text>
    <text x="430" y="84" text-anchor="middle" class="gloss">Malaria, Falciparum</text>

    <!-- triple 2: literal object -->
    <path d="M80,71 L80,120 L355,120" fill="none" stroke="#1d4f8a" stroke-width="1.8" marker-end="url(#tr-a)" />
    <text x="220" y="113" text-anchor="middle" class="pred">ex:lastHaemoglobin</text>
    <rect x="358" y="104" width="148" height="32" rx="3" fill="#fff6e6" stroke="#c8902c" stroke-width="1.8" />
    <text x="432" y="124" text-anchor="middle" class="lit">"7.2"^^xsd:decimal</text>

    <!-- legend -->
    <ellipse cx="22" cy="158" rx="14" ry="7" fill="#fff" stroke="#1d4f8a" stroke-width="1.4" />
    <text x="42" y="162" class="leg">IRI: a global name</text>
    <rect x="150" y="151" width="28" height="14" rx="2" fill="#fff6e6" stroke="#c8902c" stroke-width="1.4" />
    <text x="186" y="162" class="leg">literal: a plain value (text, number, date)</text>
  </svg>
</template>

<style scoped>
.role { font-size: 9.5px; font-weight: 700; letter-spacing: 0.12em; fill: #6b7a8f; }
.iri { font-size: 12px; font-weight: 700; fill: #1d4f8a; font-family: ui-monospace, Menlo, monospace; }
.lit { font-size: 11.5px; font-weight: 700; fill: #8a5a00; font-family: ui-monospace, Menlo, monospace; }
.pred { font-size: 11px; font-style: italic; fill: #1d4f8a; font-family: ui-monospace, Menlo, monospace; }
.gloss { font-size: 10px; fill: #6b7a8f; }
.leg { font-size: 10px; fill: #4a5566; }
</style>
