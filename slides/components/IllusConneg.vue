<!-- Content negotiation: one URI for the thing, a 303 redirect to an HTML page or to RDF, chosen by the Accept header. -->
<template>
  <svg viewBox="0 0 440 200" class="illus" role="img" aria-label="A browser and a program request the URI of malaria; the server answers 303 See Other, to an HTML page for the browser and to a Turtle file for the program">
    <defs>
      <marker id="cn-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
      <marker id="cn-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2e7d32" /></marker>
    </defs>

    <!-- arrows -->
    <g stroke-width="2" fill="none">
      <line x1="125" y1="39" x2="184.7" y2="77.3" stroke="#1d4f8a" marker-end="url(#cn-n)" />
      <line x1="125" y1="161" x2="184.7" y2="122.7" stroke="#2e7d32" marker-end="url(#cn-g)" />
      <line x1="253.6" y1="78.4" x2="312" y2="41" stroke="#1d4f8a" marker-end="url(#cn-n)" />
      <line x1="253.6" y1="121.6" x2="312" y2="159" stroke="#2e7d32" marker-end="url(#cn-g)" />
    </g>
    <text x="150" y="45" text-anchor="middle" class="ar n">GET</text>
    <text x="150" y="162" text-anchor="middle" class="ar g">GET</text>
    <text x="290" y="45" text-anchor="middle" class="ar n">303</text>
    <text x="290" y="162" text-anchor="middle" class="ar g">303</text>

    <!-- clients -->
    <rect x="1" y="14" width="124" height="50" rx="8" fill="#fff" stroke="#1d4f8a" stroke-width="1.5" />
    <ph-browser x="9" y="20" width="20" height="20" style="color:#1d4f8a" />
    <text x="35" y="35" class="ti n">browser</text>
    <text x="9" y="55" class="mono">Accept: text/html</text>

    <rect x="1" y="136" width="124" height="50" rx="8" fill="#fff" stroke="#2e7d32" stroke-width="1.5" />
    <ph-code x="9" y="142" width="20" height="20" style="color:#2e7d32" />
    <text x="35" y="157" class="ti g">program</text>
    <text x="9" y="177" class="mono">Accept: text/turtle</text>

    <!-- the thing -->
    <circle cx="220" cy="100" r="38" fill="#c84a64" />
    <ph-virus x="202" y="82" width="36" height="36" style="color:#fff" />
    <text x="220" y="154" text-anchor="middle" class="mono">/resource/Malaria</text>
    <text x="220" y="172" text-anchor="middle" class="ti r">the disease itself</text>

    <!-- representations -->
    <rect x="315" y="14" width="124" height="50" rx="8" fill="#fff" stroke="#1d4f8a" stroke-width="1.5" />
    <ph-file-text x="323" y="20" width="20" height="20" style="color:#1d4f8a" />
    <text x="349" y="35" class="ti n">HTML page</text>
    <text x="323" y="55" class="mono">/page/Malaria</text>

    <rect x="315" y="136" width="124" height="50" rx="8" fill="#fff" stroke="#2e7d32" stroke-width="1.5" />
    <ph-brackets-curly x="323" y="142" width="20" height="20" style="color:#2e7d32" />
    <text x="349" y="157" class="ti g">RDF data</text>
    <text x="323" y="177" class="mono">/data/Malaria.ttl</text>
  </svg>
</template>

<style scoped>
.ti { font-size: 12px; font-weight: 700; }
.ar { font-size: 10.5px; font-weight: 700; }
.n { fill: #1d4f8a; }
.g { fill: #2e7d32; }
.r { fill: #c84a64; }
.mono { font-size: 9.5px; fill: #1b2430; font-family: ui-monospace, Menlo, monospace; }
</style>
