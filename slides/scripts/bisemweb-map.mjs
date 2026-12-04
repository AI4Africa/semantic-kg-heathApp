// Regenerates assets/bisemweb/map.json, the map of BI&SemWeb venues used by components/BswMap.vue.
//
// The map data comes from Natural Earth (public domain) through the world-atlas package; the
// projection is Mercator, fitted to West and Central Africa, plus a small Africa locator inset.
// To add an edition, add its venue to VENUES below (and its facts to data/bisemweb.js), then run,
// from the slides/ folder:
//
//   npm i --no-save world-atlas@2 topojson-client@3 d3-geo@3
//   node scripts/bisemweb-map.mjs            (optional argument: another output path)
//
// If a new venue falls outside EXTENT, widen it. Label positions are set in BswMap.vue.

import fs from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { feature } from 'topojson-client'
import { geoBounds, geoMercator, geoNaturalEarth1, geoPath } from 'd3-geo'

const require = createRequire(import.meta.url)
const OUT = process.argv[2] ? pathToFileURL(resolve(process.argv[2])) : new URL('../assets/bisemweb/map.json', import.meta.url)

// Venue cities (lon, lat) and host-country ISO 3166-1 numeric codes, in edition order.
const VENUES = [
  { year: 2019, n: 1, city: 'Yaoundé', country: 'Cameroon', iso: '120', lon: 11.5021, lat: 3.8480 },
  { year: 2020, n: 2, city: 'Dakar', country: 'Senegal', iso: '686', lon: -17.4677, lat: 14.7167 },
  { year: 2021, n: 3, city: 'Bobo-Dioulasso', country: 'Burkina Faso', iso: '854', lon: -4.2979, lat: 11.1771 },
  { year: 2022, n: 4, city: 'Dangbo', country: 'Benin', iso: '204', lon: 2.5500, lat: 6.5833 },
  { year: 2023, n: 5, city: 'Labé', country: 'Guinea', iso: '324', lon: -12.2833, lat: 11.3182 },
  { year: 2024, n: 6, city: 'Lomé', country: 'Togo', iso: '768', lon: 1.2123, lat: 6.1375 },
  { year: 2025, n: 7, city: 'Abidjan', country: "Côte d'Ivoire", iso: '384', lon: -4.0083, lat: 5.3600 },
  { year: 2026, n: 8, city: 'Yenagoa', country: 'Nigeria', iso: '566', lon: 6.2676, lat: 4.9267 },
]
const EXTENT = [[-19.5, 0.5], [17, 19]] // [[west, south], [east, north]]
const W = 900, H = 440 // main map, SVG units
const IW = 170, IH = 180 // inset

const load = name => JSON.parse(fs.readFileSync(require.resolve(`world-atlas/${name}`)))
const world50 = load('countries-50m.json')
const world110 = load('countries-110m.json')
const land110 = load('land-110m.json')
const countries = feature(world50, world50.objects.countries).features
const countries110 = feature(world110, world110.objects.countries).features
const hosts = new Set(VENUES.map(v => v.iso))

// Corner points (not a polygon) so that fitting does not depend on ring winding.
const [[x0, y0], [x1, y1]] = EXTENT
const corners = { type: 'MultiPoint', coordinates: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] }
const ring = { type: 'LineString', coordinates: [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]] }

const proj = geoMercator().fitExtent([[0, 0], [W, H]], corners)
const path = geoPath(proj).digits(1)
const near = f => {
  const [[a, b], [c, d]] = geoBounds(f)
  return c > x0 - 8 && a < x1 + 8 && d > y0 - 8 && b < y1 + 8
}
const shapes = countries.filter(near).map(f => ({ id: f.id, name: f.properties.name, host: hosts.has(f.id), d: path(f) }))
const venues = VENUES.map(v => {
  const [x, y] = proj([v.lon, v.lat])
  return { ...v, x: +x.toFixed(1), y: +y.toFixed(1) }
})

const africa = { type: 'MultiPoint', coordinates: [[-18, -35], [52, -35], [52, 37.5], [-18, 37.5], [17, 37.5], [17, -35]] }
const ipath = geoPath(geoNaturalEarth1().fitExtent([[2, 2], [IW - 2, IH - 2]], africa)).digits(1)
const inset = {
  W: IW,
  H: IH,
  land: ipath(feature(land110, land110.objects.land)),
  hosts: countries110.filter(f => hosts.has(f.id)).map(f => ({ id: f.id, d: ipath(f) })),
  rect: ipath(ring),
}

fs.writeFileSync(OUT, JSON.stringify({ W, H, credit: 'Natural Earth (public domain) via world-atlas', shapes, venues, inset }))
console.log(`wrote ${OUT.pathname}: ${shapes.length} countries, ${venues.length} venues`)
