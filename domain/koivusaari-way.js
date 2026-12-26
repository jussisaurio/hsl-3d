import { box, headroom, layWay } from "./deep-ways.js";

// The way between the street and the platform of Koivusaari, in the metres of its hall
// (domain/station-halls.js): u along the platform towards the east of the line, w to the
// right of that, heights over the sea. Most of the station lies under the sea.
//
// Mapped (OpenStreetMap, 25 December 2026): entrance A (node 4107592801), the way from it
// round the head of the escalators (489577770), these as one line (489577771), and two
// inclined lifts beside them (489577772, 489577773). Published: the escalators rise 33.5 m
// (Finnish Wikipedia).
//
// Seen in pictures (tasks/koivusaari.md): three escalators beside each other between walls of
// concrete, a ticket hall with a floor of dark stone and round columns.
//
// Our estimate: which escalator runs down, all other heights, how wide everything is,
// materials and lamps. At thirty degrees 33.5 m need 60 m, 41 are mapped. Ours begin at the
// top where the mapped line does, and end in a house on the platform, 19 m further on. They
// lie 4 m south of the mapped line, in the middle of the platform, or its northern
// side would be too narrow to pass. Door A stands in the southern front of our house, 1.4 m
// west of the mapped point, which is its corner.
//
// Not built: the inclined lifts, the glass front, the stairs to the upper floor and that
// floor itself, and the second door (node 5155425528), which leads there.
const down = 1, up = -1, street = 1;
export const levels = { street, platform: -32.5 };
const shaft = { from: 90, to: 29.9, high: street, front: 28.5, north: -4.1, south: 4.1, steel: 2.4, lanes: [{ w: -2.3, way: down }, { w: 0, way: up }, { w: 2.3, way: up }] };
const doors = { A: { at: [84.5, 10.12], out: [0, 1], street, ground: 0.9 } }, east = 97.5, parting = 4.5;
export const koivusaari = layWay({
  site: { x: -4712.65574, z: 1196.04865, yaw: -0.3309677 },
  paint: { steel: [0.72, 0.71, 0.68], tread: [0.34, 0.34, 0.33], wall: [0.52, 0.52, 0.51], vault: [0.44, 0.44, 0.44], floor: [0.36, 0.35, 0.34], column: [0.52, 0.42, 0.30], ceiling: [0.40, 0.40, 0.40] },
  platform: levels.platform, shafts: [shaft], doors,
  rooms: [
    { points: box(shaft.from, east, shaft.north, parting), floor: street, high: 4.2, open: [[2, shaft.from, east, 4.2], [3, shaft.north, shaft.south, headroom]] },
    { points: box(83.1, east, parting, 9.77), floor: street, high: 4.2, doors: { 2: "A" }, open: [[0, shaft.from, east, 4.2]], columns: [[89.6, 9], [94, 9]] },
  ],
  signs: [{ at: [shaft.from + 7.42, -2.4, street], way: 1 }],
});
