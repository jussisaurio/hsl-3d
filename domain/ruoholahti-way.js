import { behind, box, headroom, layWay, unit } from "./deep-ways.js";

// The way between the street and the platform of Ruoholahti, in the metres of its hall
// (domain/station-halls.js): u along the platform towards the east of the line, w to the
// right of that, heights over the sea.
//
// Mapped (OpenStreetMap, 25 December 2026): the doors A and B (nodes 2399857026 and
// 4734044267) in the western front of the house over the station, the way from them to the
// escalators (35744451), these as one line (35744435), a lift (node 1461895833), and a
// house round their foot, which the outlines of the platform leave free (132880861, 559501548).
// Published: the platform lies 26 m under the street (Finnish Wikipedia).
//
// Seen in pictures (tasks/ruoholahti.md): three escalators beside each other, bare sprayed
// rock over them with blue arches and rows of lamps across, a ticket hall with white tiles
// under a dark ceiling, with windows to the north and the lift on its southern side.
//
// Our estimate: which escalator runs down, all heights but that of the platform, how wide
// everything is, materials and lamps. The escalators are mapped 58.8 m long. At thirty
// degrees our heights need 46.7 m, so they end 12 m before the mapped foot, and a passage
// leads on through the house. They lie 1.5 m south of the mapped line, in the middle of it.
//
// Not built: the lift on the platform, gates and machines for tickets, and the pattern of
// tiles on the end walls, which is a work of art.
const down = 1, up = -1, street = 3.85;
export const levels = { street, platform: -21.9 };
const shaft = { from: -69.6, to: -22.9, high: street, front: -6.4, north: -4.6, south: 3.6, turned: true, arched: true, lanes: [{ w: -2.8, way: up }, { w: -0.5, way: up }, { w: 1.8, way: down }] };
// The front of our house, which stands a hand's breadth out of the right angle.
const out = unit(-17.65, -0.08);
const front = (w) => [-82.2 - (w + 3.15) * out[1] / out[0], w];
const doors = { A: { at: front(-3.15), out, street, ground: 3.74 }, B: { at: front(4.15), out, street, ground: 3.82 } };
const hall = { n: shaft.north, s: 8 }, lift = { n: 4.4, s: 7.2 };
export const ruoholahti = layWay({
  site: { x: -1288.5647, z: 1236.8028, yaw: 0.0736102 },
  paint: { wall: [0.74, 0.74, 0.71], rock: [0.52, 0.47, 0.40], brown: [0.05, 0.10, 0.34], column: [0.46, 0.46, 0.46], floor: [0.40, 0.39, 0.38] },
  platform: levels.platform, shafts: [shaft], doors,
  rooms: [
    { points: [[behind(doors.A, 1, hall.n), hall.n], [shaft.from, hall.n], [shaft.from, hall.s], [behind(doors.A, 1, hall.s), hall.s]], floor: street, high: 4, doors: { 3: ["A", "B"] }, open: [[1, shaft.north, shaft.south, headroom], [1, lift.n, lift.s, headroom]], columns: [[-79, 6.4], [-74.4, 6.4]], shops: [0], roof: "dark" },
    { points: box(shaft.from, -62.9, lift.n, lift.s), floor: street, high: headroom, open: [[3, lift.n, lift.s]], leaves: [-64.3] },
  ],
  signs: [{ at: [-81.8, 2.9, street], way: -1 }],
});
