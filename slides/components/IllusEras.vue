<!-- Three generations of the network: the Internet links machines, the Web links documents, the Semantic Web links things. -->
<template>
  <svg viewBox="0 0 600 158" class="illus" role="img" aria-label="The Internet links machines, the Web links documents with hyperlinks, the Semantic Web links things with typed links">
    <defs>
      <marker id="eras-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1d4f8a" /></marker>
      <marker id="eras-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#c8902c" /></marker>
    </defs>

    <!-- Internet: machines -->
    <g stroke="#9aa6b5" stroke-width="2.5">
      <line x1="55" y1="42" x2="145" y2="42" /><line x1="145" y1="42" x2="100" y2="92" /><line x1="100" y1="92" x2="55" y2="42" />
    </g>
    <circle cx="55" cy="42" r="18" fill="#6b7a8f" /><ph-desktop x="45" y="32" width="20" height="20" style="color:#fff" />
    <circle cx="145" cy="42" r="18" fill="#6b7a8f" /><ph-hard-drives x="135" y="32" width="20" height="20" style="color:#fff" />
    <circle cx="100" cy="92" r="18" fill="#6b7a8f" /><ph-cpu x="90" y="82" width="20" height="20" style="color:#fff" />
    <text x="100" y="131" text-anchor="middle" class="t1">~1970 · Internet</text>
    <text x="100" y="148" text-anchor="middle" class="t2">links machines · IP addresses</text>

    <text x="200" y="76" text-anchor="middle" class="chev">›</text>

    <!-- Web: documents -->
    <g stroke="#1d4f8a" stroke-width="2" fill="none">
      <line x1="275" y1="42" x2="323" y2="42" marker-end="url(#eras-n)" />
      <line x1="331.6" y1="56.9" x2="314.8" y2="75.6" marker-end="url(#eras-n)" />
      <line x1="286.6" y1="77.1" x2="269.8" y2="58.4" marker-end="url(#eras-n)" />
    </g>
    <circle cx="255" cy="42" r="18" fill="#fff" stroke="#1d4f8a" stroke-width="2" /><ph-file-text x="245" y="32" width="20" height="20" style="color:#1d4f8a" />
    <circle cx="345" cy="42" r="18" fill="#fff" stroke="#1d4f8a" stroke-width="2" /><ph-file-text x="335" y="32" width="20" height="20" style="color:#1d4f8a" />
    <circle cx="300" cy="92" r="18" fill="#fff" stroke="#1d4f8a" stroke-width="2" /><ph-file-text x="290" y="82" width="20" height="20" style="color:#1d4f8a" />
    <text x="300" y="131" text-anchor="middle" class="t1">~1990 · Web</text>
    <text x="300" y="148" text-anchor="middle" class="t2">links documents · URLs, hyperlinks</text>

    <text x="400" y="76" text-anchor="middle" class="chev">›</text>

    <!-- Semantic Web: things, with typed links -->
    <g stroke="#c8902c" stroke-width="2" fill="none">
      <line x1="525" y1="42" x2="477" y2="42" marker-end="url(#eras-g)" />
      <line x1="486.6" y1="77.1" x2="469.8" y2="58.4" marker-end="url(#eras-g)" />
      <line x1="513.4" y1="77.1" x2="530.2" y2="58.4" marker-end="url(#eras-g)" />
    </g>
    <text x="500" y="35" text-anchor="middle" class="lbl">treats</text>
    <text x="474" y="78" text-anchor="end" class="lbl">diagnosis</text>
    <text x="526" y="78" text-anchor="start" class="lbl">visits</text>
    <circle cx="455" cy="42" r="18" fill="#c84a64" /><ph-virus x="445" y="32" width="20" height="20" style="color:#fff" />
    <circle cx="545" cy="42" r="18" fill="#1d4f8a" /><ph-hospital x="535" y="32" width="20" height="20" style="color:#fff" />
    <circle cx="500" cy="92" r="18" fill="#f2a93b" /><ph-user x="490" y="82" width="20" height="20" style="color:#fff" />
    <text x="500" y="131" text-anchor="middle" class="t1">~2001 · Semantic Web</text>
    <text x="500" y="148" text-anchor="middle" class="t2">links things · URIs, typed links</text>
  </svg>
</template>

<style scoped>
.t1 { font-size: 13px; font-weight: 700; fill: #1d4f8a; }
.t2 { font-size: 11px; fill: #5b6675; }
.lbl { font-size: 10px; fill: #8a5a00; font-style: italic; }
.chev { font-size: 44px; fill: #c5d3e6; }
</style>
