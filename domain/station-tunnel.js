import { toLocal, toWorld } from "./great-hall.js";
import { stands } from "./indoors.js";
import { deck, flight, hall, levels, lowShop, passage, ringDoors } from "./metro-way.js";
import { find as findShort, lay, wayRoom } from "./short-ways.js";
import { climb, covered, doorHeight, openStairs } from "./open-stairs.js";

// The passages round the compass level of Rautatientori, one floor over it, in the metres
// of domain/great-hall.js: u east, w south.
//
// Mapped (OpenStreetMap): the course of the passages (ways 18378910, 52135522, 193449880,
// 193449884), the two short escalators at the western end down to the compass level
// (193449883, 193449885), exit A with its stairs, its escalator and its two doors
// (18378880, 1266803793, nodes 189437356 and 2039713563) in the house that stands there on
// Kaivokatu, and the shops, each as a point with a name. Lan Venus Kynsistudio is left out: it lies
// behind the stairs of exit Q, where the map has no way to it.
//
// Our estimate: how wide the passages are, how wide a front is, all heights and materials.
// Exit B (23648432, 1368645978, 1368645979): the escalator up into the block south of
// Kaivokatu, and the way from its head to the front. On the map that way is open to the air
// and goes on to the yard of the block: ours has a door in the front and ends at a wall.
//
// The map does not say which way the short escalators run. The stairs and the escalator
// of exit A lie less than a metre apart on the map: ours are moved apart by a metre.
//
// Exits O, Q and R come up in the open, see domain/open-stairs.js. Here is what lies behind
// their doors: R opens into the link to the cross passage, Q into the eastern arm, and O is
// reached by the passage to the west (23653322, 193448522, 193448523) and a covered flight.
//
// Not built: the lifts, one of which is exit C, and the shops themselves, of which one sees
// the front only. The passage goes on to the west in domain/west-passage.js.
const floor = levels.deck, lower = levels.compass;
export const ceiling = deck.ceiling;
// Passages: west, east, north, south, with one floor and one ceiling.
const outer = -72.4, inner = -68.4;
export const passages = {
  north: [outer, hall.east, 17.4, ringDoors.west[1]],
  corner: [...ringDoors.north, 17.4, deck.north],
  west: [outer, inner, ringDoors.west[1], 49.8],
  south: [outer, ringDoors.arm[0], 49.8, 52.5],
  sill: [...ringDoors.south, deck.south, 49.8],
  toB: [-66.1, -63.6, 52.5, 55.6],
  // Towards Citycenter (28639578, 1570677369, 480375118).
  link: [-4.5, -1.3, 52.5, 60],
  cross: [-4.5, 37, 60, 63.2],
  toCity: [33.8, 38.4, 63.2, 66.4],
  // Over the shaft of the long escalators to exit O.
  far: [-91, outer, 33.9, 36.9],
  toO: [-91, covered.foot, 36.9, 43.5],
};
// The eastern arm (ways 1267516711 and 1267516712) from the passage under the great hall to
// the southern one. No steps are mapped on it, so it slopes, by 1.65 m on 32.
export const arm = { west: ringDoors.arm[0], east: ringDoors.arm[1], north: passage.south, south: 60, from: 14.2, to: 46, high: levels.tunnel, low: floor, top: passage.ceiling, end: ceiling };
const share = (w) => Math.max(0, Math.min(1, (w - arm.from) / (arm.to - arm.from)));
export const armFloor = (w) => arm.high + (arm.low - arm.high) * share(w);
export const armCeiling = (w) => arm.top + (arm.end - arm.top) * share(w);
// They run down to the east, so they are laid turned half round: -u, -w.
export const belts = ringDoors.hall.map(([n, s], i) => Object.assign(flight(68, 59.9, floor, lower, 0.65, [{ w: -(n + s) / 2, way: i ? -1 : 1 }]), { walls: [-s, -n], north: n, south: s }));
// Exit A lies along w, so it has a frame of its own: x north, z east, a quarter turn.
const straight = { toWorld, toLocal, turn: 0 };
export const quarter = { turn: Math.PI / 2, toWorld: (x, z) => toWorld(z, -x), toLocal: (a, b) => { const [u, w] = toLocal(a, b); return [-w, u]; } };
export const exitA = lay("Rautatientori A", {
  file: "rautatientori-a", steelSides: true, street: 4.24, platform: floor, steps: 32, tread: 0.3,
  rooms: [[-13.8, -3.3, -73.6, -65.5]],
  wells: [{ foot: -17.4, open: [-69.5, 2], top: -5.1, clear: -10.4, north: -71.85, south: -67.2, escalator: { w: -70.9, way: -1 }, stair: [-70.15, -67.2] }],
  doors: [{ at: [-3, -69.8], out: [1, 0], thick: 0.3 }, { at: [-3, -66.9], out: [1, 0], thick: 0.3 }],
  lifts: [{ box: [-13.8, -12, -67, -65.5], face: 1, w: -66.25 }],
  signs: [{ at: [-13.72, -67.9], way: [0, -1], wide: 4.6 }],
});
export const exitB = lay("Rautatientori B", {
  file: "rautatientori-b", steelSides: true, street: 4.2, platform: floor, steps: 32, tread: 0.3,
  rooms: [[-72, -59.8, -63.4, -60.6], [-72, -62.6, -66, -63.4]],
  wells: [{ foot: -55.6, open: [-64.85, 0.95], top: -67.6, clear: -62.6, north: -66, south: -63.7, escalator: { w: -64.8, way: -1 } }],
  doors: [{ at: [-59.5, -62], out: [1, 0], thick: 0.3 }],
  lifts: [], signs: [{ at: [-71.92, -60.8], way: [0, -1], wide: 2.4 }],
});
// The escalator from the cross passage into the block of Citycenter (480375117). The map ends
// at its head inside the block: the room there and the door to Kaivokatu are our estimate.
export const exitCity = lay("Citycenter", {
  file: "rautatientori-city", steelSides: true, street: 3.08, platform: floor, steps: 32, tread: 0.3,
  rooms: [[42.4, 53.8, 60.7, 66.4]],
  wells: [{ foot: 38.4, open: [64.9, 0.95], top: 50.8, clear: 43.4, north: 63.6, south: 66.4, escalator: { w: 65, way: -1 } }],
  doors: [{ at: [52.2, 60.4], out: [0, -1], thick: 0.3 }],
  lifts: [], signs: [{ at: [42.48, 62.9], way: [0, -1], wide: 2 }],
});
// Each with the frame that it is laid in.
export const exits = [[exitA, quarter], [exitB, quarter], [exitCity, straight]];
// Names as mapped, at the place of the point. `look` is the way the front faces, 1 south.
export const shops = [
  { name: "K-Market", u: -47.3, look: 1 }, { name: "Hesburger", u: (lowShop.west + lowShop.east) / 2, look: 1, floor: lower, w: hall.north, half: (lowShop.east - lowShop.west) / 2, deep: 2.2, height: lowShop.height, goods: "counter" },
  { name: "My Salad Bar", u: -41.4, look: -1, goods: "counter" }, { name: "Espresso House", u: -29, look: -1, goods: "counter" }, { name: "CandyTown", u: -19.5, look: -1 },
].map((shop) => ({ half: 2.2, deep: 1.5, height: 2.45, floor, w: shop.look > 0 ? passages.north[2] : passages.south[3], ...shop }));

// In the arm, on its western side (`look` 1, to the east) and on its eastern one. The
// window begins over a plinth, for the floor falls along it.
export const armShops = [
  { name: "Shop Tetuan", w: 25.6, look: 1 }, { name: "Helsingin Pantti", w: 34, look: 1 }, { name: "Lush", w: 42.4, look: 1 },
  { name: "Intian Bazaari", w: 24.2, look: -1 }, { name: "King Kebab", w: 44.1, look: -1, goods: "counter" }, { name: "The Store", w: 51.2, look: -1 },
  // At the western end of the cross passage.
  { name: "Alko", w: 61.6, look: 1, u: passages.cross[0], half: 1.3 },
].map((shop) => ({ half: 2.2, deep: 1.5, u: shop.look > 0 ? arm.west : arm.east, sill: armFloor(shop.w) + 0.25, head: armFloor(shop.w) + 2.45, ...shop }));

const [R, Q, O] = openStairs;
// Behind the doors of R and Q, up to the wall of the passage: west, east, north, south.
export const behindDoors = [[R.door, passages.link[0], R.north, R.south], [arm.east, Q.door, Q.north, Q.south]];
// The ceiling of the covered flight rises with it, up to the head of the door.
export const coveredCeiling = (u) => ceiling + (O.low + doorHeight + 0.1 - ceiling) * Math.max(0, Math.min(1, (u - covered.foot) / (covered.top - covered.foot)));
const room = 0.36, areas = [];
const add = (area, y, top, carry) => areas.push({ area, floor: typeof y === "number" ? () => y : y, ceiling: top, carry });
for (const [a, b, n, s] of [passages.north, passages.west, passages.south, passages.toB, passages.link, passages.cross, passages.toCity, passages.far, passages.toO]) add([a + room, b - room, n + room, s - room], floor, ceiling);
add([arm.west + room, arm.east - room, arm.north - 1, arm.south + 1], (u, w) => armFloor(w), (w) => armCeiling(w));
add([passages.toB[0] + room, passages.toB[1] - room, passages.south[3] - 1, passages.toB[2] + 1], floor, ceiling);
for (const [i, [a, b, n, s]] of behindDoors.entries()) add([a - (i ? 1 : 0), b + (i ? 0 : 1), n + room, s - room], floor, floor + doorHeight + 0.1);
for (const u of [outer, passages.far[0]]) add([u - 1, u + 1, passages.far[2] + room, passages.far[3] - room], floor, ceiling);
add([passages.toO[0] + room, passages.toO[1] - room, passages.toO[2] - 1, passages.toO[2] + 1], floor, ceiling);
add([covered.foot - 1, covered.door, covered.north + room, covered.south - room], (u) => climb(covered, u), (w, u) => coveredCeiling(u));
{ // Where they open into each other.
  const { link, cross, toCity } = passages;
  add([link[0] + room, link[1] - room, link[2] - 1, link[2] + 1], floor, ceiling);
  add([link[0] + room, link[1] - room, cross[2] - 1, cross[2] + 1], floor, ceiling);
  add([toCity[0] + room, toCity[1] - room, cross[3] - 1, cross[3] + 1], floor, ceiling);
}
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
  return best && { u, floor: high, ceiling: typeof best.ceiling === "number" ? best.ceiling : best.ceiling(w, u), carry: best.carry };
}
const [ox, oz] = toWorld(0, 0), [ax, az] = toWorld(1, 0);
const ends = [[passages.far[0], 16], [passages.far[0], 57], [passages.cross[1], 10], [passages.cross[1], 67]].map((p) => toWorld(...p)), span = (i) => [Math.min(...ends.map((p) => p[i])), Math.max(...ends.map((p) => p[i]))];
export const ring = {
  box: [...span(0), ...span(1)], deep: true,
  floor: (x, z, eye) => find(x, z, eye)?.floor ?? -Infinity,
  ceiling(x, z, eye) { const at = find(x, z, eye); return at ? Math.min(at.ceiling - 0.2, at.floor + 2.3) : -Infinity; },
  carry(x, z, eye) {
    const at = find(x, z, eye), belt = at?.carry;
    if (belt && (at.u - belt.from) * (at.u - belt.to) < 0) return [(ax - ox) * belt.speed, (az - oz) * belt.speed];
  },
};
export const exitRooms = exits.map(([exit, frame]) => wayRoom(exit, frame));
export const atExit = (x, z, eye) => { for (const [exit, frame] of exits) { const at = findShort(exit, frame, x, z, eye); if (at) return at; } };
