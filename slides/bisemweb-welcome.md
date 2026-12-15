---
theme: seriph
title: Welcome to BI&SemWeb 2026
info: |
  ## BI&SemWeb 2026: welcome deck
  8th edition · 15–17 December 2026 · Bayelsa Medical University, Yenagoa, Nigeria (hybrid).

  Sources: www.bisemweb.fr (home, programme and speaker pages, read 3 December 2026; programme re-read 15 December 2026),
  the websites of the 2019–2025 editions, and the 2026 flyer. Facts shown on the slides live in data/bisemweb.js.
author: BI&SemWeb 2026 organisers
keywords: BI&SemWeb, business intelligence, AI, Semantic Web, healthcare, Africa
transition: fade
mdc: true
# Hash URLs (/#/5) so deep links work on static hosting such as GitHub Pages.
routerMode: hash
colorSchema: light
# System fonts only: the deck must also work offline at the venue.
fonts:
  sans: Inter
  provider: none
# Slidev's image preload hints use the raw ./assets paths, which 404 in the build (the images
# themselves are bundled and load fine), so they are turned off.
preloadImages: false
defaults:
  layout: full
layout: full
hideLogo: true
---

<BswFrame tone="dark" :foot="false">
<div class="cover">
  <div class="row"><span class="bsw-chip ed">8th edition</span><span class="pan">Pan-African event</span></div>
  <div class="hello">Welcome · Bienvenue</div>
  <div class="brand">BI&amp;SemWeb 2026</div>
  <div class="strap">Business Intelligence <i>•</i> AI <i>•</i> Semantic Web</div>
  <div class="k">2026 theme</div>
  <div class="theme">Healthcare <em>with Applications</em></div>
  <div class="facts">
    <div class="fact"><ph-calendar-blank class="ic" /><div><b>15–17 December 2026</b><span>3 days of talks &amp; hands-on sessions</span></div></div>
    <div class="fact"><ph-map-pin class="ic" /><div><b>Bayelsa Medical University</b><span>Yenagoa, Nigeria · hybrid event</span></div></div>
  </div>
  <div class="logos">
    <div><small>Organised by</small><img src="./assets/ai4africa-logo.png" alt="AI4Africa" class="tile dark" /></div>
    <div><small>Host &amp; academic partners</small><span class="pair"><img src="./assets/bisemweb/bmu-logo.png" alt="Bayelsa Medical University" class="tile" /><img src="./assets/bisemweb/ubordeaux-logo.png" alt="Université de Bordeaux" class="tile wide" /></span></div>
  </div>
</div>
</BswFrame>

<style>
.cover { height: 100%; display: flex; flex-direction: column; justify-content: center; max-width: 36rem; }
.cover .row { display: flex; align-items: center; gap: 0.8rem; }
.cover .ed { background: #2fd0c6; color: #0d1b4c; }
.cover .pan { font-size: 0.68rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: #2fd0c6; }
.cover .hello { margin-top: 1rem; font-size: 1.15rem; font-weight: 700; color: #f2a33a; }
.cover .brand { font-size: 3.5rem; line-height: 1.02; font-weight: 900; letter-spacing: -0.03em; }
.cover .strap { margin-top: 0.35rem; font-size: 0.82rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #c9d5f5; }
.cover .strap i { font-style: normal; color: #2fd0c6; padding: 0 0.3rem; }
.cover .k { margin-top: 1.1rem; font-size: 0.62rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: #a9b8e3; }
.cover .theme { font-size: 1.9rem; font-weight: 800; letter-spacing: -0.015em; line-height: 1.15; }
.cover .theme em { font-style: normal; color: #2fd0c6; }
.cover .facts { display: flex; gap: 0.7rem; margin-top: 1.1rem; }
.cover .fact { display: flex; gap: 0.6rem; align-items: center; padding: 0.55rem 0.85rem; border-radius: 0.6rem; background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.16); }
.cover .fact .ic { font-size: 1.3rem; color: #2fd0c6; flex: none; }
.cover .fact b { display: block; font-size: 0.85rem; }
.cover .fact span { display: block; font-size: 0.62rem; color: #b8c6ee; }
.cover .logos { display: flex; gap: 1.6rem; margin-top: 1.4rem; }
.cover .logos small { display: block; font-size: 0.55rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #a9b8e3; margin-bottom: 0.3rem; }
.cover .pair { display: flex; gap: 0.5rem; }
.cover .tile { height: 2.6rem; padding: 0.25rem 0.4rem; border-radius: 0.45rem; background: #fff; object-fit: contain; }
.cover .tile.dark { background: #0b1742; padding: 0; border: 1px solid rgba(255, 255, 255, 0.2); }
.cover .tile.wide { padding: 0.45rem 0.6rem; }
</style>

<!--
Welcome slide, on screen while people arrive (onsite and online).
BI&SemWeb is a pan-African event on business intelligence, AI and the Semantic Web; this is its eighth edition and its first in Nigeria.
Theme of the year: healthcare with applications.
-->

---
clicks: 7
---

<BswFrame tone="dark" kicker="Our journey · 8 editions · 8 countries · 2019 → 2026" title="From Yaoundé to <em>Yenagoa</em>">
<BswMap />
</BswFrame>

<!--
Click through the editions: each click adds the next venue and draws the route.
2019 Yaoundé (Cameroon), 2020 Dakar (Senegal, online because of COVID-19), 2021 Bobo-Dioulasso (Burkina Faso), 2022 Dangbo (Benin), 2023 Labé (Guinea), 2024 Lomé (Togo), 2025 Abidjan (Côte d'Ivoire), and today Yenagoa (Nigeria).
Eight editions, eight different host countries. The inset shows where the region sits in Africa.
-->

---

<BswFrame kicker="Seven editions so far · the eighth starts today" title="A new place, <em>a new theme</em>, every year">
<BswTimeline />
</BswFrame>

<!--
The series started as a one-day seminar at CRI'19 in Yaoundé, with a round table "Towards Africa 4.0".
2020 went online. 2021 added a hackathon on good health and well-being. 2022 became a regional school, BI & Data Science for Africa.
Then the applications changed every year: climate change (2023), open data, e-government and urban planning (2024), agriculture, entrepreneurship and Industry 4.0 (2025).
2026: healthcare.
Themes are short English renderings of each edition's (mostly French) title.
-->

---

<BswFrame tone="dark" kicker="2026 theme" title="Healthcare <em>with Applications</em>">
<div class="th">
  <p class="lead">BI&amp;SemWeb 2026 brings together students, researchers, practitioners and industry around responsible data, artificial intelligence, business intelligence and Semantic Web applications in African contexts.</p>
  <div class="tracks">
    <div class="bsw-card tr"><span class="ic" style="background:#2fd0c6"><ph-heartbeat /></span><b>Health data &amp; knowledge graphs</b></div>
    <div class="bsw-card tr"><span class="ic" style="background:#f2a33a"><ph-leaf /></span><b>Environment, climate &amp; biodiversity</b></div>
    <div class="bsw-card tr"><span class="ic" style="background:#d2426f"><ph-shield-check /></span><b>Mining data &amp; responsible AI</b></div>
  </div>
  <div class="who"><ph-users-three class="wi" /><span><b>Who is here?</b> Researchers, students, healthcare professionals, data scientists, policy makers and industry practitioners, onsite in Yenagoa and online.</span></div>
</div>
</BswFrame>

<style>
.th { height: 100%; display: flex; flex-direction: column; justify-content: center; gap: 1.3rem; }
.th .lead { max-width: 36rem; font-size: 1.05rem; line-height: 1.5; color: #dbe4ff; margin: 0; }
.th .tracks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.9rem; }
.th .tr { display: flex; align-items: center; gap: 0.75rem; padding: 1rem 1rem; font-size: 0.95rem; line-height: 1.25; }
.th .ic { flex: none; width: 2.6rem; height: 2.6rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.35rem; color: #0d1b4c; }
.th .who { display: flex; gap: 0.7rem; align-items: center; font-size: 0.8rem; color: #c9d5f5; padding: 0.7rem 0.9rem; border-left: 4px solid #d2426f; background: rgba(255, 255, 255, 0.05); border-radius: 0.4rem; }
.th .who b { color: #fff; }
.th .wi { flex: none; font-size: 1.5rem; color: #2fd0c6; }
</style>

<!--
The sentence is the event description from www.bisemweb.fr. The three main themes are the website's.
Audience as on the flyer.
-->

---

<BswFrame kicker="Key topics" title="What we will explore over <em>three days</em>">
<div class="tp">
  <div class="bsw-card t" style="--c:#2fd0c6"><ph-graph class="ic" /><b>Knowledge graphs &amp; ontologies for health data</b><span>Interoperable, FAIR medical data with Semantic Web standards.</span></div>
  <div class="bsw-card t" style="--c:#d2426f"><ph-brain class="ic" /><b>AI &amp; LLMs for clinical decision support</b><span>Trustworthy AI for diagnosis, triage and patient care.</span></div>
  <div class="bsw-card t" style="--c:#f2a33a"><ph-chart-bar class="ic" /><b>BI dashboards for public health in Africa</b><span>From health data to decisions for policy makers.</span></div>
  <div class="bsw-card t" style="--c:#3f6fe0"><ph-chalkboard-teacher class="ic" /><b>Hands-on tutorials &amp; student sessions</b><span>Practical labs, project showcases and mentoring.</span></div>
</div>
</BswFrame>

<style>
.tp { height: 100%; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.9rem; align-content: center; }
.tp .t { display: flex; flex-direction: column; gap: 0.55rem; padding: 1.2rem 1rem 1.3rem; border-top: 5px solid var(--c); min-height: 15rem; }
.tp .ic { font-size: 2rem; color: var(--c); }
.tp b { font-size: 1rem; line-height: 1.25; }
.tp span { font-size: 0.78rem; line-height: 1.45; color: #5a6788; }
</style>

<!--
The four key topics, as on the flyer.
-->

---

<BswFrame kicker="Featured speakers" title="Confirmed contributors in health, data science, <em>AI and Semantic Web</em>">
<BswSpeakers />
</BswFrame>

<!--
Seven featured speakers, from the 2026 flyer. Talks, days and modes (onsite, online) from the online programme, updated 13 December 2026 and read on 15 December 2026. Horace Degnonvi's talk is from the programme of 3 December: he is no longer listed on the programme or speaker pages.
-->

---

<BswFrame kicker="Programme at a glance" title="Three days of <em>talks and hands-on</em> sessions">
<div class="pg">
  <div class="cols"><BswProgramme /></div>
  <div class="note"><ph-clock /> West Africa Time (UTC+1) · lunch 12:30–14:00 · questions and wrap-up 16:30–17:00 · tentative, updated 13 Dec 2026: <b>www.bisemweb.fr/prog</b></div>
</div>
</BswFrame>

<style>
.pg { height: 100%; display: flex; flex-direction: column; gap: 0.6rem; }
.pg .cols { flex: 1; min-height: 0; }
.pg .note { display: flex; align-items: center; gap: 0.4rem; font-size: 0.66rem; color: #5a6788; }
</style>

<!--
From www.bisemweb.fr/prog, "Tentative programme", last updated 13 December 2026 (read 15 December 2026). Breaks, lunch, the short Q&A slots and the daily 16:30–17:00 questions and wrap-up are left out; on Day 3 the wrap-up is an online Q&A with Maruf Adewole. The online programme stays the reference.
-->

---
hideLogo: true
---

<BswFrame kicker="Thank you to our host and partners" title="Hosted by <em>Bayelsa Medical University</em>">
<div class="hp">
  <div class="bsw-card host">
    <img src="./assets/bisemweb/bmu-logo.png" alt="Bayelsa Medical University" class="bmu" />
    <div>
      <div class="nm">Bayelsa Medical University</div>
      <div class="bsw-muted">Yenagoa, Bayelsa State, Nigeria · host institution and local sponsor</div>
      <div class="loc"><ph-handshake class="hi" /><span>Local coordination: <b>Prof. Dimie Ogoina</b>, Vice-Chancellor</span></div>
    </div>
  </div>
  <div class="side">
    <div class="bsw-card blk">
      <small>Organised by</small>
      <div class="lg"><img src="./assets/ai4africa-logo.png" alt="AI4Africa" class="ai4a" /><span>AI4Africa Association</span></div>
    </div>
    <div class="bsw-card blk">
      <small>Academic partner</small>
      <div class="lg"><img src="./assets/bisemweb/ubordeaux-logo.png" alt="Université de Bordeaux" class="ub" /></div>
    </div>
    <div class="bsw-card blk">
      <small>Organisers</small>
      <div class="org">Ghislain Atemezing <span>ERA, France</span></div>
      <div class="org">Gayo Diallo <span>Univ. Bordeaux, France</span></div>
      <div class="org">Dimie Ogoina <span>Bayelsa Medical University, local contact</span></div>
    </div>
  </div>
</div>
</BswFrame>

<style>
.hp { height: 100%; display: grid; grid-template-columns: 1.15fr 1fr; gap: 1rem; align-items: stretch; }
.hp .host { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 1rem; padding: 1.2rem; }
.hp .bmu { height: 11rem; }
.hp .nm { font-size: 1.25rem; font-weight: 800; }
.hp .bsw-muted { font-size: 0.75rem; margin-top: 0.2rem; }
.hp .loc { display: inline-flex; align-items: center; gap: 0.45rem; margin-top: 0.8rem; font-size: 0.82rem; padding: 0.45rem 0.8rem; border-radius: 999px; background: #e6f8f6; }
.hp .hi { color: #0f8f88; font-size: 1.1rem; }
.hp .side { display: flex; flex-direction: column; gap: 0.7rem; }
.hp .blk { padding: 0.7rem 0.9rem; }
.hp small { display: block; font-size: 0.55rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #d2426f; margin-bottom: 0.4rem; }
.hp .lg { display: flex; align-items: center; gap: 0.7rem; font-weight: 800; font-size: 0.85rem; }
.hp .ai4a { height: 2.8rem; border-radius: 0.35rem; }
.hp .ub { height: 2.4rem; }
.hp .org { font-size: 0.8rem; font-weight: 800; line-height: 1.5; }
.hp .org span { font-weight: 500; color: #5a6788; font-size: 0.7rem; margin-left: 0.3rem; }
</style>

<!--
Thank the host institution and the local coordinator first, then the organising association and the academic partner.
-->

---

<BswFrame tone="teal" kicker="Can't travel to Nigeria? No problem." title="Join online: it's free">
<div class="jn">
  <div class="left">
    <p>Follow every talk and session live from anywhere in Africa and beyond. Programme, registration and connection details are on the website.</p>
    <div class="url"><ph-globe-simple /> www.bisemweb.fr</div>
    <div class="links">
      <div><ph-hash /> <b>#BISEMWEB2026</b> · @bisemweb</div>
      <div><ph-youtube-logo /> Lecture series on YouTube: @idbisemweblecturesseries7037</div>
      <div><ph-envelope-simple /> contact@bisemweb.fr</div>
      <div><ph-book-open /> Slides, quiz &amp; hands-on for the ontology and health-KG sessions: ai4africa.github.io/semantic-kg-heathApp</div>
    </div>
  </div>
  <div class="qr"><img src="./assets/bisemweb/qr-bisemweb.svg" alt="QR code for www.bisemweb.fr" /><span>Scan to join</span></div>
</div>
</BswFrame>

<style>
.jn { height: 100%; display: grid; grid-template-columns: 1fr auto; gap: 2rem; align-items: center; }
.jn p { font-size: 1.05rem; line-height: 1.5; margin: 0; max-width: 34rem; }
.jn .url { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1.1rem; padding: 0.55rem 1.1rem; border-radius: 999px; background: #0d1b4c; color: #fff; font-size: 1.15rem; font-weight: 800; }
.jn .links { margin-top: 1.1rem; display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.78rem; }
.jn .links div { display: flex; align-items: center; gap: 0.45rem; }
.jn .qr { display: flex; flex-direction: column; align-items: center; gap: 0.4rem; padding: 0.9rem 0.9rem 0.6rem; background: #fff; border-radius: 1rem; box-shadow: 0 8px 24px rgba(13, 27, 76, 0.18); }
.jn .qr img { width: 12rem; height: 12rem; }
.jn .qr span { font-size: 0.62rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; }
</style>

<!--
The QR code encodes https://www.bisemweb.fr, the same address as the flyer's QR code.
-->

---

<BswFrame tone="dark" :foot="false">
<div class="end">
  <div class="hello">Welcome to Yenagoa · and welcome online</div>
  <div class="big">Let's begin!</div>
  <div class="stats">
    <div><b>8th</b><span>edition</span></div>
    <div><b>8</b><span>host countries since 2019</span></div>
    <div><b>3</b><span>days of talks &amp; hands-on</span></div>
    <div><b>7</b><span>featured speakers</span></div>
  </div>
  <div class="hash">#BISEMWEB2026 · www.bisemweb.fr</div>
</div>
</BswFrame>

<style>
.end { height: 100%; display: flex; flex-direction: column; justify-content: center; }
.end .hello { font-size: 1.1rem; font-weight: 700; color: #2fd0c6; }
.end .big { font-size: 4.2rem; font-weight: 900; letter-spacing: -0.03em; line-height: 1.05; }
.end .stats { display: flex; gap: 0.9rem; margin-top: 1.6rem; }
.end .stats div { min-width: 8.5rem; padding: 0.75rem 1rem; border-radius: 0.7rem; background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.16); }
.end .stats b { display: block; font-size: 1.9rem; font-weight: 900; color: #f2a33a; line-height: 1.1; }
.end .stats span { font-size: 0.7rem; color: #c9d5f5; }
.end .hash { margin-top: 1.6rem; font-size: 0.85rem; font-weight: 800; letter-spacing: 0.08em; color: #a9b8e3; }
</style>

<!--
Hand over to the opening session.
-->
