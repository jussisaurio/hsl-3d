import { toLocal, toWorld } from "./great-hall.js";
import { stands } from "./indoors.js";
import { deck, flight, hall, levels, passage, ringDoors } from "./metro-way.js";
import { find as findShort, lay, wayRoom } from "./short-ways.js";

// The passages round the compass level of Rautatientori, one floor over it, in the metres
// of domain/great-hall.js: u east, w south.
//
// Mapped (OpenStreetMap): the course of the passages (ways 18378910, 52135522, 193449880,
// 193449884), the two short escalators at the western end down to the compass level
// (193449883, 193449885), exit A with its stairs, its escalator and its two doors
// (18378880, 1266803793, nodes 189437356 and 2039713563) in the house that stands there on
// Kaivokatu, and the shops, each as a point with a name. Lan Venus Kynsistudio is left out: it lies
// behind the stairs of exit Q, which are not built.
//
// Our estimate: how wide the passages are, how wide a front is, all heights and materials.
// The map does not say which way the short escalators run. The stairs and the escalator
// of exit A lie less than a metre apart on the map: ours are moved apart by a metre.
//
// Not built: the lifts, the shops themselves, of which one sees the front only, and the
// passages that lead on to Citycenter, Forum and Sokos.
const floor = levels.deck, lower = levels.compass;
export const ceiling = deck.ceiling;
// Passages: west, east, north, south, with one floor and one ceiling.
const outer = -72.4, inner = -68.4;
export const passages = {
  north: [outer, hall.east, 17.4, 21.6],
  corner: [...ringDoors.north, 17.4, deck.north],
  west: [outer, inner, 21.6, 49.8],
  south: [outer, ringDoors.arm[0], 49.8, 52.5],
  sill: [...ringDoors.south, deck.south, 49.8],
};
// The eastern arm (ways 1267516711 and 1267516712) from the passage under the great hall to
// the southern one. No steps are mapped on it, so it slopes, by 1.65 m on 32.
export const arm = { west: ringDoors.arm[0], east: ringDoors.arm[1], north: passage.south, south: 56.8, from: 14.2, to: 46, high: levels.tunnel, low: floor, top: passage.ceiling, end: ceiling };
const share = (w) => Math.max(0, Math.min(1, (w - arm.from) / (arm.to - arm.from)));
export const armFloor = (w) => arm.high + (arm.low - arm.high) * share(w);
export const armCeiling = (w) => arm.top + (arm.end - arm.top) * share(w);
// They run down to the east, so they are laid turned half round: -u, -w.
export const belts = ringDoors.hall.map(([n, s], i) => Object.assign(flight(68, 59.9, floor, lower, 0.65, [{ w: -(n + s) / 2, way: i ? -1 : 1 }]), { walls: [-s, -n], north: n, south: s }));
// Exit A lies along w, so it has a frame of its own: x north, z east, a quarter turn.
export const quarter = { toWorld: (x, z) => toWorld(z, -x), toLocal: (a, b) => { const [u, w] = toLocal(a, b); return [-w, u]; } };
export const exitA = lay("Rautatientori A", {
  file: "rautatientori-a", street: 4.24, platform: floor, steps: 32, tread: 0.3,
  rooms: [[-13.8, -3.3, -73.6, -65.5]],
  wells: [{ foot: -17.4, open: [-69.5, 2], top: -5.1, clear: -10.4, north: -71.85, south: -67.2, escalator: { w: -70.9, way: -1 }, stair: [-70.15, -67.2] }],
  doors: [{ at: [-3, -69.8], out: [1, 0], thick: 0.3 }, { at: [-3, -66.9], out: [1, 0], thick: 0.3 }],
  lifts: [{ box: [-13.8, -12, -67, -65.5], face: 1, w: -66.25 }],
  signs: [{ at: [-13.72, -67.9], way: [0, -1], wide: 4.6 }],
});
// Names as mapped, at the place of the point. `look` is the way the front faces, 1 south.
export const shops = [
  { name: "K-Market", u: -47.3, look: 1 }, { name: "Hesburger", u: -52.4, look: 1 },
  { name: "My Salad Bar", u: -41.4, look: -1 }, { name: "Espresso House", u: -29, look: -1 }, { name: "CandyTown", u: -19.5, look: -1 },
].map((shop) => ({ ...shop, half: 2.2, deep: 1.5, height: 2.45, w: shop.look > 0 ? passages.north[2] : passages.south[3] }));

// In the arm, on its western side (`look` 1, to the east) and on its eastern one. The
// window begins over a plinth, for the floor falls along it.
export const armShops = [
  { name: "Shop Tetuan", w: 25.6, look: 1 }, { name: "Helsingin Pantti", w: 34, look: 1 }, { name: "Lush", w: 42.4, look: 1 },
  { name: "Intian Bazaari", w: 24.2, look: -1 }, { name: "King Kebab", w: 44.1, look: -1 }, { name: "The Store", w: 51.2, look: -1 },
].map((shop) => ({ ...shop, half: 2.2, deep: 1.5, u: shop.look > 0 ? arm.west : arm.east, sill: armFloor(shop.w) + 0.25, head: armFloor(shop.w) + 2.45 }));

const room = 0.36, areas = [];
const add = (area, y, top, carry) => areas.push({ area, floor: typeof y === "number" ? () => y : y, ceiling: top, carry });
for (const [a, b, n, s] of [passages.north, passages.west, passages.south]) add([a + room, b - room, n + room, s - room], floor, ceiling);
add([arm.west + room, arm.east - room, arm.north - 1, arm.south - room], (u, w) => armFloor(w), (w) => armCeiling(w));
add([arm.west - 1, arm.west + 1, passages.south[2] + room, passages.south[3] - room], floor, ceiling);
const { corner } = passages;
add([corner[0] - 1, corner[1] - room, corner[2] + room, corner[3] + 1], floor, ceiling);
add([hall.east - 1, hall.east + 1, deck.north + room, ringDoors.west[1] - room], floor, ceiling);
add([ringDoors.south[0] + room, ringDoors.south[1] - room, deck.south - 1, passages.south[2] + 1], floor, ceiling);
for (const w of [passages.west[2], passages.west[3]]) add([outer + room, inner - room, w - 1, w + 1], floor, ceiling);
for (const f of belts) {
  const { w, way } = f.lanes[0];
  add([inner - 1, -f.from + 0.1, f.north + room, f.south - room], floor, ceiling);
  add([-f.to - 0.1, hall.west + 1, f.north + room, f.south - room], lower, ceiling);
  add([-f.from - 0.9, -f.to + 0.9, -w - 0.3, -w + 0.3], (u) => f.height(-u), ceiling, { from: -f.from, to: -f.to, speed: way * f.speed });
}
// The handrails reach past both ends of the belts.
const beside = (u, w) => belts.some((f) => -u < f.from + 1 && -u > f.to - 1 && w > f.north && w < f.south && Math.abs(w + f.lanes[0].w) > 0.32);
function find(x, z, eye) {
  const [u, w] = toLocal(x, z);
  if (beside(u, w)) return;
  let best, high = -Infinity;
  for (const one of areas) {
    const [a, b, n, s] = one.area;
    if (u < a || u > b || w < n || w > s) continue;
    const y = one.floor(u, w);
    if (y > high && stands(y, eye)) { high = y; best = one; }
  }
  return best && { u, floor: high, ceiling: typeof best.ceiling === "number" ? best.ceiling : best.ceiling(w), carry: best.carry };
}
const [ox, oz] = toWorld(0, 0), [ax, az] = toWorld(1, 0);
const ends = [[outer, 16], [outer, 53], [arm.east, 10], [arm.east, 57]].map((p) => toWorld(...p)), span = (i) => [Math.min(...ends.map((p) => p[i])), Math.max(...ends.map((p) => p[i]))];
export const ring = {
  box: [...span(0), ...span(1)], deep: true,
  floor: (x, z, eye) => find(x, z, eye)?.floor ?? -Infinity,
  ceiling(x, z, eye) { const at = find(x, z, eye); return at ? Math.min(at.ceiling - 0.2, at.floor + 2.3) : -Infinity; },
  carry(x, z, eye) {
    const at = find(x, z, eye), belt = at?.carry;
    if (belt && (at.u - belt.from) * (at.u - belt.to) < 0) return [(ax - ox) * belt.speed, (az - oz) * belt.speed];
  },
};
export const exitRoom = wayRoom(exitA, quarter);
export const atExit = (x, z, eye) => findShort(exitA, quarter, x, z, eye);
// The middle of some ways, for tests, in metres of the hall.
export const routes = {
  arm: [[1.5, 9.3], [11.3, 9.6], [11.3, 30], [11.3, 51.2], [-12, 51.2], [-18, 50.6], [-18, 46], [-14.2, 42], [-14, 21.5], [-14, 9.3], [1.5, 9.3]],
  fromA: [[-69.8, 0], [-69.8, 4.2], [-68.6, 5], [-68.6, 15], [-69.4, 17], [-69.4, 19.5], [-40, 19.5], [-21, 19], [-21, 24], [-14, 26]],
  toA: [[-14, 47], [-20, 51], [-60, 51.2], [-70.4, 51], [-70.4, 30], [-70.4, 19], [-70.9, 17], [-70.9, 14.5], [-70.9, 4.2], [-69.8, 4], [-69.8, 0]],
  down: [[-70.4, 35], [-70.4, 24.8], [-67, 24.8], [-58, 24.8], [-52, 30]],
  up: [[-52, 40], [-57.5, 45.4], [-67, 45.4], [-70.4, 45.4]],
};
