<!-- The SOSA Observation pattern, with a body-temperature example in each box. -->
<template>
  <svg viewBox="0 0 440 252" class="illus" role="img" aria-label="SOSA Observation pattern: an Observation is made by a Sensor, observes an ObservableProperty of a FeatureOfInterest, has a Result and a result time">
    <defs>
      <marker id="so-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
    </defs>

    <g stroke="#1d4f8a" stroke-width="1.6" fill="none">
      <line x1="168" y1="106" x2="107" y2="52" marker-end="url(#so-n)" />
      <line x1="272" y1="106" x2="333" y2="52" marker-end="url(#so-n)" />
      <line x1="168" y1="142" x2="107" y2="202" marker-end="url(#so-n)" />
      <line x1="220" y1="150" x2="220" y2="202" marker-end="url(#so-n)" />
      <line x1="272" y1="142" x2="333" y2="202" marker-end="url(#so-n)" />
      <line x1="152" y1="28" x2="286" y2="28" marker-end="url(#so-n)" />
    </g>
    <text x="128" y="82" text-anchor="end" class="edge">madeBySensor</text>
    <text x="312" y="82" class="edge">observedProperty</text>
    <text x="128" y="180" text-anchor="end" class="edge">hasFeatureOfInterest</text>
    <text x="226" y="182" class="edge">resultTime</text>
    <text x="314" y="180" class="edge">hasResult</text>
    <text x="220" y="22" text-anchor="middle" class="edge">observes</text>

    <ellipse cx="220" cy="124" rx="72" ry="26" fill="#c84a64" />
    <text x="220" y="122" text-anchor="middle" class="obs">sosa:Observation</text>
    <text x="220" y="137" text-anchor="middle" class="obsx">a temperature reading</text>

    <!-- Sensor -->
    <rect x="2" y="8" width="150" height="40" rx="8" fill="#fff" stroke="#1d4f8a" stroke-width="1.5" />
    <ph-thermometer x="10" y="19" width="18" height="18" style="color:#1d4f8a" />
    <text x="34" y="25" class="term">Sensor</text>
    <text x="34" y="40" class="ex">thermometer T-3</text>
    <!-- ObservableProperty -->
    <rect x="288" y="8" width="150" height="40" rx="8" fill="#fff" stroke="#1d4f8a" stroke-width="1.5" />
    <ph-heartbeat x="296" y="19" width="18" height="18" style="color:#1d4f8a" />
    <text x="320" y="25" class="term">ObservableProperty</text>
    <text x="320" y="40" class="ex">body temperature</text>
    <!-- FeatureOfInterest -->
    <rect x="2" y="204" width="150" height="40" rx="8" fill="#fff" stroke="#1d4f8a" stroke-width="1.5" />
    <ph-user x="10" y="215" width="18" height="18" style="color:#1d4f8a" />
    <text x="34" y="221" class="term">FeatureOfInterest</text>
    <text x="34" y="236" class="ex">patient P-017</text>
    <!-- result time -->
    <rect x="166" y="204" width="108" height="40" rx="8" fill="#fff" stroke="#1d4f8a" stroke-width="1.5" stroke-dasharray="4 3" />
    <ph-calendar x="172" y="215" width="18" height="18" style="color:#1d4f8a" />
    <text x="194" y="221" class="term">xsd:dateTime</text>
    <text x="194" y="236" class="ex">30 Nov, 10:00</text>
    <!-- Result -->
    <rect x="288" y="204" width="150" height="40" rx="8" fill="#fff" stroke="#1d4f8a" stroke-width="1.5" />
    <ph-hash x="296" y="215" width="18" height="18" style="color:#1d4f8a" />
    <text x="320" y="221" class="term">Result</text>
    <text x="320" y="236" class="ex">38.9 °C (QUDT unit)</text>
  </svg>
</template>

<style scoped>
.edge { font-size: 10px; font-style: italic; fill: #1d4f8a; paint-order: stroke; stroke: #fff; stroke-width: 4px; }
.obs { font-size: 12px; font-weight: 700; fill: #fff; font-family: ui-monospace, Menlo, monospace; }
.obsx { font-size: 9.5px; font-style: italic; fill: #fde8ec; }
.term { font-size: 9.5px; font-weight: 700; fill: #1d4f8a; font-family: ui-monospace, Menlo, monospace; }
.ex { font-size: 10px; font-style: italic; fill: #5b6675; }
</style>
