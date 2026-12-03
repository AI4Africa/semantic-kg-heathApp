<!-- Two terminology worlds in Africa (WHO-FIC for reporting, CIEL/SNOMED at point of care) and the crosswalks still to be built between them. -->
<template>
  <svg viewBox="0 0 420 234" class="illus" role="img" aria-label="Layer 1, WHO-FIC for aggregate and mortality reporting in DHIS2: ICD-10 in use, transition to ICD-11 at pilot stage. Layer 2, point of care: CIEL, mapped to SNOMED CT, used in South Africa. Layer 3: explicit, open crosswalks across all four, still to be built">
    <defs>
      <marker id="cw-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5b6675" /></marker>
      <marker id="cw-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b38b00" /></marker>
    </defs>

    <!-- 1 · reporting -->
    <rect x="1" y="1" width="418" height="82" rx="8" fill="#eef3f9" stroke="#b9cfe9" />
    <ph-chart-bar x="10" y="7" width="16" height="16" style="color:#1d4f8a" />
    <text x="32" y="19" class="hd n">1 · WHO-FIC: aggregate &amp; mortality reporting (DHIS2)</text>
    <rect x="40" y="42" width="120" height="28" rx="14" fill="#1d4f8a" />
    <text x="100" y="60" text-anchor="middle" class="pill w">ICD-10 · in use</text>
    <rect x="260" y="42" width="120" height="28" rx="14" fill="#fff" stroke="#1d4f8a" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="320" y="60" text-anchor="middle" class="pill n">ICD-11 · pilot</text>
    <line x1="162" y1="56" x2="256" y2="56" stroke="#5b6675" stroke-width="1.6" marker-end="url(#cw-s)" />
    <text x="209" y="50" text-anchor="middle" class="rel">transition</text>

    <!-- 2 · point of care -->
    <rect x="1" y="151" width="418" height="82" rx="8" fill="#fbeff2" stroke="#eac3cc" />
    <ph-first-aid-kit x="10" y="208" width="16" height="16" style="color:#a03a52" />
    <text x="32" y="220" class="hd r">2 · Point of care: CIEL (+ SNOMED CT in South Africa)</text>
    <rect x="40" y="162" width="120" height="28" rx="14" fill="#c84a64" />
    <text x="100" y="180" text-anchor="middle" class="pill w">CIEL</text>
    <rect x="260" y="162" width="120" height="28" rx="14" fill="#fff" stroke="#c84a64" stroke-width="1.6" />
    <text x="320" y="180" text-anchor="middle" class="pill r">SNOMED CT</text>
    <line x1="162" y1="176" x2="256" y2="176" stroke="#5b6675" stroke-width="1.6" marker-end="url(#cw-s)" />
    <text x="209" y="170" text-anchor="middle" class="rel">mapped</text>

    <!-- 3 · crosswalks to build -->
    <g stroke="#b38b00" stroke-width="2" stroke-dasharray="5 4" fill="none">
      <line x1="100" y1="74" x2="100" y2="158" marker-start="url(#cw-g)" marker-end="url(#cw-g)" />
      <line x1="320" y1="74" x2="320" y2="158" marker-start="url(#cw-g)" marker-end="url(#cw-g)" />
    </g>
    <text x="210" y="111" text-anchor="middle" class="hd o">3 · Explicit crosswalks</text>
    <text x="210" y="127" text-anchor="middle" class="sub o">open, versioned, across all four:</text>
    <text x="210" y="141" text-anchor="middle" class="sub o b">still to be built</text>
  </svg>
</template>

<style scoped>
.hd { font-size: 11.5px; font-weight: 700; }
.n { fill: #1d4f8a; }
.r { fill: #a03a52; }
.o { fill: #8a6a00; }
.w { fill: #fff; }
.b { font-weight: 700; }
.pill { font-size: 11.5px; font-weight: 700; }
.rel { font-size: 10px; font-style: italic; fill: #5b6675; }
.sub { font-size: 10.5px; }
</style>
