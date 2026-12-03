<!-- The 2025 lesson: MoH-owned, MoH-hosted systems survived the funding shock; partner-hosted ones went dark. -->
<template>
  <svg viewBox="0 0 880 76" class="illus" role="img" aria-label="MoH-owned and MoH-hosted systems, such as national DHIS2 instances run by local staff, survived. Partner-hosted systems, such as PEPFAR DATIM, went dark">
    <!-- survived -->
    <rect x="1" y="1" width="429" height="74" rx="10" fill="#eaf5ea" stroke="#2e7d32" stroke-width="1.5" />
    <circle cx="38" cy="38" r="24" fill="#2e7d32" />
    <ph-hard-drives x="26" y="26" width="24" height="24" style="color:#fff" />
    <text x="74" y="33" class="ti g">MoH-owned, MoH-hosted</text>
    <text x="74" y="57" class="sub">national DHIS2 instances, local staff</text>
    <rect x="318" y="14" width="100" height="28" rx="14" fill="#2e7d32" />
    <ph-check-circle x="328" y="20" width="16" height="16" style="color:#fff" />
    <text x="350" y="33" class="st">survived</text>

    <!-- went dark -->
    <rect x="451" y="1" width="428" height="74" rx="10" fill="#f1f2f4" stroke="#9aa6b5" stroke-width="1.5" stroke-dasharray="6 4" />
    <circle cx="488" cy="38" r="24" fill="#8f9bab" />
    <ph-power x="476" y="26" width="24" height="24" style="color:#fff" />
    <text x="524" y="33" class="ti d">Partner-hosted</text>
    <text x="524" y="57" class="sub">e.g. PEPFAR DATIM, "turned off overnight"</text>
    <rect x="766" y="14" width="102" height="28" rx="14" fill="#2b313b" />
    <ph-moon x="776" y="20" width="16" height="16" style="color:#fff" />
    <text x="798" y="33" class="st">went dark</text>
  </svg>
</template>

<style scoped>
.ti { font-size: 14px; font-weight: 700; }
.g { fill: #1f5e23; }
.d { fill: #3b4350; }
.sub { font-size: 11.5px; fill: #5b6675; }
.st { font-size: 12px; font-weight: 700; fill: #fff; }
</style>
