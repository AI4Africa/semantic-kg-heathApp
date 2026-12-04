<!-- Full-bleed frame for the BI&SemWeb 2026 welcome deck: event colours, optional kicker and title, footer.
     Its unscoped styles (.bsw-*) are the deck's shared classes; they load only where this component is used. -->
<template>
  <div class="bsw" :class="[`bsw-${tone}`]">
    <BswConstellation v-if="tone === 'dark'" class="bsw-deco" />
    <header v-if="title || kicker" class="bsw-head">
      <div v-if="kicker" class="bsw-kicker">{{ kicker }}</div>
      <div v-if="title" class="bsw-title" v-html="title" />
    </header>
    <div class="bsw-body"><slot /></div>
    <div v-if="foot" class="bsw-foot">BI&amp;SemWeb 2026 · Yenagoa · #BISEMWEB2026</div>
  </div>
</template>

<script setup>
defineProps({
  tone: { type: String, default: 'light' }, // light | dark | teal
  kicker: String,
  title: String,
  foot: { type: Boolean, default: true },
})
</script>

<style>
.bsw {
  --bsw-navy: #0d1b4c;
  --bsw-teal: #2fd0c6;
  --bsw-teal-dk: #0f8f88;
  --bsw-pink: #d2426f;
  --bsw-orange: #f2a33a;
  --bsw-blue: #3f6fe0;
  --bsw-ink: #0d1b4c;
  --bsw-muted: #5a6788;
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 1.9rem 3rem 2.4rem;
  overflow: hidden;
  background: #f3f6fb;
  color: var(--bsw-ink);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-style: normal;
}
.bsw-dark {
  background: radial-gradient(120% 130% at 88% 0%, #22409a 0%, #0f2160 42%, #0b1742 100%);
  color: #fff;
}
.bsw-teal {
  background: linear-gradient(100deg, #2ec4d6 0%, #3fd7c1 55%, #62e3b0 100%);
  color: var(--bsw-navy);
}
.bsw-deco { position: absolute; right: -1.5rem; top: -1.2rem; width: 27rem; pointer-events: none; }
.bsw-head { position: relative; z-index: 1; }
.bsw .bsw-kicker {
  font-size: 0.7rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: var(--bsw-pink);
}
.bsw-dark .bsw-kicker { color: var(--bsw-teal); }
.bsw-teal .bsw-kicker { color: var(--bsw-navy); opacity: 0.75; }
.bsw .bsw-title {
  margin-top: 0.25rem; font-size: 1.95rem; line-height: 1.12; font-weight: 800; letter-spacing: -0.015em; color: inherit;
}
.bsw .bsw-title em { font-style: normal; color: var(--bsw-teal-dk); }
.bsw-dark .bsw-title em { color: var(--bsw-teal); }
.bsw-body { position: relative; z-index: 1; flex: 1; min-height: 0; margin-top: 1rem; }
.bsw-foot {
  position: absolute; left: 3rem; bottom: 0.95rem; z-index: 1;
  font-size: 0.6rem; font-weight: 700; letter-spacing: 0.1em; opacity: 0.55;
}

/* shared bits used in the deck's markdown */
.bsw .bsw-chip {
  display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.2rem 0.65rem; border-radius: 999px;
  font-size: 0.68rem; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase;
}
.bsw .bsw-card {
  background: #fff; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(13, 27, 76, 0.06), 0 4px 14px rgba(13, 27, 76, 0.06);
  border: 1px solid #e3e9f4;
}
.bsw-dark .bsw-card { background: rgba(255, 255, 255, 0.07); border-color: rgba(255, 255, 255, 0.14); box-shadow: none; }
.bsw .bsw-muted { color: var(--bsw-muted); }
.bsw-dark .bsw-muted { color: #a9b8e3; }
</style>
