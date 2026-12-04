<!-- Timeline of the BI&SemWeb editions with host and theme (data: data/bisemweb.js). Cards alternate above and below the line. -->
<template>
  <div class="tl">
    <div class="line" />
    <div v-for="(e, i) in editions" :key="e.year" class="stop" :style="{ left: `${pos(i)}%` }">
      <div class="dot" :class="{ cur: e.current }">{{ e.n }}</div>
    </div>
    <div
      v-for="(e, i) in editions" :key="'c' + e.year"
      class="card" :class="[i % 2 ? 'below' : 'above', { cur: e.current }]"
      :style="{ left: `${pos(i) - 10.5}%` }"
    >
      <div class="top">
        <span class="yr">{{ e.year }}</span>
        <span v-if="e.format" class="fmt">{{ e.format }}</span>
      </div>
      <div class="city">{{ e.city }}, {{ e.country }}</div>
      <div class="host">{{ e.host }}</div>
      <div class="theme">{{ e.theme }}</div>
      <div v-if="e.note" class="note">{{ e.note }}</div>
    </div>
  </div>
</template>

<script setup>
import { editions } from '../data/bisemweb.js'
const pos = i => 11.5 + i * 11
</script>

<style scoped>
.tl { position: relative; width: 100%; height: 100%; }
.line {
  position: absolute; left: 9%; right: 9%; top: 50%; height: 4px; margin-top: -2px; border-radius: 2px;
  background: linear-gradient(90deg, #2fd0c6, #3f6fe0 55%, #f2a33a);
}
.stop { position: absolute; top: 50%; width: 0; height: 0; }
.dot {
  position: absolute; left: -14px; top: -14px; width: 28px; height: 28px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: #0d1b4c; color: #fff; font-size: 0.72rem; font-weight: 800; box-shadow: 0 0 0 4px #f3f6fb;
}
.dot.cur { background: #f2a33a; color: #0d1b4c; transform: scale(1.2); }
.card {
  position: absolute; width: 21%; padding: 0.55rem 0.7rem 0.6rem; border-radius: 0.7rem;
  background: #fff; border: 1px solid #e3e9f4; box-shadow: 0 4px 14px rgba(13, 27, 76, 0.07);
  font-size: 0.64rem; line-height: 1.32;
}
.card.above { bottom: calc(50% + 24px); }
.card.below { top: calc(50% + 24px); }
.card::after {
  content: ''; position: absolute; left: 50%; width: 2px; height: 12px; margin-left: -1px; background: #c8d3e8;
}
.card.above::after { top: 100%; }
.card.below::after { bottom: 100%; }
.card.cur { background: #0d1b4c; border-color: #0d1b4c; color: #fff; box-shadow: 0 6px 18px rgba(13, 27, 76, 0.25); }
.top { display: flex; align-items: center; justify-content: space-between; gap: 0.3rem; }
.yr { font-size: 1.05rem; font-weight: 800; color: #d2426f; letter-spacing: -0.01em; }
.card.cur .yr { color: #f2a33a; }
.fmt {
  font-size: 0.55rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;
  padding: 0.05rem 0.4rem; border-radius: 999px; background: #e6f8f6; color: #0f8f88;
}
.card.cur .fmt { background: rgba(47, 208, 198, 0.2); color: #6fe6dd; }
.city { margin-top: 0.15rem; font-size: 0.74rem; font-weight: 800; }
.host { color: #5a6788; }
.card.cur .host { color: #b8c6ee; }
.theme { margin-top: 0.3rem; font-weight: 600; color: #0d1b4c; }
.card.cur .theme { color: #fff; font-size: 0.74rem; }
.note { margin-top: 0.15rem; font-style: italic; color: #5a6788; }
</style>
