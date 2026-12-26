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
};
const { A, B, C } = doors, hall = { a: -124, b: -116.5 }, wing = { n: -3.7, s: 0.8 }, lift = { n: 4.5, s: 8.2 };
// Round the barrel over the eastern escalators: its back sinks into the floor before `back`.
const foyer = { back: 70.6, west: 64, n: -14.5, s: 14.5, high: 5 }, tube = east.barrel.half;
export const kamppi = layWay({
  // Where the hall lies in the city, as its rails give it. The doors in the street stand
  // there before the rails are loaded.
  site: { x: -387.9517, z: 587.9472, yaw: 0.597664 },
  paint: { ceiling: [0.62, 0.62, 0.60], brown: [0.50, 0.52, 0.13], floor: [0.60, 0.59, 0.57] },
  platform: levels.platform, shafts: [east, west], doors,
  // `shops` are bare fronts on the two long sides, `leaves` those of lifts in the south.
  // `plain` walls have no panels. The sides in `bare` have no wall. Nobody walks in what is `shut`.
  rooms: [
    { points: box(103.5, 131.93, 11.4, 18.6), floor: narrow, high, doors: { 1: "D" }, open: [[3, 11.4, 18.6]], plain: true, shops: true },
    { points: box(88, 103.5, 8, 23.5), floor: narrow, high: 5.4, open: [[1, 11.4, 18.6, high], [3, 8, 14.5, high]], columns: [90.6, 100.9].flatMap((u) => [[u, 10.6], [u, 20.9]]), plain: true },
    { points: box(east.from, 88, foyer.n, foyer.s), floor: narrow, high: foyer.high, open: [[1, 8, 14.5, high], [3, foyer.n, -tube], [3, tube, foyer.s], [3, shaft.north, shaft.south, 2.4]], bare: [3], plain: true, shops: true },
    { points: box(foyer.back, east.from, foyer.n, -tube), floor: narrow, high: foyer.high, open: [[1, foyer.n, -tube], [3, foyer.n, -tube]], bare: [1, 2, 3], plain: true, shops: true },
    { points: box(foyer.back, east.from, tube, foyer.s), floor: narrow, high: foyer.high, open: [[1, tube, foyer.s], [3, tube, foyer.s]], bare: [0, 1, 3], plain: true, shops: true },
    { points: box(foyer.back, east.from, -tube, tube), floor: narrow, high: foyer.high, open: [], bare: [0, 1, 2, 3], shut: true },
    { points: box(foyer.west, foyer.back, foyer.n, foyer.s), floor: narrow, high: foyer.high, open: [[1, foyer.n, -tube], [1, tube, foyer.s]], bare: [1], plain: true, shops: true },
    { points: [[hall.a, behind(A, 0, hall.a)], [hall.b, behind(A, 0, hall.b)], [hall.b, behind(C, 0, hall.b)], [hall.a, behind(C, 0, hall.a)]], floor: wide, high, doors: { 0: "A", 2: "C" }, open: [[1, shaft.north, shaft.south], [1, lift.n, lift.s], [3, wing.n, wing.s]], columns: [[-122.6, -19], [-122.6, -13.2], [-122.6, 4.6]], dark: true },
    { points: [[behind(B, 1, wing.n), wing.n], [hall.a, wing.n], [hall.a, wing.s], [behind(B, 1, wing.s), wing.s]], floor: wide, high, doors: { 3: "B" }, open: [[1, wing.n, wing.s]], dark: true },
    { points: box(hall.b, west.from, shaft.north, shaft.south), floor: wide, high, open: [[1, shaft.north, shaft.south], [3, shaft.north, shaft.south]], dark: true },
    { points: box(hall.b, -92.5, lift.n, lift.s), floor: wide, high, open: [[3, lift.n, lift.s]], leaves: [-96.3, -94.2], dark: true },
  ],
  // The name of the station before whoever comes up: a corner and which way it is read.
  signs: [{ at: [87.92, -2.4, narrow], way: 1 }, { at: [-123.92, -5.4, wide], way: -1 }],
});
const [D, doorA, doorB, doorC] = kamppi.doors, before = -3.5, sill = 1;
export const routes = {
  east: [D.at(0, before), D.at(0, sill), [104.5, 14.6], [96, 13.2], [89.5, 12], [86, 9.5], [83, 2], [82, -2.9], [78, -2.9], [32.2, -2.9], [28, -2.6]],
  eastUp: [[28, -0.6], [78, -0.6], [82, -0.6], [86.4, 8], [88.5, 12.8], [96, 14], [104.5, 15.2], D.at(0, sill), D.at(0, before)],
  west: [doorA.at(0, before), doorA.at(0, sill), [-120.2, -14], [-118.5, 0], [-114, 2.8], [-106, 2.8], [-50, 2.8], [-45, 2.5]],
  westUp: [[-45, 0.7], [-106, 0.7], [-114, 0.7], [-119, -0.4], [-122, -1.5], [-126, -1.5], doorB.at(0, sill), doorB.at(0, before)],
  south: [doorC.at(0, before), doorC.at(0, sill), [-120.6, 6.3], [-112, 6.3], [-95.3, 6.3]],
  round: [[86, 9.5], [82, 9.5], [67.5, 9.5], [67.5, -9.5], [84, -9.5], [84, 5]],
};
