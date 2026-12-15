<!-- Featured speakers of BI&SemWeb 2026 with their session (data: data/bisemweb.js; photos from the event flyer). -->
<template>
  <div class="grid">
    <div v-for="(s, i) in speakers" :key="s.name" class="sp">
      <img v-if="s.photo" :src="photo(s.photo)" :alt="s.name" class="ph" :style="{ borderColor: rings[i % rings.length] }" />
      <div v-else class="ph ini" :style="{ borderColor: rings[i % rings.length] }" role="img" :aria-label="s.name">{{ initials(s.name) }}</div>
      <div class="txt">
        <div class="nm">{{ s.name }}</div>
        <div class="af">{{ s.aff }}</div>
        <div class="tk">{{ s.talk }}</div>
        <div class="tags">
          <span class="day">Day {{ s.day }}</span>
          <span v-if="s.mode" class="mode" :class="{ key: s.mode.includes('keynote') }">{{ s.mode }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { speakers } from '../data/bisemweb.js'
const files = import.meta.glob('../assets/bisemweb/speakers/*.jpg', { eager: true, import: 'default' })
const photo = name => files[`../assets/bisemweb/speakers/${name}.jpg`]
const rings = ['#2fd0c6', '#f2a33a', '#d2426f', '#3f6fe0']
const initials = name => name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase()
</script>

<style scoped>
.grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem; height: 100%; align-content: center; }
.sp {
  width: calc(25% - 0.6rem); display: flex; gap: 0.6rem; align-items: flex-start;
  padding: 0.7rem 0.7rem 0.65rem; border-radius: 0.8rem; background: #fff; border: 1px solid #e3e9f4;
  box-shadow: 0 4px 14px rgba(13, 27, 76, 0.07);
}
.ph { flex: none; width: 3.6rem; height: 3.6rem; border-radius: 50%; object-fit: cover; border: 3px solid; }
.ini { display: flex; align-items: center; justify-content: center; background: #eef3fb; color: #0d1b4c; font-size: 1.15rem; font-weight: 800; letter-spacing: 0.04em; }
.txt { min-width: 0; }
.nm { font-size: 0.8rem; font-weight: 800; line-height: 1.15; }
.af { font-size: 0.62rem; color: #5a6788; margin-top: 0.1rem; }
.tk { font-size: 0.64rem; line-height: 1.3; margin-top: 0.35rem; font-weight: 600; color: #0d1b4c; }
.tags { display: flex; flex-wrap: wrap; gap: 0.25rem; margin-top: 0.35rem; }
.day, .mode {
  font-size: 0.52rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; padding: 0.05rem 0.4rem; border-radius: 999px;
}
.day { background: #0d1b4c; color: #fff; }
.mode { background: #e6f8f6; color: #0f8f88; }
.mode.key { background: #fdeccf; color: #9a5b00; }
</style>
