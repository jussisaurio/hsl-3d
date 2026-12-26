import { stands } from "./indoors.js";
import { flight } from "./metro-way.js";

// The two ways between the street and the platform of Kamppi, in the metres of its hall
// (domain/station-halls.js): u along the platform towards the east of the line, w to the
// right of that, heights over the sea.
//
// Mapped (OpenStreetMap, 25 December 2026): in the east door D at the square Narinkka
// (node 256267084) and how one goes from there through the ground floor of the shopping
// centre (ways 474617813, 23654331, 23654332) to the escalators (28931418). In the west
// doors A, B and C (nodes 14258325022, 14258325010, 14258325016), how one goes from them
// through the ticket hall (1565812287 to 1565812293), three escalators (28931420,
// 1565812296, 1565812297) and two lifts (nodes 14258325012, 14258325014). The map still
// calls the western doors shut. The city says that they opened on 12 October 2026.
//
// Published: the platform lies 15 m under the sea (Finnish Wikipedia), three escalators at
// each end, of which one runs down and two run up, and in the west bare rock beside them
// under a pale, wavy ceiling that is lit from below (Kaupunkiliikenne, October 2026).
//
// Our estimate: which escalator runs down, all other heights, how wide everything is,
// materials and lamps. In the west heights and map agree: 31.7 m need 54.9 m, 56.6 are
// mapped. In the east they do not: 25.3 m need 43.8 m, 33.4 are mapped, and as one line for
// all three. Ours begin where the mapped line does and reach 12 m further below.
//
// Not built: the lifts, whose doors stay shut, the floors of the centre above, and the
// fronts of its shops, which are bare here. In the ticket hall hangs a work of art, and
// another one in the shaft. Both are protected and left out.
export const levels = { east: 10.3, west: 16.7, platform: -15 };
const { platform } = levels, down = 1, up = -1;
// The western escalators rise towards smaller u. They are laid turned half round, so their
// own metres are those of the hall with both signs changed.
export const east = flight(79.3, 33.4, levels.east, platform, 0.75, [{ w: -12.1, way: down }, { w: -9.8, way: up }, { w: -7.5, way: up }]);
export const west = flight(107.8, 51.2, levels.west, platform, 0.75, [{ w: 6.4, way: down }, { w: 8.5, way: up }, { w: 10.8, way: up }]);
// Both shafts have the same width, and the houses on the platform that they end in. A
// house begins at `front`, where it is open.
export const shaft = { north: -13.3, south: -5.1, middle: -9.2, spring: 2.1, rise: 1.3 };
export const front = { east: 31.6, west: -49.4, half: 4.1, height: 2.9 };
east.walls = [shaft.north, shaft.south];
west.walls = [-shaft.south, -shaft.north];
export const flights = [[east], [west]];

// Where the hall lies in the city, as its rails give it. The doors in the street stand
// there before the rails are loaded.
export const site = { x: -387.9517, z: 587.9472, yaw: 0.597664 };

// The fronts of our houses at the doors, each a point and the way along it, and how thick
// the wall is.
const thick = 0.35, unit = (a, b) => { const l = Math.hypot(a, b); return [a / l, b / l]; };
const fronts = {
  A: { at: [-119.3, -24.08], out: unit(9.58, -32.94) }, B: { at: [-142.86, -1.5], out: unit(-32.88, 3.28) },
  C: { at: [-120.9, 8.69], out: unit(0.58, 27.57) }, D: { at: [132.28, 14.6], out: [1, 0] },
};
// `ground` is the street before the door. The way slopes to it over the last steps.
const doorOf = (name, street, ground) => {
  const { at, out } = fronts[name];
  return {
    name, street, ground, half: 1.2, height: 2.4, thick, y: Math.min(street, ground), front: [-out[1], out[0]],
    at: (t, deep) => [at[0] - out[1] * t - out[0] * deep, at[1] + out[0] * t - out[1] * deep],
    // How far somebody is behind the front, and along it from the middle of the door.
    from: (u, w) => [(at[0] - u) * out[0] + (at[1] - w) * out[1], (at[0] - u) * out[1] + (w - at[1]) * out[0]],
  };
};
export const doors = [doorOf("D", levels.east, 10.26), doorOf("A", levels.west, 16.51), doorOf("B", levels.west, 16.62), doorOf("C", levels.west, 16.88)];
// Where the inner side of a front is at a given u or w.
const [, A, B, C] = doors;
const within = (door, k, v) => { const [p, q] = [door.at(0, thick), door.at(1, thick)]; return p[1 - k] + (q[1 - k] - p[1 - k]) * (v - p[k]) / (q[k] - p[k]); };

// Rooms: four corners, from the north-west one with the sun, floor and height. `open` are
// [side, from, to, top] in u or w, side 0 the north, and `doors` their names by side.
const box = (a, b, n, s) => [[a, n], [b, n], [b, s], [a, s]];
const hall = { a: -124, b: -116.5 }, wing = { n: -3.7, s: 0.8 }, lift = { n: -4.7, s: -0.8 };
export const rooms = [
  { name: "gate", points: box(103.5, 132.28 - thick, 11.4, 18.6), floor: levels.east, high: 3.4, doors: { 1: "D" }, open: [[3, 11.4, 18.6]] },
  { name: "round", points: box(88, 103.5, 8, 23.5), floor: levels.east, high: 5.4, open: [[1, 11.4, 18.6, 3.4], [3, 8, 14.5, 3.4]] },
  { name: "foyer", points: box(east.from, 88, -14.5, 14.5), floor: levels.east, high: 3.4, open: [[1, 8, 14.5], [3, shaft.north, shaft.south]] },
  { name: "hall", points: [[hall.a, within(A, 0, hall.a)], [hall.b, within(A, 0, hall.b)], [hall.b, within(C, 0, hall.b)], [hall.a, within(C, 0, hall.a)]], floor: levels.west, high: 3.4, doors: { 0: "A", 2: "C" }, open: [[1, shaft.north, shaft.south], [1, lift.n, lift.s], [3, wing.n, wing.s]] },
  { name: "wing", points: [[within(B, 1, wing.n), wing.n], [hall.a, wing.n], [hall.a, wing.s], [within(B, 1, wing.s), wing.s]], floor: levels.west, high: 3.4, doors: { 3: "B" }, open: [[1, wing.n, wing.s]] },
  { name: "head", points: box(hall.b, -west.from, shaft.north, shaft.south), floor: levels.west, high: 3.4, open: [[1, shaft.north, shaft.south], [3, shaft.north, shaft.south]] },
  { name: "lifts", points: box(hall.b, -92.5, lift.n, lift.s), floor: levels.west, high: 3.4, open: [[3, lift.n, lift.s]], leaves: [-96.3, -94.2] },
];
export const roomOf = (name) => rooms.find((one) => one.name === name);

// Where a walker's middle may be, with the floor there. They overlap at every opening.
const room = 0.36, areas = [];
const add = (holds, floor, ceiling, carry) => areas.push({ holds, floor: typeof floor === "number" ? () => floor : floor, ceiling, carry });
const inside = (a, b, n, s) => (u, w) => u >= a && u <= b && w >= n && w <= s;
for (const { points, floor, high, open } of rooms) {
  const sides = points.map((p, i) => { const q = points[(i + 1) % 4], [a, b] = unit(q[0] - p[0], q[1] - p[1]); return (u, w) => a * (w - p[1]) - b * (u - p[0]); });
  add((u, w) => sides.every((deep) => deep(u, w) > room), floor, floor + high);
  // Through its openings to the next room. All of them lie in walls along w.
  for (const [side, n, s, top = high] of open) { const u = points[side][0]; add(inside(u - 0.5, u + 0.5, n + room, s - room), floor, floor + top); }
}
for (const [k, f] of [[1, east], [-1, west]]) {
  const beside = 0.8;
  for (const { w, way } of f.lanes) add((u, v) => k * u > f.to - 0.9 && k * u < f.from + 0.9 && Math.abs(k * v - w) < f.half - 0.2, (u) => f.height(k * u), Infinity, { from: k * f.from, to: k * f.to, speed: -k * way * f.speed });
  const strip = (a, b, floor, ceiling) => add((u, v) => k * u > a && k * u < b && v > shaft.north + room && v < shaft.south - room, floor, ceiling);
  strip(f.from + beside, f.from + 1, f.high, f.high + 3.4);
  // The foot of the shaft, and out of the open side of its house onto the platform.
  const at = k > 0 ? front.east : -front.west;
  strip(at - 1.3, f.to - beside, platform, platform + front.height);
}
// The survey keeps a walker up to 3.5 m from a house, so the way begins before that.
const approach = 4.6;
for (const door of doors) {
  const { street, ground, half, height } = door;
  add((u, w) => { const [deep, side] = door.from(u, w); return deep > -approach && deep < 1.2 && Math.abs(side) < half - 0.3; }, (u, w) => {
    const t = Math.max(0, Math.min(1, 1 + door.from(u, w)[0] / 2));
    return ground + (street - ground) * t;
  }, street + height);
}

// Where somebody on the way is, or nothing. `inside` is past a door.
export function find(plan, x, z, eye) {
  const [u, w] = plan.toLocal(x, z);
  let floor = -Infinity, best;
  for (const area of areas) {
    if (!area.holds(u, w)) continue;
    const y = area.floor(u, w);
    if (y > floor && stands(y, eye)) { floor = y; best = area; }
  }
  if (!best) return;
  const out = doors.some((door) => { const [deep, side] = door.from(u, w); return deep <= 0 && deep > -5 && Math.abs(side) < 2; });
  return { u, w, floor, ceiling: best.ceiling, carry: best.carry, inside: !out };
}
export function wayRoom(plan) {
  const [ax, az] = plan.toWorld(1, 0), [ox, oz] = plan.toWorld(0, 0);
  const ends = [-150, 139].flatMap((u) => [-32, 25].map((w) => plan.toWorld(u, w))), xs = ends.map((p) => p[0]), zs = ends.map((p) => p[1]);
  return {
    box: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], deep: true,
    floor: (x, z, eye) => find(plan, x, z, eye)?.floor ?? -Infinity,
    ceiling(x, z, eye) { const at = find(plan, x, z, eye); return at ? Math.min(at.ceiling - 0.2, at.floor + 2.3) : -Infinity; },
    carry(x, z, eye) {
      const at = find(plan, x, z, eye), belt = at?.carry;
      if (!belt || (at.u - belt.from) * (at.u - belt.to) > 0) return;
      return [(ax - ox) * belt.speed, (az - oz) * belt.speed];
    },
  };
}
// The middle of the ways, from the street to the platform and up again, for tests and for
// the people on them.
const [D] = doors, before = -3.5, sill = 1;
export const routes = {
  east: [D.at(0, before), D.at(0, sill), [104.5, 14.6], [96, 12.4], [87, 10], [83.5, 0], [82, -12.1], [78, -12.1], [32.2, -12.1], [28, -11.6]],
  eastUp: [[28, -9.8], [78, -9.8], [82, -9.8], [84.5, 0], [87, 11], [96, 14], [104.5, 15.2], D.at(0, sill), D.at(0, before)],
  west: [A.at(0, before), A.at(0, sill), [-120.2, -14], [-118.5, -7], [-114, -6.4], [-106, -6.4], [-50, -6.4], [-45, -6.9]],
  westUp: [[-45, -8.5], [-106, -8.5], [-114, -8.5], [-119, -5], [-122, -1.5], [-126, -1.5], B.at(0, sill), B.at(0, before)],
  south: [C.at(0, before), C.at(0, sill), [-120.6, 2], [-118.5, -2.8], [-112, -2.8], [-95.3, -2.8]],
};
