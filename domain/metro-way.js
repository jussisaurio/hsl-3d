import { belt, entrances } from "./station-entrances.js";
import { stands } from "./indoors.js";
import { toLocal, toWorld, well } from "./great-hall.js";

// The way from the square to the metro platform of Rautatientori, in the local
// metres of domain/great-hall.js: u east, w south, heights over the sea. Where the
// passages, the stairs and every escalator run, which way it moves and the size of
// the compass level are mapped (OpenStreetMap, ways 18378805, 18378910, 18379209,
// 18379218, 18379563, 18379658, 555445041, 555445042, 1113147176 to 1113147178).
// The platform lies 22 m under the sea as published. The other heights, the widths
// of the passages and all that stands in them are an interpretation of photographs.
export const levels = { tunnel: 0.4, deck: -1.25, compass: -4.6, platform: -22 };

// Whoever stands on the platform sees nobody on the floors over it, only those on the
// escalators. Heights of an eye and of the feet of the others.
export const rockBetween = (eye, feet) => eye < levels.platform + 3 && feet > levels.compass - 0.3;

// Behind the last step of the entrances the shafts of entry-geometry.js end: their
// walls here, and the lowest step of every lane there.
const behind = 9.25;
export const shaftEnd = { walls: 9.365, steps: belt.top + belt.pitch * belt.steps + 0.17 };
// `out` is the way from the mouth into the ground, along u.
function mouth(code, street, out) {
  const p = entrances[code], [u, w] = toLocal(p.x, p.z), half = p.width / 2 - 0.42;
  // Where the steps begin, as in the shader of subway-entry.js.
  const top = street + 0.01 + belt.landing, foot = top - belt.drop;
  return { code, u, w, out, half, street, top, foot, at: (d) => u + out * d, lanes: Object.values(p.lanes).map((lane) => ({ w: w + out * lane.center, half: lane.width / 2, kind: lane.escalator ? lane.direction : 0 })) };
}
export const mouths = [mouth("K", 4.189, 1), mouth("L", 3.916, -1)];
const [K, L] = mouths;

// Passages and halls: west, east, north, south, floor and ceiling.
const { tunnel, deck: upper, compass: lower, platform } = levels;
// They end where the walls of the station begin, which reach down to 1.5 m.
export const lobbies = mouths.map((m) => {
  const a = m.at(behind), b = m.code === "K" ? -19.1 : 18.5;
  return { west: Math.min(a, b), east: Math.max(a, b), north: m.w - m.half, south: m.w + m.half, ceiling: tunnel + 3 };
});
export const necks = [{ west: -24.4, east: -19.1, north: lobbies[0].south, south: 6.4, ceiling: tunnel + 3 }, { west: 18.5, east: 24, north: lobbies[1].south, south: 6.4, ceiling: tunnel + 3 }];
// Where the stairs from the great hall come out, see domain/hall-stairs.js.
export const underHall = { west: well.west, east: well.east };
export const passage = { west: -25.6, east: 24.6, north: 6.4, south: 12.2, ceiling: tunnel + 3 };
// Past this line across the passage neither the square nor the great hall can be seen
// any more, so nothing of the city is drawn.
export const cityEnds = passage.north + 0.8;
export const stair = { west: -16.6, east: -11.4, north: passage.south, south: 20.1, from: 13.6, steps: 10, tread: 0.34, drop: 17.2, ceiling: 2.2 };
export const hall = { west: -59.6, east: -25.9, north: 23, south: 49.7, ceiling: 2.2 };
export const deck = { west: hall.east, east: -11.4, north: stair.south, south: hall.south, ceiling: 2.2 };
// The opening in the deck that the short escalators go down through.
export const cut = { west: hall.east, east: -17.2, north: 32.9, south: 38.3 };
export const columns = { radius: 0.55, places: [-52, -42.75, -33.5].flatMap((u) => [28.4, 44.3].map((w) => [u, w])) };
// The passages to the north and to the south lie open to the hall over a low wall with a
// pane on it: [from, to] along u, how far the brown front hangs down and how high it stands.
export const gallery = { west: hall.west, east: hall.east, apron: 0.75, kerb: 0.12, band: 0.5 };
// A shop on this level, mapped as level -2 under the northern passage: its window.
export const lowShop = { west: -56.9, east: -47.9, height: 2.5 };
export const rose = { u: -43.5, w: 36.3, radius: 5.2 };
export const shaft = { north: 31.4, south: 39.7, middle: 35.55, spring: 2.25, rise: 1.45, door: 3.3 };
// The house round the foot of the long escalators stands on the platform.
export const house = { west: -99.1, east: -58.5, north: 29.05, south: 42.05, foot: -94.4, ceiling: platform + 3.2, front: 3.9, panes: [32.0, 39.1], doors: 5 };

// Openings of the ring of passages round the compass level, see domain/station-tunnel.js:
// from the deck to the north, to the west and to the south, from the passage into the
// eastern arm, and in the hall's western wall.
export const ringDoors = { north: [hall.east, -16.6], west: [deck.north, 22.9], south: [deck.west, deck.east], arm: [9.3, 13.3], hall: [[23.7, 25.9], [44.3, 46.5]] };

// Escalators run west and down. Between the combs the steps are level for a while,
// then fall by thirty degrees. `way` is 1 down, -1 up and 0 for a fixed stair.
export function flight(from, to, high, low, metres, lanes) {
  const drop = high - low, run = drop / Math.tan(Math.PI / 6), flat = (from - to - run) / 2;
  const steps = Math.round(drop / 0.229), depth = run / steps;
  // Speed along the slope, and how long a step takes to the place of the next one.
  const speed = metres * Math.cos(Math.PI / 6);
  const height = (u) => high - drop * Math.max(0, Math.min(1, (from - flat - u) / run));
  return { from, to, high, low, run, flat, steps, depth, rise: drop / steps, speed, seconds: depth / speed, half: 0.5, lanes, height, begin: from - flat, end: to + flat };
}
export const short = flight(-17.7, -25.4, upper, lower, 0.65, [{ w: 34.3, way: 1 }, { w: 35.62, way: 0 }, { w: 36.94, way: -1 }]);
export const long = flight(-61.8, -94.9, lower, platform, 0.75, [{ w: 32.93, way: -1 }, { w: 34.68, way: -1 }, { w: 36.43, way: 1 }, { w: 38.18, way: -1 }]);
long.walls = [shaft.north, shaft.south];
export const flights = [short, long];
// Where they are heard, in world metres.
export const escalators = [...mouths.map((m) => [m.at(5.4), m.w, m.foot + 2]), ...flights.map((f) => [(f.from + f.to) / 2, f.lanes[1].w, (f.high + f.low) / 2])]
  .map(([u, w, y]) => { const [x, z] = toWorld(u, w); return { x, y, z }; });

// Where a walker's middle may be. The areas keep a shoulder's room from the walls
// and overlap at every opening, so no seam can stop anybody.
const room = 0.36, clear = 0.3;
const roomy = ({ west, east, north, south }) => [west + room, east - room, north + room, south - room];
const between = (a, b, c, d) => [Math.min(a, b), Math.max(a, b), c, d];
// So far the handrails reach beyond the last steps.
export const rails = 0.8;
const level = (y) => () => y;
export const areas = [];
const add = (area, floor, ceiling, carry) => areas.push({ area, floor, ceiling, carry });
for (const [i, m] of mouths.entries()) {
  const { at, w, half, street, top, foot } = m, side = half - 0.42;
  // The pavement before the mouth and the landing under its roof.
  add(between(at(-3.2), at(1.3), w - side, w + side), level(street), street + 2.6);
  const from = belt.top - 0.2, to = belt.top + belt.pitch * belt.steps, slope = (u) => top - belt.drop * Math.max(0, Math.min(1, ((u - m.u) * m.out - belt.top) / (to - belt.top)));
  for (const lane of m.lanes) add(between(at(from - 0.3), at(behind + 1), lane.w - lane.half + 0.2, lane.w + lane.half - 0.2), slope, Infinity, lane.kind ? { from: at(from), to: at(to), speed: lane.kind * m.out * belt.pitch / belt.seconds } : undefined);
  // From the foot of L the floor rises a little to the passage.
  const { west, east, north, south, ceiling } = lobbies[i], reach = Math.abs(foot - tunnel) < 0.03 ? 0 : 4;
  m.floor = (u) => { const d = (u - at(behind)) * m.out; return reach ? foot + (tunnel - foot) * Math.max(0, Math.min(1, d / reach)) : tunnel; };
  add([west + (m.out > 0 ? 0.2 : room), east - (m.out < 0 ? 0.2 : room), north + room, south - room], m.floor, ceiling);
  const neck = necks[i];
  add([neck.west + room, neck.east - room, neck.north - 1, neck.south + 1], m.floor, neck.ceiling);
}
add(roomy(passage), level(tunnel), passage.ceiling);
const down = ({ from, steps, tread }, w) => tunnel - (tunnel - upper) * Math.max(0, Math.min(1, (w - from) / (steps * tread)));
add([stair.west + room, stair.east - room, stair.north - 1, stair.south + 1], (u, w) => down(stair, w), (w) => (w < stair.drop ? passage.ceiling : stair.ceiling));
for (const [north, south, east] of [[deck.north, cut.north, deck.east], [cut.south, deck.south, deck.east]]) add([deck.west + room, east - room, north + room, south - room], level(upper), deck.ceiling);
add([cut.east + 0.4, deck.east - room, deck.north + room, deck.south - room], level(upper), deck.ceiling);
add(roomy(hall), level(lower), hall.ceiling);
add([long.from + rails, hall.west + 1, shaft.north + room, shaft.south - room], level(lower), lower + shaft.door);
add([house.west + 0.3 + room, long.to - rails, shaft.north + room, shaft.south - room], level(platform), house.ceiling);
for (const f of flights) for (const lane of f.lanes) add([f.to - 1.2, f.from + 1.2, lane.w - f.half + 0.2, lane.w + f.half - 0.2], f.height, Infinity, lane.way ? { from: f.from, to: f.to, speed: -lane.way * f.speed } : undefined);
// The doors of the house, two leaves folded back in each.
export const doorways = Array.from({ length: house.doors }, (_, i) => {
  const [a, b] = house.panes, wide = (b - a) / house.doors;
  return [a + wide * i + 0.09, a + wide * (i + 1) - 0.09];
});
// Whoever builds the platform hall opens the doors to it, and shuts them on leaving.
// Until then a shutter stands there and nobody waits for a train.
// `way` is the way up as long as it stands, for somebody who sees its foot from a
// train: update(eye, seconds) and people(time, level).
export const doors = { open: false, way: undefined };
const inner = areas.length;
for (const [a, b] of doorways) add([house.west - 3, house.west + 1.2, a + clear, b - clear], level(platform), platform + 2.5);

// The columns, and the handrails of the western escalators, which reach out into the hall.
const posts = [...columns.places.map(([u, w]) => [u, w, columns.radius + 0.42]), ...ringDoors.hall.flatMap(([n, s]) => [-0.59, 0.59].map((d) => [hall.west + 0.35, (n + s) / 2 + d, 0.42]))];
const holds = ([west, east, north, south], u, w) => u >= west && u <= east && w >= north && w <= south;
const head = 2.3;
// What is underfoot for an eye at this height, and the highest free eye there.
function find(x, z, eye) {
  const [u, w] = toLocal(x, z);
  let floor = -Infinity, best;
  for (let i = 0, count = doors.open ? areas.length : inner; i < count; i++) {
    const a = areas[i];
    if (!holds(a.area, u, w)) continue;
    const y = a.floor(u, w);
    if (y > floor && stands(y, eye)) { floor = y; best = a; }
  }
  if (best && floor === lower && posts.some(([a, b, r]) => Math.hypot(u - a, w - b) < r)) return;
  return best && { area: best, floor, u, ceiling: typeof best.ceiling === "function" ? best.ceiling(w) : best.ceiling };
}
export const wayDown = {
  box: [], deep: true,
  floor: (x, z, eye) => find(x, z, eye)?.floor ?? -Infinity,
  ceiling(x, z, eye) { const at = find(x, z, eye); return at ? Math.min(at.ceiling - 0.2, at.floor + head) : -Infinity; },
  carry(x, z, eye) {
    const at = find(x, z, eye), belt = at?.area.carry;
    if (!belt || (at.u - belt.from) * (at.u - belt.to) > 0) return;
    const [ox, oz] = toWorld(0, 0), [ax, az] = toWorld(1, 0);
    return [(ax - ox) * belt.speed, (az - oz) * belt.speed];
  },
};
{
  const corners = areas.flatMap(({ area: [a, b, c, d] }) => [[a, c], [a, d], [b, c], [b, d]].map((p) => toWorld(...p))), xs = corners.map((p) => p[0]), zs = corners.map((p) => p[1]);
  wayDown.box = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
}
// The middle of the way from the mouth of K to the platform, for tests, people and a link.
export const route = [
  [K.at(-2), K.w + K.lanes[1].w - K.w], [K.at(1.4), K.lanes[1].w], [K.at(10), K.lanes[1].w], [-21.7, 4.6], [-21.7, 9.3], [-14, 9.3], [-14, 21.5], [-14, 34.3], [-17, 34.3], [-26.2, 34.3], [-31, 36.4], [-60, 36.43], [-61.6, 36.43], [-95.2, 36.43], [-97.2, 35.55], [-101.5, 35.55],
];
export const other = [[L.at(-2), L.lanes[1].w], [L.at(1.4), L.lanes[1].w], [L.at(10.2), L.lanes[1].w], [21.4, 4], [21.4, 9.3], [-14, 9.3]];
