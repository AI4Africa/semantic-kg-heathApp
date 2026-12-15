// Facts shown in the BI&SemWeb 2026 welcome deck (bisemweb-welcome.md).
// Edit here to update the timeline, map labels, speaker cards and programme.
//
// Sources (read 3 December 2026, except where noted):
//   www.bisemweb.fr: home, /speaker (2026 edition, list of previous editions);
//   www.bisemweb.fr/prog and /speaker re-read 15 December 2026 ("Tentative programme", last updated 13 December 2026);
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

// Photos: assets/bisemweb/speakers/<photo>.jpg, from the speaker page of www.bisemweb.fr (15 December
// 2026; at most 360 px, metadata removed). A speaker without `photo` is shown with their initials.
export const speakers = [
  { name: 'Gayo Diallo', aff: 'Univ. Bordeaux, France', photo: 'diallo', day: 1,
    talk: 'Digital Health: Challenges, Opportunities and Implementation' },
  { name: 'Catherine Roussey', aff: 'INRAE, France', photo: 'roussey', day: 2, mode: 'online',
    talk: 'Introduction to semantic resources, ontologies and good practices' },
  { name: 'Ghislain Atemezing', aff: 'ERA, France', photo: 'atemezing', day: 2, mode: 'online',
    talk: 'Building medical knowledge graphs: practical demonstration' },
  { name: 'Anwar Musah', aff: 'UCL, UK', photo: 'musah', day: 1, mode: 'hands-on',
    talk: 'Introduction to Spatial Epidemiology' },
  { name: 'Renato Fabbri', aff: 'BioSynCare / Junto Innovation Hub', photo: 'fabbri', day: 1,
    talk: 'SSTIM: Building an Open Knowledge Graph for Sensory Stimulation Research and Applications' },
  { name: 'Maruf Adewole', aff: 'Univ. Pennsylvania, USA', photo: 'adewole', day: 3, mode: 'online keynote',
    talk: 'Building Medical AI Solutions for African Healthcare' },
  { name: 'Anthony Ogundipe', aff: 'Africoders, Nigeria', photo: 'ogundipe', day: 2, mode: 'online',
    talk: 'AI tool for a health research question' },
]

// Programme at a glance, from www.bisemweb.fr/prog ("Tentative programme", last updated
// 13 December 2026; read 15 December 2026). Times are West Africa Time (WAT, UTC+1), as on the page.
// Left out to keep three columns readable: the breaks, lunch (12:30–14:00), the short Q&A slots
// (Day 1 10:30–11:00 discussion and break, Day 3 10:30–11:00 Q&A) and each day's 16:30–17:00
// questions and wrap-up (on Day 3, an online Q&A with Maruf Adewole).
export const programme = [
  { label: 'Day 1', date: 'Tuesday 15 December', sessions: [
    { time: '09:00–09:10', t: 'Opening and welcome', who: 'Local organising committee' },
    { time: '09:30–10:30', t: 'SSTIM: Building an Open Knowledge Graph for Sensory Stimulation Research and Applications', who: 'Renato Fabbri · BioSynCare / Junto Innovation Hub' },
    { time: '11:00–12:30', t: 'Digital Health: Challenges, Opportunities and Implementation', who: 'Gayo Diallo · Univ. Bordeaux' },
    { time: '14:00–16:30', t: 'Introduction to Spatial Epidemiology', who: 'Anwar Musah · UCL', tag: 'hands-on' },
  ] },
  { label: 'Day 2', date: 'Wednesday 16 December', sessions: [
    { time: '09:00–10:30', t: 'Introduction to semantic resources, ontologies and good practices', who: 'Catherine Roussey · INRAE', tag: 'online' },
    { time: '10:30–12:00', t: 'Building medical knowledge graphs: practical demonstration', who: 'Ghislain Atemezing · ERA', tag: 'online' },
    { time: '12:00–12:30', t: 'Questions and discussion on semantic healthcare', who: 'Participant discussion', tag: 'format to be confirmed' },
    { time: '14:00–16:30', t: 'AI tool for a health research question', who: 'Anthony Ogundipe · Africoders', tag: 'online' },
  ] },
  { label: 'Day 3', date: 'Thursday 17 December', sessions: [
    { time: '09:00–10:30', t: 'Building a Knowledge Catalog with Neo4j', who: 'Steve Jasen Zapfack · Artefact, Côte d’Ivoire' },
    { time: '11:00–12:30', t: 'Ebola mapping response in the Democratic Republic of the Congo: Q&A', who: 'Sam Colchester', tag: 'online' },
    { time: '14:00–16:30', t: 'Keynote: Building Medical AI Solutions for African Healthcare', who: 'Maruf Adewole · Univ. Pennsylvania', tag: 'online keynote' },
  ] },
]
