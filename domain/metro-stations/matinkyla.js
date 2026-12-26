import { box, unit } from "../deep-ways.js";

// The western entrances D and E share one room in the street. From there three escalators go
// down one after the other, with a passage and a corner between them.
const down = 1, up = -1, street = 8.93, passage = -1, corner = -13.85, high = 3.6;
const D = { at: [-155.8, -25.7], out: [-1, 0], street, ground: 8.94 }, E = { at: [-151.5, -13.1], out: unit(0, 1), street, ground: 8.89 };
const three = (w) => [{ w: w + 2.3, way: down }, { w, way: up }, { w: w - 2.3, way: up }];
const north = -29.2, south = -21.6, middle = -25.4;
const first = { from: -146.5, to: -127.3, high: street, low: passage, front: -125.9, turned: true, north, south, lanes: three(middle) };
const second = { from: -105.5, to: -81.2, high: passage, low: corner, front: -79.8, turned: true, north, south, lanes: three(middle) };
const third = { from: -70.4, to: -48.7, high: corner, front: -42.7, turned: true, north: -1.3, south: 5.9, lanes: three(2.3) };
export const matinkyla = {
  name: "Matinkylä", swedish: "Mattby", file: "matinkyla", level: -25.2,
  site: { x: -11078.05292, z: 1633.95078, yaw: 0.4085074 },
  sources: {
    mapped: "OpenStreetMap: platform way 490072431, escalators 846354150, 846354147 and 846354142, the ways between them 846354149 and 846354146, entrances D and E, nodes 7896284964 and 7883434396",
    estimated: "all heights: from the mapped length of the three escalators at 30 degrees, 9.9 m, 12.9 m and 11.4 m, counted from our ground at the doors. The width of all rooms, three steps abreast, which of them run down",
    pictures: "Wikimedia Commons, Category:Matinkylä metro station, 2017 to 2026, CC BY-SA 4.0: a vault of white folded sheets over black walls, passages of pale stone, dark ceilings, a red band over the platform",
    left: "the eastern end: entrances A, B and C lead through the shopping centre, whose rooms we do not have. Its opening in the hall is a wall here. Lifts",
  },
  hall: {
    within: 1.7, past: { side: 0.25 }, ends: { west: -42.7, east: 42.7 }, edge: 1.65, beyond: 2.95, vault: { spring: 3.2, rise: 3.6, of: "folded" },
    lined: { of: "ribbed", pitch: 5.6, low: 4.8, each: 5, glow: 2.6 },
    paint: { rock: [0.05, 0.05, 0.055], wall: [0.07, 0.07, 0.075], folded: [0.74, 0.74, 0.72], ribbed: [0.66, 0.66, 0.65], stone: [0.50, 0.50, 0.48], floor: [0.68, 0.67, 0.64] },
    benches: [-30, -16, -2, 12, 26].map((u) => ({ u, w: 0, long: 2.4, deep: 0.55 })), folk: [14, 20],
  },
  way: {
    paint: { steel: [0.60, 0.60, 0.59], tread: [0.32, 0.32, 0.31], wall: [0.56, 0.55, 0.52], vault: [0.56, 0.56, 0.54], floor: [0.56, 0.54, 0.49], ceiling: [0.20, 0.20, 0.20], column: [0.62, 0.62, 0.60] },
    shafts: [first, second, third], doors: { D, E },
    rooms: [
      { points: box(-155.45, first.from, -29.6, -13.45), floor: street, high, doors: { 3: "D", 2: "E" }, open: [[1, north, south, 3.4]] },
      { points: box(first.front, second.from, -29.6, -21.2), floor: passage, high, open: [[3, north, south, 2.9], [1, north, south, 3.4]] },
      { points: box(second.front, third.from, -29.6, 6.3), floor: corner, high, open: [[3, north, south, 2.9], [1, third.north, third.south, 3.4]] },
    ],
    signs: [{ at: [-155.37, -16.5, street], way: -1 }],
  },
};
