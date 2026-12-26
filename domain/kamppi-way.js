import { behind, box, headroom, layWay, unit } from "./deep-ways.js";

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
// each end, of which one runs down and two run up, and in the west new ones under a pale,
// wavy ceiling that is lit from below (Kaupunkiliikenne, October 2026).
//
// The terminal of the long-distance buses, level -1: mapped are its outline (way 1570494553),
// all gates (1570494515 to 1570494552), an escalator down from beside the way to the metro
// (23654333) and one up to a corridor (288282371, 288282370) that ends at the front of our
// house. Its floor at 4 m is our estimate. The first escalator begins 1.9 m further east
// than mapped, behind the wall of the round hall. The map does not say how many run beside
// each other: ours are two, one down and one up. Doors at the gates stay shut.
//
// Our estimate: which escalator runs down, all other heights, how wide everything is,
// materials and lamps. In the west heights and map agree: 31.7 m need 54.9 m, 56.6 are
// mapped. In the east they do not: 25.3 m need 43.8 m, 33.4 are mapped, and as one line for
// all three. Ours begin where the mapped line does and reach 12 m further below. Both lie
// 9.2 m south of the mapped lines, in the middle of the platform, as pictures show them.
//
// Not built: the lifts, whose doors stay shut, the floors of the centre above, and the
// fronts of its shops, which are bare here. In the ticket hall hangs a work of art, and
// another one in the shaft. Both are protected and left out.
const down = 1, up = -1, narrow = 10.3, wide = 16.7, high = headroom;
export const levels = { east: narrow, west: wide, platform: -15 };
// The pictures show the shafts in the middle of the platform, see tasks/kamppi.md.
const shaft = { north: -4.1, south: 4.1 }, east = { ...shaft, from: 79.3, to: 33.4, high: narrow, front: 31.6, barrel: { half: 4.9, high: 4.2 }, lanes: [{ w: -2.9, way: down }, { w: -0.6, way: up }, { w: 1.7, way: up }] };
const west = { ...shaft, from: -107.8, to: -51.2, high: wide, front: -49.4, turned: true, dark: true, lanes: [{ w: -1.6, way: up }, { w: 0.7, way: up }, { w: 2.8, way: down }] };
// The fronts of our houses at the doors.
const doors = {
  D: { at: [132.28, 14.6], out: [1, 0], street: narrow, ground: 10.26 }, A: { at: [-119.3, -24.08], out: unit(9.58, -32.94), street: wide, ground: 16.51 },
  B: { at: [-142.86, -1.5], out: unit(-32.88, 3.28), street: wide, ground: 16.62 }, C: { at: [-120.9, 8.69], out: unit(0.58, 27.57), street: wide, ground: 16.88 },
  // Into the terminal. The map gives it no letter.
  bus: { at: [155.76, -11.5], out: [1, 0], street: 11, ground: 10.97, quiet: true },
};
// The terminal of the long-distance buses under the square, see below.
const terminal = { floor: 4, low: 3.4, high: 5.2, west: 20, wide: 42.5, east: 146, n: -18.9, mid: [-15, -8.6], s: -5.1 };
const lid = terminal.floor + terminal.high, lobby = { west: 150.9, n: -14.3, s: -9.1, high: 3.2, floor: 11 };
const inward = { from: 88, to: 101.2, high: narrow, low: terminal.floor, turned: true, roof: high, lid, lanes: [{ w: -12.85, way: up }, { w: -11.35, way: down }] };
const outward = { from: lobby.west, to: 136.5, high: lobby.floor, low: terminal.floor, roof: 3, lid, past: terminal.east, lanes: [{ w: -12.35, way: down }, { w: -10.85, way: up }] };
const beside = ({ lanes }) => [Math.min(...lanes.map(({ w }) => w)) - 0.74, Math.max(...lanes.map(({ w }) => w)) + 0.74];
// Every gate as mapped.
const gates = { north: [21.2, 25.2, ...Array.from({ length: 15 }, (_, i) => 31.2 + 6 * i)], south: Array.from({ length: 17 }, (_, i) => 48.1 + 6 * i) };
const { A, B, C } = doors, hall = { a: -124, b: -116.5 }, wing = { n: -3.7, s: 0.8 }, lift = { n: 4.5, s: 7.6 };
// Round the barrel over the eastern escalators: its back sinks into the floor before `back`.
const foyer = { back: 70.6, west: 66.5, n: -14.5, s: 14.5, high: 5 }, tube = east.barrel.half;
export const kamppi = layWay({
  // Where the hall lies in the city, as its rails give it. The doors in the street stand
  // there before the rails are loaded.
  site: { x: -387.9517, z: 587.9472, yaw: 0.597664 },
  paint: { ceiling: [0.62, 0.62, 0.60], brown: [0.50, 0.52, 0.13], floor: [0.60, 0.59, 0.57] },
  platform: levels.platform, shafts: [east, west], stairs: [inward, outward], doors,
  // `shops` are bare fronts on the two long sides, `leaves` those of lifts in the south.
  // `plain` walls have no panels. The sides in `bare` have no wall. Nobody walks in what is `shut`.
  rooms: [
    { points: box(103.5, 131.93, 11.4, 18.6), floor: narrow, high, doors: { 1: "D" }, open: [[3, 11.4, 18.6]], plain: true, shops: true },
    { points: box(88, 103.5, 8, 23.5), floor: narrow, high: 5.4, open: [[1, 11.4, 18.6, high], [3, 8, 14.5, high]], columns: [90.6, 100.9].flatMap((u) => [[u, 10.6], [u, 20.9]]), plain: true },
    { points: box(east.from, 88, foyer.n, foyer.s), floor: narrow, high: foyer.high, open: [[1, 8, 14.5, high], [1, ...beside(inward), high], [3, foyer.n, -tube], [3, tube, foyer.s], [3, shaft.north, shaft.south, 2.4]], bare: [3], plain: true, shops: true },
    { points: box(foyer.back, east.from, foyer.n, -tube), floor: narrow, high: foyer.high, open: [[1, foyer.n, -tube], [3, foyer.n, -tube]], bare: [1, 2, 3], plain: true, shops: true },
    { points: box(foyer.back, east.from, tube, foyer.s), floor: narrow, high: foyer.high, open: [[1, tube, foyer.s], [3, tube, foyer.s]], bare: [0, 1, 3], plain: true, shops: true },
    { points: box(foyer.back, east.from, -tube, tube), floor: narrow, high: foyer.high, open: [], bare: [0, 1, 2, 3], shut: true },
    { points: box(foyer.west, foyer.back, foyer.n, foyer.s), floor: narrow, high: foyer.high, open: [[1, foyer.n, -tube], [1, tube, foyer.s]], bare: [1], plain: true, shops: true },
    { points: [[hall.a, behind(A, 0, hall.a)], [hall.b, behind(A, 0, hall.b)], [hall.b, behind(C, 0, hall.b)], [hall.a, behind(C, 0, hall.a)]], floor: wide, high, doors: { 0: "A", 2: "C" }, open: [[1, shaft.north, shaft.south], [1, lift.n, lift.s], [3, wing.n, wing.s]], columns: [[-122.6, -19], [-122.6, -13.2], [-122.6, 4.6]], dark: true },
    { points: [[behind(B, 1, wing.n), wing.n], [hall.a, wing.n], [hall.a, wing.s], [behind(B, 1, wing.s), wing.s]], floor: wide, high, doors: { 3: "B" }, open: [[1, wing.n, wing.s]], dark: true },
    { points: box(hall.b, west.from, shaft.north, shaft.south), floor: wide, high, open: [[1, shaft.north, shaft.south], [3, shaft.north, shaft.south]], dark: true },
    { points: box(hall.b, -108.4, lift.n, lift.s), floor: wide, high, open: [[3, lift.n, lift.s]], leaves: [-112.4, -110.2], dark: true },
    { points: box(terminal.west, terminal.east, terminal.n, terminal.mid[0]), floor: terminal.floor, high: terminal.low, open: [[2, terminal.wide, terminal.east]], gates: { 0: gates.north }, dark: true, roof: "dark" },
    { points: box(terminal.wide, terminal.east, ...terminal.mid), floor: terminal.floor, high: terminal.high, open: [[0, terminal.wide, terminal.east, terminal.low], [2, terminal.wide, terminal.east, terminal.low], [1, ...beside(outward)]], columns: [51, 69, 111, 126].map((u) => [u, -11.8, 0.95]), plain: true, roof: "vault", ground: "stone" },
    { points: box(terminal.wide, terminal.east, terminal.mid[1], terminal.s), floor: terminal.floor, high: terminal.low, open: [[0, terminal.wide, terminal.east]], gates: { 2: gates.south }, dark: true, roof: "dark" },
    { points: box(lobby.west, 155.41, lobby.n, lobby.s), floor: lobby.floor, high: lobby.high, power: 1.8, doors: { 1: "bus" }, open: [[3, ...beside(outward), 3]], plain: true },
  ],
  // The name of the station before whoever comes up: a corner and which way it is read.
  signs: [{ at: [87.92, -2.4, narrow], way: 1 }, { at: [-123.92, -5.4, wide], way: -1 }],
});
