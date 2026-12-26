import { entryHalls } from "./metro-stations.js";
import { hallPlan } from "./metro-hall.js";
import { railHeight, trackPoint, tracks } from "./metro-line.js";

// The platform halls of the metro besides Rautatientori, all of one kit
// (metro-hall-meshes.js). Local metres: u along the platform towards the east of the
// line, w to the right of that, both from the middle between the two tracks.
//
// Known (OpenStreetMap): where the platform lies, its length and edges, and where stairs,
// escalators and lifts leave it. Published: how deep Hakaniemi lies, 21 m under the sea.
// From photographs and descriptions (tasks/underground.md): Hakaniemi is one hall
// without pillars, and its walls are blue. Our estimate: the shades of `paint`, every
// height above the platform, the vault, the other materials, the lamps and the benches.
// Doors that lead on stand shut.
//
// At Helsingin yliopisto and Sörnäinen the two tracks lie 43 to 50 m apart, each with a
// platform on its inner side: two halls, with a corridor from the one to the other (crossings.js). Both are mapped
// as one line along the middle of the platform, so its depth is our estimate too. The
// platform of Sörnäinen lies 3 m under the sea (published), that of Helsingin yliopisto
// where metro.bin has it. In words and photographs: yellow walls at Sörnäinen, blue rock
// at Helsingin yliopisto.
//
// Herttoniemi and Itäkeskus lie right under the street, one floor down on the map. Known
// there: the platforms, their tracks, the outlines of the stairs and escalators that rise
// from them, the lifts and a glass door. Our estimate: the ceiling (flat, 3.65 m over the
// platform, at Itäkeskus 3.1 m, for the street lies 3.2 m over it), the houses round the stairs, all materials and lamps. Whether there are
// pillars is not mapped. Those of Itäkeskus are ours, one row on each platform as in pictures. At Itäkeskus the southern platform is a
// metre and a half deeper for 13 m, which is left out, and the siding has no way on. Herttoniemi's edges follow our rails, from
// which the mapped ones lie up to 1.7 m off.
const low = { low: true, edge: 1.65, beyond: 2.95, vault: { spring: 3.65, rise: 0 }, paint: { wall: [0.74, 0.72, 0.67], stone: [0.66, 0.65, 0.62] }, benches: [], deep: 0.25, rows: [0.2, 0.8] };
const tube = { edge: 1.65, wide: 6.2, beyond: 2.95, vault: { spring: 3.2, rise: 2.4 }, folk: [10, 14] };
const university = { ...tube, name: "Helsingin yliopisto", swedish: "Helsingfors universitet", paint: { rock: [0.36, 0.47, 0.60] } };
const sornainen = { ...tube, name: "Sörnäinen", swedish: "Sörnäs", paint: { wall: [0.74, 0.56, 0.14] } };
export const stationHalls = {
  // Footway 465145488 leaves both platforms at their western end, H0021 and H0020.
  "Helsingin yliopisto east": { ...university, lane: 0, file: "yliopisto-east", ends: { west: -87.4, east: 87.4 }, openings: [{ at: "inner", u: -84.6, half: 1.6, height: 2.4, way: true }], seats: [-52, -20, 20, 52] },
  "Helsingin yliopisto west": { ...university, lane: 1, file: "yliopisto-west", ends: { west: -86.3, east: 86.3 }, openings: [{ at: "inner", u: -83.5, half: 1.6, height: 2.4, way: true }], seats: [-52, -20, 20, 52] },
  // The foot of escalator 35744430 and of both lifts lies between the eastern ends of
  // H0025 and H0024. How one gets there from the platforms is not mapped.
  "Sörnäinen east": { ...sornainen, lane: 0, file: "sornainen-east", ends: { west: -60, east: 60 }, openings: [{ at: "inner", u: 57, half: 1.6, height: 2.4, way: true }], seats: [-38, -8, 24] },
  "Sörnäinen west": { ...sornainen, lane: 1, file: "sornainen-west", ends: { west: -59.8, east: 59.8 }, openings: [{ at: "inner", u: 56.8, half: 1.6, height: 2.4, way: true }], seats: [-38, -8, 24] },
  // Ways 18377424 and 560325308 are the edges. Escalators 18377770 and 1580250912 with
  // the stairs 1580250905 rise from the middle, 18377407 from the southern end, and two
  // lifts (nodes 3044136850 and 14384364966) stand behind the northern one.
  Hakaniemi: {
    file: "hakaniemi", swedish: "Hagnäs", level: -21, ends: { west: -74.2, east: 74.2 }, edge: 1.65, beyond: 2.95, vault: { spring: 3.2, rise: 2.7 },
    grid: { height: 4.35, lines: [-3.55, 0.05, 3.65], pitch: 5 }, benches: [-52, -30, 48, 62].map((u) => ({ u, w: 0, long: 2.4, deep: 0.55 })),
    house: { west: 14, east: 34.2, north: -1.75, south: 1.85 },
    // The way up from there, see hakaniemi-way.js. Its corridor (way 182700326) crosses the
    // track to the west, `low` metres over the platform.
    wayUp: true, bridge: { west: 23.2, east: 27.8, north: -9.05, low: 4 },
    openings: [{ at: "house west", w: 0.05, half: 1.5, height: 2.6, way: true }, { at: "house east", w: 0.05, half: 1.3, height: 2.6, way: true }, { at: "west", w: -0.17, half: 1.6, height: 2.6 }, { at: "east", w: 0.28, half: 0.5, height: 2.15, lift: true }, { at: "east", w: -1.62, half: 0.5, height: 2.15, lift: true }],
    folk: [14, 20], paint: { wall: [0.17, 0.33, 0.52] },
  },
  // Ways 28931419 and 300319780 are the two edges, 130 m long. The feet of the escalators at
  // both ends are explained in kamppi-way.js. Our edges follow the rails and lie up to 1.6 m
  // outside the mapped ones (`off`). The cave is estimated from pictures, see tasks/kamppi.md.
  Kamppi: {
    file: "kamppi", swedish: "Kampen", level: -15, off: 1.65, ends: { west: -64.8, east: 65.1 }, edge: 1.65, beyond: 2.95, vault: { spring: 3.2, rise: 3 },
    cave: { low: 2.95, reach: 3, panels: { height: 3.75, wide: 4.4, pitch: 8.4 }, spots: [-7, 0, 7] }, paint: { rock: [0.62, 0.60, 0.565], ribbed: [0.27, 0.215, 0.155], ceiling: [0.50, 0.49, 0.47] },
    houses: [{ west: -64.8, east: -49.4, north: -4.2, south: 4.2 }, { west: 31.6, east: 49, north: -4.2, south: 4.2 }],
    wayUp: "kamppi",
    openings: [{ at: "house east", w: 0, half: 4.1, height: 2.9, way: true }, { at: "house west", of: 1, w: 0, half: 4.1, height: 2.9, way: true }],
    benches: [...[-28, -10, 8].map((u) => [u, 0]), ...[-58, 40].flatMap((u) => [[u, -4.55], [u, 4.55]])].map(([u, w]) => ({ u, w, long: 2.4, deep: 0.55 })), folk: [20, 32],
  },
  // Ways 132880861 and 559501548 are the outlines of the platform, which leave a house free
  // round the foot of the escalators, see ruoholahti-way.js. They lie 17.9 m from edge to edge,
  // but the tracks 31.2 m from each other. Ours follow the rails, 5 m outside the mapped ones.
  // The cave is estimated from pictures, see tasks/ruoholahti.md.
  Ruoholahti: {
    file: "ruoholahti", swedish: "Gräsviken", level: -21.9, within: 5.4, ends: { west: -67.6, east: 67.4 }, edge: 1.65, beyond: 2.95, vault: { spring: 3.2, rise: 3.4 },
    cave: { low: 2.95, reach: 3, panels: { height: 3.75, wide: 2.6, pitch: 8.4 }, spots: [-8, 0, 8] }, paint: { rock: [0.30, 0.34, 0.42], ribbed: [0.62, 0.66, 0.62], ceiling: [0.58, 0.60, 0.58], floor: [0.74, 0.73, 0.70] },
    houses: [{ west: -67.6, east: -6.4, north: -5.4, south: 4.7 }], wayUp: "ruoholahti",
    openings: [{ at: "house east", w: -0.5, half: 4.1, height: 2.9, way: true }],
    benches: [8, 24, 40, 56].map((u) => ({ u, w: 0, long: 2.4, deep: 0.55 })), folk: [16, 24],
  },
  // Ways 489587019 and 559529290, 121 m long. The rails bend, so our edges lie up to 1.9 m
  // outside the mapped ones. The eastern escalators begin behind the wall at the end, see
  // lauttasaari-way.js. The western ones stand shut.
  Lauttasaari: {
    file: "lauttasaari", swedish: "Drumsö", level: -25, within: 1.9, ends: { west: -60.7, east: 60.7 }, edge: 1.65, beyond: 2.95, vault: { spring: 3.2, rise: 3 },
    lined: { of: "vault", pitch: 4.2, low: 4.3, each: 2.7, glow: 1.3 }, paint: { rock: [0.05, 0.05, 0.06], wall: [0.08, 0.08, 0.085], vault: [0.46, 0.47, 0.50], floor: [0.52, 0.51, 0.48] },
    wayUp: "lauttasaari", openings: [{ at: "east", w: 2.2, half: 4.1, height: 2.9, way: true }, { at: "west", w: -3, half: 3, height: 2.9 }],
    benches: [-48, -32, -16, 0, 16, 32].map((u) => ({ u, w: 0, long: 2.4, deep: 0.55 })), folk: [14, 20],
  },
  // Ways 489577759 and 559493965. The house on the platform is ours, see koivusaari-way.js.
  Koivusaari: {
    file: "koivusaari", swedish: "Björkholmen", level: -32.5, within: 1.7, ends: { west: -46.5, east: 46.5 }, edge: 1.65, beyond: 2.95, vault: { spring: 3.2, rise: 3 },
    lined: { of: "ribbed", pitch: 5.6, low: 4.6, each: 4, glow: 2.4 }, paint: { rock: [0.05, 0.05, 0.06], wall: [0.08, 0.08, 0.085], ribbed: [0.05, 0.24, 0.78], floor: [0.70, 0.70, 0.68] },
    houses: [{ west: 28.5, east: 46.5, north: -4.2, south: 4.2 }], wayUp: "koivusaari",
    openings: [{ at: "house west", w: 0, half: 4.1, height: 2.9, way: true }],
    benches: [-34, -18, -2, 14].map((u) => ({ u, w: 0, long: 2.4, deep: 0.55 })), folk: [12, 18],
  },
  // Ways 35744447 and 560115506. The stairs and escalators 1254942155 to 1254942159 lie
  // round the entrances A and B, 1443425612 and 1443425613 at the western end, where C is.
  Herttoniemi: {
    ...low, file: "herttoniemi", swedish: "Hertonäs", wayUp: true, level: 8.05, ends: { west: -92.8, east: 40.2 },
    houses: [{ west: 4.2, east: 27.9, north: -2.2, south: 2, way: true }, { west: -92.7, east: -77.7, north: -2.8, south: 0.8, way: true }],
    openings: [{ at: "house west", w: -0.45, half: 1.5, height: 2.4, way: true }, { at: "house east", w: -0.4, half: 1.2, height: 2.4, way: true }, { at: "house east", of: 1, w: -1, half: 1.6, height: 2.4, way: true }],
    benches: [-62, -45, -28, -11].map((u) => ({ u, w: -0.4, long: 2.4, deep: 0.55 })), folk: [14, 20],
  },
  // Way 1260578295 with 52203586 lies between the track to the west and a siding,
  // 52203591 beside the track to the east. Stairs and escalators: on the first
  // 316314223, 316314218 with 316314222, and 52203611 with 52203612; on the second
  // 316314224, 52203599 with 52203602, and 52203589 with 52203615 and 52203616.
  "Itäkeskus": {
    ...low, file: "itakeskus", swedish: "Östra centrum", wayUp: true, vault: { spring: 3.1, rise: 0 }, level: 2, ends: { west: -68.7, east: 68.7 }, siding: 3.75, wide: 6.2,
    paint: { wall: [0.50, 0.27, 0.19], stone: [0.50, 0.49, 0.47], floor: [0.64, 0.62, 0.57], column: [0.50, 0.49, 0.47], steel: [0.42, 0.42, 0.43] },
    columns: [-3, 5, 13, 21, 29, 37].flatMap((u) => [[u, -2.2], [u, 12.6]]),
    houses: [
      { west: -68.6, east: -52.9, north: -4.2, south: 0.4 }, { west: -50.1, east: -38.3, north: -4, south: -0.4, way: true }, { west: -29.8, east: -18, north: -4, south: -0.5, way: true }, { west: 46.9, east: 68.6, north: -4.3, south: -0.1, way: true },
      { west: -51.1, east: -37.8, north: 12.8, south: 16.2, way: true }, { west: -30.6, east: -18, north: 12.5, south: 16.2, way: true }, { west: 50.2, east: 68.6, north: 12.2, south: 16.2 },
    ],
    openings: [
      { at: "house west", of: 1, w: -1.15, half: 0.6, height: 2.4, way: true }, { at: "house east", of: 1, w: -2.8, half: 0.5, height: 2.15, lift: true }, { at: "house east", of: 2, w: -2.25, half: 1.5, height: 2.4, way: true }, { at: "house west", of: 3, w: -2.6, half: 1.5, height: 2.4, way: true },
      { at: "house west", of: 4, w: 13.5, half: 0.6, height: 2.4, way: true }, { at: "house east", of: 4, w: 14.7, half: 0.5, height: 2.15, lift: true }, { at: "house east", of: 5, w: 14.3, half: 1.4, height: 2.4, way: true }, { at: "house west", of: 6, w: 14, half: 1.5, height: 2.4 },
      { at: "east", w: 0.5, half: 0.45, height: 2.15, lift: true }, { at: "east", w: 11.6, half: 0.45, height: 2.15, lift: true }, { at: "inner", u: 21.5, half: 1.5, height: 2.4 },
    ],
    benches: [[-8, -2.2], [8, -2.2], [34, -2.2], [-8, 15.2], [6, 15.2], [33, 15.2]].map(([u, w]) => ({ u, w, long: 2.4, deep: 0.55 })), folk: [14, 20],
  },
  // Ways 35738986 and 560507852, level -1. The columns are ours: pictures show one row in
  // the middle, the map does not. Here `hung` is how high the dark ceiling hangs over the
  // platform, and at both ends one goes straight on to the stairs, see puotila-way.js.
  Puotila: {
    ...low, file: "puotila", swedish: "Botby gård", wayUp: "puotila", level: 1.9, ends: { west: -73.4, east: 73.2 }, vault: { spring: 3.35, rise: 0 }, hung: 3,
    paint: { wall: [0.70, 0.69, 0.66], stone: [0.74, 0.73, 0.69], floor: [0.68, 0.56, 0.45], ribbed: [0.12, 0.115, 0.11], column: [0.62, 0.60, 0.56], steel: [0.42, 0.42, 0.43] },
    openings: [{ at: "east", w: -0.7, half: 2.6, height: 2.9, way: true }, { at: "west", w: 0.7, half: 2.6, height: 2.9, way: true }],
    columns: Array.from({ length: 15 }, (_, i) => [9 * i - 63, 0]),
    benches: [-49.5, -31.5, -13.5, 4.5, 22.5, 40.5].map((u) => ({ u, w: 0, long: 2.4, deep: 0.55 })), folk: [14, 20],
  },
  // Those that are one entry each.
  ...entryHalls,
};
// The plan of a station, laid on our rails there. Needs the tracks.
export function stationPlan(key, all = tracks) {
  if (stationHalls[key].lane !== undefined) return tubePlan(key, all);
  const name = key, hall = stationHalls[key], [a, b] = all.slice(0, 2).map((track) => {
    const { s } = track.stations.find((stop) => stop.name === name);
    return [trackPoint(track, s, [0, 0]), trackPoint(track, s + 1, [0, 0])];
  }), l = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]), c = (a[1][0] - a[0][0]) / l, s = (a[1][1] - a[0][1]) / l;
  // Straight across from the eastbound track, half way to the other.
  const across = -(b[0][0] - a[0][0]) * s + (b[0][1] - a[0][1]) * c, x0 = a[0][0] - s * across / 2, z0 = a[0][1] + c * across / 2;
  const toWorld = (u, w) => [x0 + c * u - s * w, z0 + s * u + c * w];
  const toLocal = (x, z) => [c * (x - x0) + s * (z - z0), -s * (x - x0) + c * (z - z0)];
  return hallPlan({ ...hall, key, name, toWorld, toLocal, site: { x: x0, z: z0, yaw: -Math.atan2(s, c) }, grid: { ...hall.grid, from: hall.ends.west + 2 } }, all);
}
// A hall with one track: u is 0 where the trains stop, w is 0 in the middle of the
// platform there, and the frame runs along the chord of the rails.
function tubePlan(key, all) {
  const hall = stationHalls[key], { lane, ends, edge, wide, seats } = hall, track = all[lane], { s: stop } = track.stations.find(({ name }) => name === hall.name);
  const way = lane ? -1 : 1, [p, q, o] = [ends.west + 6, ends.east - 6, 0].map((u) => trackPoint(track, stop + way * u, [0, 0]));
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]), c = (q[0] - p[0]) / l, s = (q[1] - p[1]) / l, off = way * (edge + wide / 2);
  const x0 = o[0] + s * off, z0 = o[1] - c * off;
  const toWorld = (u, w) => [x0 + c * u - s * w, z0 + s * u + c * w];
  const toLocal = (x, z) => [c * (x - x0) + s * (z - z0), -s * (x - x0) + c * (z - z0)];
  const plan = hallPlan({
    ...hall, key, toWorld, toLocal, site: { x: x0, z: z0, yaw: -Math.atan2(s, c) }, level: railHeight(track, stop) + 1.05, benches: [],
    grid: { height: 4, lines: [-1.5 * way, 1.7 * way].sort((a, b) => a - b), from: ends.west + 2, pitch: 5 },
  }, all);
  // The benches stand along the wall, which follows the rails.
  plan.benches = seats.map((u) => ({ u, w: plan.walls(u)[lane] + way * 0.5, long: 2.4, deep: 0.55 }));
  return plan;
}
