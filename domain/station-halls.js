import { hallPlan } from "./metro-hall.js";
import { trackPoint, tracks } from "./metro-line.js";

// The platform halls of the metro besides Rautatientori, all of one kit
// (metro-hall-meshes.js). Local metres: u along the platform towards the east of the
// line, w to the right of that, both from the middle between the two tracks.
//
// Known (OpenStreetMap): where the platform lies, its length and edges, and where stairs,
// escalators and lifts leave it. Published: how deep Hakaniemi lies, 21 m under the sea.
// From photographs and descriptions (tasks/underground.md): Hakaniemi is one hall
// without pillars, and its walls are blue. Our estimate: the shade of `colour`, every
// height above the platform, the vault, the other materials, the lamps and the benches.
// Doors that lead on stand shut.
export const stationHalls = {
  // Ways 18377424 and 560325308 are the edges. Escalators 18377770 and 1580250912 with
  // the stairs 1580250905 rise from the middle, 18377407 from the southern end, and two
  // lifts (nodes 3044136850 and 14384364966) stand behind the northern one.
  Hakaniemi: {
    file: "hakaniemi", swedish: "Hagnäs", level: -21, ends: { west: -74.2, east: 74.2 }, edge: 1.65, beyond: 2.95, vault: { spring: 3.2, rise: 2.7 },
    grid: { height: 4.35, lines: [-3.55, 0.05, 3.65], pitch: 5 }, benches: [-52, -30, 48, 62].map((u) => ({ u, w: 0, long: 2.4, deep: 0.55 })),
    house: { west: 15.2, east: 32.4, north: -1.75, south: 1.85 },
    openings: [{ at: "house west", w: 0.05, half: 1.5, height: 2.6 }, { at: "house east", w: 0.05, half: 1.2, height: 2.6 }, { at: "west", w: -0.17, half: 1.6, height: 2.6 }, { at: "east", w: 0.28, half: 0.5, height: 2.15, lift: true }, { at: "east", w: -1.62, half: 0.5, height: 2.15, lift: true }],
    folk: [14, 20], colour: [0.17, 0.33, 0.52],
  },
};
// The plan of a station, laid on our rails there. Needs the tracks.
export function stationPlan(name, all = tracks) {
  const hall = stationHalls[name], [a, b] = all.map((track) => {
    const { s } = track.stations.find((stop) => stop.name === name);
    return [trackPoint(track, s, [0, 0]), trackPoint(track, s + 1, [0, 0])];
  }), l = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]), c = (a[1][0] - a[0][0]) / l, s = (a[1][1] - a[0][1]) / l;
  // Straight across from the eastbound track, half way to the other.
  const across = -(b[0][0] - a[0][0]) * s + (b[0][1] - a[0][1]) * c, x0 = a[0][0] - s * across / 2, z0 = a[0][1] + c * across / 2;
  const toWorld = (u, w) => [x0 + c * u - s * w, z0 + s * u + c * w];
  const toLocal = (x, z) => [c * (x - x0) + s * (z - z0), -s * (x - x0) + c * (z - z0)];
  return hallPlan({ ...hall, name, toWorld, toLocal, site: { x: x0, z: z0, yaw: -Math.atan2(s, c) }, grid: { ...hall.grid, from: hall.ends.west + 2 } }, all);
}
