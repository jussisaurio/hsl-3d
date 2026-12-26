import { toLocal, toWorld } from "./great-hall.js";
import { stands } from "./indoors.js";
import { levels } from "./metro-way.js";

// Exits O, Q and R of the central station: stairs without a roof that go down from the
// pavement, in the metres of domain/great-hall.js, u east and w south.
//
// Mapped (OpenStreetMap): where the stairs run and which way they rise (ways 18379055,
// 480375119, 28684053 and 655097868), that R has 28 steps, and that O has a landing half
// way with the entrance there (1509739335, node 1003278927), covered below and open above.
//
// Our estimate: how wide they are, all heights, how many steps Q and O have, the railings,
// and the doors at the foot of Q and R. Q ends a metre further east than on the map and
// 80 cm further south, where no street lamp of ours stands.
//
// `foot` and `top` are the first and the last riser, `door` is the front at the lower end.
const deck = levels.deck, landing = 1.42;
export const openStairs = [
  { code: "R", foot: -6.2, top: -15.5, door: -5.7, north: 54.4, south: 56.4, low: deck, high: 4.08, steps: 28 },
  { code: "Q", foot: 13.95, top: 21.2, door: 13.45, north: 55.1, south: 57.1, low: deck, high: 3.85, steps: 27 },
  { code: "O", foot: -81.8, top: -76.5, door: -82.6, north: 41.5, south: 43.5, low: landing, high: 4.42, steps: 16 },
];
// The covered flight of O, from the passage up to the landing behind the door.
export const covered = { foot: -87.9, top: -83.7, door: -82.6, north: 41.5, south: 43.5, low: deck, high: landing, steps: 14 };
export const doorHeight = 2.4;
export const climb = ({ foot, top, low, high }, u) => low + (high - low) * Math.max(0, Math.min(1, (u - foot) / (top - foot)));
// The hole in the pavement: west, east, north, south.
export const holeAt = ({ door, top, north, south }) => [Math.min(door, top), Math.max(door, top), north, south];
// As the doors of domain/short-ways.js, for the picture of a front.
export const footDoors = openStairs.map(({ door, foot, north, south, low }) => {
  const out = Math.sign(foot - door), middle = (north + south) / 2;
  return { half: 0.95, height: doorHeight, thick: 0.02, y: low, front: [0, out], at: (t, deep) => [door - out * deep, middle + out * t] };
});
// Where they cut the strips of the street, as the gaps of surface.js: from a point some way
// along a direction, so wide to both sides. With the kerbs, which lie in the same place.
export const streetGaps = openStairs.map((stair) => {
  const [west, east, north, south] = holeAt(stair), middle = (north + south) / 2, [x, z] = toWorld(west - 0.15, middle), [a, b] = toWorld(east + 0.15, middle), d = Math.hypot(a - x, b - z);
  return { x, z, u: (a - x) / d, v: (b - z) / d, d, half: (south - north) / 2 + 0.15 };
});
// The railings as frames for domain/footprints.js: two sides and the lower end. Where the
// steps begin it is open. `ground` is the height of the pavement.
export const railings = (ground) => openStairs.map((stair) => {
  const [west, east, north, south] = holeAt(stair), [x, z] = toWorld((west + east) / 2, (north + south) / 2), [ox, oz] = toWorld(0, 0), [ax, az] = toWorld(1, 0);
  const long = (east - west) / 2 + 0.1, wide = (south - north) / 2 + 0.1, closed = Math.sign(stair.door - stair.top);
  return { x, z, y: ground(x, z), c: ax - ox, s: oz - az, boxes: [...[-wide, wide].map((at) => ({ x: 0, z: at, halfLength: long, halfDepth: 0.1 })), { x: closed * long, z: 0, halfLength: 0.1, halfDepth: wide }] };
});

const room = 0.36;
function floorAt(x, z, eye) {
  const [u, w] = toLocal(x, z);
  for (const stair of openStairs) {
    const { door, top, north, south } = stair, k = Math.sign(top - door);
    if (w < north + room || w > south - room || (u - door) * k < 0 || (u - top) * k > 0.4) continue;
    const y = climb(stair, u);
    if (stands(y, eye)) return y;
  }
  return -Infinity;
}
const ends = openStairs.flatMap(({ door, top, north, south }) => [door, top].flatMap((u) => [north, south].map((w) => toWorld(u, w))));
const span = (i) => [Math.min(...ends.map((p) => p[i])) - 1, Math.max(...ends.map((p) => p[i])) + 1];
export const openRoom = { box: [...span(0), ...span(1)], deep: true, floor: floorAt, ceiling: (x, z, eye) => (floorAt(x, z, eye) > -Infinity ? Infinity : -Infinity) };
// Somebody there still has the sky over him, so the street is drawn and heard.
export const onOpenStairs = (x, z, eye) => floorAt(x, z, eye) > -Infinity;
