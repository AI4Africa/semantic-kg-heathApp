// Facts shown in the BI&SemWeb 2026 welcome deck (bisemweb-welcome.md).
// Edit here to update the timeline, map labels, speaker cards and programme.
//
// Sources (read 3 December 2026):
//   www.bisemweb.fr: home, /prog, /speaker (2026 edition, list of previous editions);
//   past-edition sites: sites.google.com/view/bisemwebcri19, bisemweb20 … bisemweb25;
//   the 2026 flyer (topics, speakers, venue).
// Edition themes are short English renderings of the original (mostly French) titles.
// Venue coordinates are in assets/bisemweb/map.json (generated, see that file's credit).

export const editions = [
  { n: 1, year: 2019, dates: '2 Dec 2019', city: 'Yaoundé', country: 'Cameroon', host: 'Université de Yaoundé I',
    theme: "BI & Semantic Web seminar at CRI'19", note: 'Round table "Towards Africa 4.0"' },
  { n: 2, year: 2020, dates: '3–4 Dec 2020', city: 'Dakar', country: 'Senegal', host: 'UCAD · Université Virtuelle du Sénégal',
    theme: 'Data intelligibility, BI & Semantic Web', note: 'Online because of COVID-19', format: 'Online' },
  { n: 3, year: 2021, dates: '10–12 Nov 2021', city: 'Bobo-Dioulasso', country: 'Burkina Faso', host: 'Université Nazi Boni',
    theme: 'BI & Semantic Web', note: 'Hackathon: good health & well-being', format: 'Hybrid' },
  { n: 4, year: 2022, dates: '3–8 Oct 2022', city: 'Dangbo', country: 'Benin', host: 'IMSP',
    theme: 'Regional school: BI & Data Science for Africa', format: 'School' },
  { n: 5, year: 2023, dates: '14–17 Nov 2023', city: 'Labé', country: 'Guinea', host: 'Université de Labé',
    theme: 'Data science, BI & Semantic Web for climate-change challenges' },
  { n: 6, year: 2024, dates: '16–18 Oct 2024', city: 'Lomé', country: 'Togo', host: "Université Catholique de l'Afrique de l'Ouest",
    theme: 'Data science & open data: e-government, BIM & urban planning' },
  { n: 7, year: 2025, dates: '17–19 Dec 2025', city: 'Abidjan', country: "Côte d'Ivoire", host: 'ENSEA',
    theme: 'AI & data science: agriculture, entrepreneurship & Industry 4.0' },
  { n: 8, year: 2026, dates: '15–17 Dec 2026', city: 'Yenagoa', country: 'Nigeria', host: 'Bayelsa Medical University',
    theme: 'Healthcare with Applications', format: 'Hybrid', current: true },
]

// Photos: assets/bisemweb/speakers/<photo>.jpg (from the 2026 flyer).
export const speakers = [
  { name: 'Gayo Diallo', aff: 'Univ. Bordeaux, France', photo: 'diallo', day: 3, talk: 'Topic to be announced' },
  { name: 'Catherine Roussey', aff: 'INRAE, France', photo: 'roussey', day: 2, mode: 'online',
    talk: 'Introduction to semantic resources, ontologies and good practices' },
  { name: 'Ghislain Atemezing', aff: 'ERA, France', photo: 'atemezing', day: 2, mode: 'online',
    talk: 'Ontology engineering and reasoning for healthcare' },
  { name: 'Anwar Musah', aff: 'UCL, UK', photo: 'musah', day: 1, talk: 'Theory and hands-on session (topic to be announced)' },
  { name: 'Horace Degnonvi', aff: 'Brussels, Belgium', photo: 'degnonvi', day: 1, mode: 'onsite',
    talk: 'AI-assisted diagnosis for neglected tropical diseases and Buruli ulcer' },
  { name: 'Maruf Adewole', aff: 'Univ. Pennsylvania, USA', photo: 'adewole', day: 3, mode: 'online keynote',
    talk: 'Building Medical AI Solutions for African Healthcare' },
  { name: 'Anthony Ogundipe', aff: 'Africoders, Nigeria', photo: 'ogundipe', day: 2, mode: 'online',
    talk: 'AI tool for a health research question' },
]

// Programme at a glance (www.bisemweb.fr/prog). Sessions run 09:00–17:00 WAT; each day ends
// with questions and wrap-up. Times are left out on purpose: the online programme still changes.
export const programme = [
  { label: 'Day 1', date: 'Tuesday 15 December', sessions: [
    { t: 'Opening and welcome', who: 'Organising committee' },
    { t: 'AI-assisted diagnosis for neglected tropical diseases and Buruli ulcer', who: 'Horace Degnonvi', tag: 'onsite' },
    { t: 'Theory session (topic to be announced)', who: 'Anwar Musah · UCL' },
    { t: 'Hands-on session', who: 'Anwar Musah · UCL', tag: 'hands-on' },
  ] },
  { label: 'Day 2', date: 'Wednesday 16 December', sessions: [
    { t: 'Introduction to semantic resources, ontologies and good practices', who: 'Catherine Roussey · INRAE', tag: 'online' },
    { t: 'Ontology engineering and reasoning for healthcare', who: 'Ghislain Atemezing · ERA', tag: 'online' },
    { t: 'Building health knowledge graphs: practical demonstration', who: 'Ghislain Atemezing · ERA', tag: 'proposed' },
    { t: 'AI tool for a health research question', who: 'Anthony Ogundipe · Africoders', tag: 'online' },
  ] },
  { label: 'Day 3', date: 'Thursday 17 December', sessions: [
    { t: 'Session (topic to be announced)', who: 'Gayo Diallo · Univ. Bordeaux' },
    { t: 'Session to be confirmed', who: 'Organisers' },
    { t: 'Keynote: Building Medical AI Solutions for African Healthcare', who: 'Maruf Adewole · Univ. Pennsylvania', tag: 'online keynote' },
  ] },
]
