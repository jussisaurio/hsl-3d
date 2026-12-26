import { house, levels } from "./metro-way.js";
import { bore } from "./metro.js";
import { trackPoint, tracks } from "./metro-line.js";
import { site, toLocal, toWorld } from "./great-hall.js";
import { stands } from "./indoors.js";

// The platform hall of Rautatientori, in the local metres of domain/great-hall.js.
// Known: one platform between two tracks, 134 m long from u -151.8 to -17.8
// (OpenStreetMap, ways 18378772 and 300319781), the house round the escalators on it
// and the lift in its east face (way 1582593620), 22 m under the sea (published).
// The edges follow the rails of metro-line.js, whose place the map itself calls a
// guess. Our estimate, looked at in photographs of July 2025: every height, the
// vault, the walls beyond the tracks, the grid under the ceiling, the benches.
export const ends = { west: -151.8, east: -17.8 };
export const name = "Rautatientori";
const { platform } = levels;
// From the middle of the rails to the edge, and to the wall on the other side.
export const edge = 1.65, beyond = 2.95;
export const vault = { spring: 3.2, rise: 3 };
export const crown = platform + vault.spring + vault.rise;
// Steel under the ceiling that carries the lamps, over the platform.
export const grid = { height: 4.35, lines: [24.95, 28.6, 31.9, 35.55, 39.2, 42.5, 46.15], from: ends.west + 2, pitch: 5 };
export const benches = [-139, -122, -49, -34].flatMap((u) => [30.6, 40.5].map((w) => ({ u, w, long: 2.4, deep: 0.55 })));
export const lift = { w: 38, half: 0.62, height: 2.15 };

// What the hall of a station is made from, see hallPlan(). The others are in
// domain/station-halls.js. Shapes are laid with the platform at levels.platform, and
// `level` is where it really lies.
const central = { name, ends, level: platform, toLocal, toWorld, vault, grid, benches, edge, beyond, house, site, lift, openings: [], way: true, folk: [26, 40] };

// Where the rails run here, for each of the two sides: w and height over u.
function rail({ name, toLocal }, track) {
  const stop = track.stations.find((station) => station.name === name), rows = [], p = [0, 0];
  for (let s = stop.from - 24; s <= stop.to + 24; s += 2) {
    trackPoint(track, s, p);
    rows.push([...toLocal(...p), s]);
  }
  if (rows[0][0] > rows.at(-1)[0]) rows.reverse();
  return (u, k = 1) => {
    let i = 1;
    while (i < rows.length - 1 && rows[i][0] < u) i++;
    const [a, b] = [rows[i - 1], rows[i]], t = (u - a[0]) / (b[0] - a[0]);
    return a[k] + (b[k] - a[k]) * t;
  };
}
// Needs the tracks to be laid. The spans tell the ride where the rock gives way.
export const survey = (all = tracks) => hallPlan(central, all);
// A hall has the tracks of both ways, or with `lane` only one: 0 for the trains to the
// east, whose rails lie on the south side, 1 for those to the west. Then the platform
// is `wide` metres deep and ends at a wall. With a `siding`, whose rails run at that w,
// the platform lies between it and the track to the west, and the trains to the east
// have one of their own on the south side, `wide` metres deep and with a wall behind it.
export function hallPlan(hall, all = tracks) {
  const { ends, vault, edge, beyond, lane, wide, siding } = hall, south = lane !== 1 && rail(hall, all[0]), north = lane !== 0 && rail(hall, all[1]);
  const spans = all.slice(0, 4).map((track, i) => ({ track, lane: i % 2 })).filter(({ track, lane: own }) => (lane === undefined || own === lane) && track.stations.some((stop) => stop.name === hall.name)).map(({ track, lane }) => {
    const at = rail(hall, track), [a, b] = [at(ends.west, 2), at(ends.east, 2)];
    return { track, lane, from: Math.min(a, b), to: Math.max(a, b) };
  });
  const walls = (u) => [north ? north(u) - beyond : south(u) - edge - wide, siding !== undefined ? south(u) + edge + wide : south ? south(u) + beyond : north(u) + edge + wide];
  const edges = (u) => [north ? north(u) + edge : walls(u)[0], siding !== undefined ? siding - edge : south ? south(u) - edge : walls(u)[1]];
  const second = (u) => [south(u) + edge, walls(u)[1]];
  const toHouse = (u, w) => Math.min(...hall.houses.map((one) => Math.hypot(Math.max(one.west - u, 0, u - one.east), Math.max(one.north - w, 0, w - one.south))));
  return {
    ...hall, north, south, spans, walls,
    edges,
    // All platforms from north to south, each with its two sides over u.
    decks: siding === undefined ? [edges] : [edges, second],
    houses: hall.houses ?? (hall.house ? [hall.house] : []),
    // Where one gets into the trains to the west and to the east: the edge, and which
    // way the platform lies from it.
    boards: [{ edge: (u) => edges(u)[0], inward: 1 }, siding === undefined ? { edge: (u) => edges(u)[1], inward: -1 } : { edge: (u) => second(u)[0], inward: 1 }],
    over(u, w) {
      const [a, b] = walls(u), t = (2 * w - a - b) / (b - a), high = vault.spring + vault.rise * Math.sqrt(Math.max(0, 1 - t * t));
      if (!hall.cave) return platform + high;
      // In a cave the rock comes down to the houses, like a pillar that widens upwards.
      const { low, reach } = hall.cave, near = 1 - Math.min(1, toHouse(u, w) / reach);
      return platform + low + (high - low) * Math.sqrt(1 - near * near);
    },
    toHouse,
  };
}
// The opening of a tunnel in the end walls, a little within its rock: half its width
// `o` from the rails, and how high it is there.
export const mouth = { wide: 2.42, spring: bore.spring - 0.05, crown: bore.crown - 0.35 };
export const mouthTop = (o) => mouth.spring + (mouth.crown - mouth.spring) * Math.sqrt(Math.max(0, 1 - (o / mouth.wide) ** 2));

// Where a walker's middle may be: not over the edge, not in the house or on a bench.
export const post = 0.45;
const clear = 0.36, leaves = 0.95, safe = 0.45;
export function platformRoom(plan) {
  const { ends, level, house, houses, benches, columns = [], toLocal, toWorld } = plan;
  function free(u, w) {
    if (u < ends.west + clear || u > ends.east - clear) return false;
    if (!plan.decks.some((deck) => { const [n, s] = deck(u); return w >= n + safe && w <= s - safe; })) return false;
    const front = plan.way && w > house.panes[0] - clear && w < house.panes[1] + clear ? leaves : clear;
    if (houses.some((one) => u > one.west - front && u < one.east + clear && w > one.north - clear && w < one.south + clear)) return false;
    if (columns.some(([a, b]) => Math.hypot(u - a, w - b) < post + clear)) return false;
    return !benches.some((b) => Math.abs(u - b.u) < b.long / 2 + clear && Math.abs(w - b.w) < b.deep / 2 + clear);
  }
  const at = (x, z, eye) => stands(level, eye) && free(...toLocal(x, z));
  const corners = [ends.west, ends.east].flatMap((u) => plan.walls(u).map((w) => toWorld(u, w))), xs = corners.map((p) => p[0]), zs = corners.map((p) => p[1]);
  return {
    box: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], deep: true,
    floor: (x, z, eye) => (at(x, z, eye) ? level : -Infinity),
    ceiling: (x, z, eye) => (at(x, z, eye) ? level + 2.3 : -Infinity),
  };
}
// Whether an eye is in the hall, over the platform or over the tracks.
export function inHall(plan, x, y, z) {
  if (y > plan.level + 6 || y < plan.level - 2) return false;
  const [u, w] = plan.toLocal(x, z);
  if (u < plan.ends.west || u > plan.ends.east) return false;
  const [n, s] = plan.walls(u);
  return w > n && w < s;
}
