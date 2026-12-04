<!-- Map of the BI&SemWeb venues, 2019–2026. One edition appears per click (the slide declares `clicks: 7`);
     exports and overview show every edition. Map data: assets/bisemweb/map.json, generated from
     Natural Earth (public domain) via world-atlas, Mercator projection. -->
<template>
  <svg :viewBox="`0 0 ${m.W} ${m.H}`" class="bsw-map" role="img" :aria-label="aria">
    <defs>
      <clipPath id="bm-clip"><rect :width="m.W" :height="m.H" rx="14" /></clipPath>
      <clipPath id="bm-inset"><rect :width="m.inset.W" :height="m.inset.H" rx="10" /></clipPath>
    </defs>

    <g clip-path="url(#bm-clip)">
      <rect :width="m.W" :height="m.H" class="sea" />
      <path v-for="s in m.shapes" :key="s.id + s.name" :d="s.d" :class="shapeClass(s)" />

      <!-- route, in edition order -->
      <path v-for="(d, i) in segments" :key="'r' + i" :d="d" class="route" :class="{ on: i < shown - 1 }" />

      <!-- venues -->
      <g v-for="(v, i) in venues" :key="v.year" class="mk" :class="{ on: i < shown, cur: v.year === 2026, last: i === shown - 1 }">
        <circle v-if="v.year === 2026" :cx="v.x" :cy="v.y" r="22" class="pulse" />
        <circle :cx="v.x" :cy="v.y" :r="v.year === 2026 ? 13 : 11" class="dot" />
        <text :x="v.x" :y="v.y + 4" text-anchor="middle" class="num">{{ v.n }}</text>
        <text :x="v.x + lab(v).dx" :y="v.y + lab(v).dy" :text-anchor="lab(v).a" class="city">{{ v.city }}</text>
        <text :x="v.x + lab(v).dx" :y="v.y + lab(v).dy + 15" :text-anchor="lab(v).a" class="sub">{{ v.year }} · {{ v.country }}</text>
      </g>

      <!-- Africa locator -->
      <g :transform="`translate(12 ${m.H - m.inset.H * 0.82 - 12}) scale(0.82)`">
        <rect :width="m.inset.W" :height="m.inset.H" rx="10" class="inset-bg" />
        <g clip-path="url(#bm-inset)">
          <path :d="m.inset.land" class="inset-land" />
          <path v-for="h in m.inset.hosts" :key="h.id" :d="h.d" class="inset-host" />
          <path :d="m.inset.rect" class="inset-rect" />
        </g>
      </g>
      <text :x="m.W - 10" :y="m.H - 10" text-anchor="end" class="credit">Map data: Natural Earth (public domain)</text>
    </g>
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import m from '../assets/bisemweb/map.json'

const venues = m.venues
const { $clicks, $renderContext } = useSlideContext()
// One edition at the start, one more per click; everything outside the live slide view.
const shown = computed(() => {
  const ctx = $renderContext?.value
  if (ctx && ctx !== 'slide' && ctx !== 'presenter') return venues.length
  return Math.min(venues.length, ($clicks?.value ?? venues.length) + 1)
})
const shownIso = computed(() => new Set(venues.slice(0, shown.value).map(v => v.iso)))
const shapeClass = s => (!s.host || !shownIso.value.has(s.id)) ? 'land' : s.id === '566' ? 'land host now' : 'land host'

// Label placement per edition: offset from the marker and text anchor.
const L = {
  2019: { dx: 17, dy: 0, a: 'start' },
  2020: { dx: 14, dy: -18, a: 'start' },
  2021: { dx: 0, dy: -33, a: 'middle' },
  2022: { dx: 0, dy: -33, a: 'middle' },
  2023: { dx: -16, dy: 0, a: 'end' },
  2024: { dx: -4, dy: 31, a: 'end' },
  2025: { dx: 0, dy: 29, a: 'middle' },
  2026: { dx: 10, dy: 35, a: 'start' },
}
const lab = v => L[v.year]

// Gently curved hops between consecutive venues.
const segments = venues.slice(1).map((b, i) => {
  const a = venues[i]
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2
  const dx = b.x - a.x, dy = b.y - a.y
  const k = 0.18
  return `M${a.x} ${a.y} Q${(mx - dy * k).toFixed(1)} ${(my + dx * k).toFixed(1)} ${b.x} ${b.y}`
})

const aria = 'Map of West and Central Africa with the BI&SemWeb venues in order: ' +
  venues.map(v => `${v.year} ${v.city}, ${v.country}`).join('; ')
</script>

<style scoped>
.bsw-map { display: block; width: 100%; height: 100%; }
.sea { fill: #0a1847; }
.land { fill: #1b2f6d; stroke: #31498f; stroke-width: 0.8; transition: fill 0.5s, stroke 0.5s; }
.land.host { fill: rgba(47, 208, 198, 0.3); stroke: #2fd0c6; stroke-width: 1.2; }
.land.host.now { fill: #f2a33a; fill-opacity: 0.62; stroke: #ffd08a; }
.route { fill: none; stroke: #ffffff; stroke-width: 2; stroke-dasharray: 5 6; stroke-linecap: round; opacity: 0; transition: opacity 0.5s; }
.route.on { opacity: 0.55; }
.mk { opacity: 0; transition: opacity 0.45s, transform 0.45s; }
.mk.on { opacity: 1; }
.dot { fill: #2fd0c6; stroke: #0b1742; stroke-width: 2.5; }
.mk.cur .dot { fill: #f2a33a; }
.mk.last:not(.cur) .dot { stroke: #ffffff; }
.num { font-size: 11px; font-weight: 800; fill: #0b1742; }
.city { font-size: 14px; font-weight: 800; fill: #ffffff; paint-order: stroke; stroke: #0b1742; stroke-width: 4px; stroke-linejoin: round; }
.mk.cur .city { font-size: 17px; fill: #f7c27a; }
.sub { font-size: 11px; font-weight: 600; fill: #a9c4ff; paint-order: stroke; stroke: #0b1742; stroke-width: 4px; stroke-linejoin: round; }
.pulse { fill: none; stroke: #f2a33a; stroke-width: 2; transform-box: fill-box; transform-origin: center; animation: bm-pulse 2.2s ease-out infinite; }
@keyframes bm-pulse { 0% { transform: scale(0.6); opacity: 0.9; } 100% { transform: scale(1.6); opacity: 0; } }
.inset-bg { fill: #0b1742; stroke: rgba(255, 255, 255, 0.28); }
.inset-land { fill: #2a3f86; }
.inset-host { fill: #2fd0c6; }
.inset-rect { fill: none; stroke: #f2a33a; stroke-width: 1.6; }
.credit { font-size: 9px; fill: #8193c4; }
</style>
