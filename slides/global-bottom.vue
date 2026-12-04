<!-- AI4Africa logo in the footer of every slide (applies to every deck in this folder).
     A slide can opt out with `hideLogo: true` in its frontmatter (e.g. a slide that already shows the logo). -->
<template>
  <a
    v-if="!$nav.currentSlideRoute?.meta?.slide?.frontmatter?.hideLogo"
    class="ai4a-logo"
    href="https://github.com/AI4Africa"
    target="_blank"
    rel="noopener"
    title="AI4Africa"
  >
    <img src="./assets/ai4africa-logo.png" alt="AI4Africa" />
  </a>
</template>

<style scoped>
.ai4a-logo {
  position: absolute;
  right: 0.9rem;
  bottom: 0.6rem;
  z-index: 10;
  line-height: 0;
}
.ai4a-logo img {
  height: 2.3rem;
  border-radius: 0.3rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
}
</style>
