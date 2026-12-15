<!-- Programme at a glance, one column per day (data: data/bisemweb.js). -->
<template>
  <div class="cols">
    <div v-for="(d, i) in programme" :key="d.label" class="day">
      <div class="hd" :style="{ background: heads[i] }">
        <div class="lb">{{ d.label }}</div>
        <div class="dt">{{ d.date }}</div>
      </div>
      <ol>
        <li v-for="s in d.sessions" :key="s.t + s.who">
          <div class="t"><span v-if="s.time" class="tm">{{ s.time }}</span>{{ s.t }}</div>
          <div class="w">
            {{ s.who }}
            <span v-if="s.tag" class="pill" :class="tagClass(s.tag)">{{ s.tag }}</span>
          </div>
        </li>
      </ol>
    </div>
  </div>
</template>

<script setup>
import { programme } from '../data/bisemweb.js'
const heads = ['#2fd0c6', '#3f6fe0', '#d2426f']
const tagClass = t => t.includes('keynote') ? 'key' : t === 'proposed' || t.includes('to be confirmed') ? 'prop' : t === 'hands-on' ? 'hands' : ''
</script>

<style scoped>
.cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.9rem; height: 100%; }
.day { background: #fff; border: 1px solid #e3e9f4; border-radius: 0.8rem; overflow: hidden; box-shadow: 0 4px 14px rgba(13, 27, 76, 0.07); }
.hd { padding: 0.55rem 0.85rem; color: #fff; }
.lb { font-size: 0.95rem; font-weight: 800; }
.dt { font-size: 0.66rem; font-weight: 600; opacity: 0.92; }
ol { list-style: none; margin: 0; padding: 0.35rem 0.85rem 0.6rem; }
li { padding: 0.34rem 0; border-bottom: 1px dashed #dfe6f2; margin: 0; }
li:last-child { border-bottom: 0; }
.tm { margin-right: 0.35rem; font-size: 0.56rem; font-weight: 800; letter-spacing: 0.02em; color: #3f6fe0; font-variant-numeric: tabular-nums; white-space: nowrap; }
.t { font-size: 0.7rem; font-weight: 700; line-height: 1.3; color: #0d1b4c; }
.w { font-size: 0.6rem; color: #5a6788; margin-top: 0.12rem; }
.pill {
  margin-left: 0.25rem; font-size: 0.5rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;
  padding: 0.02rem 0.35rem; border-radius: 999px; background: #e6f8f6; color: #0f8f88; white-space: nowrap;
}
.pill.key { background: #fdeccf; color: #9a5b00; }
.pill.prop { background: #eef1f7; color: #5a6788; }
.pill.hands { background: #fde4ec; color: #a8264f; }
</style>
