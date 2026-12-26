import { behind, box, headroom, layWay, unit } from "./deep-ways.js";

// The way between the street and the platform of Lauttasaari at its eastern end, in the
// metres of its hall (domain/station-halls.js): u along the platform towards the east of the
// line, w to the right of that, heights over the sea.
//
// Mapped (OpenStreetMap, 25 December 2026): the main entrance B (node 4709018766) in the
// western front of the shopping centre, the way from there to the escalators (489587007),
// these as one line (489587018), and two inclined lifts beside them (489587014, 489587015).
// Published: three escalators and two inclined lifts at each end (Finnish Wikipedia).
//
// Our estimate: that the platform lies 25 m under the sea. No depth is published, but at
// thirty degrees the mapped lengths of the escalators put it there from both ends: 55 m for
// the 30 m below door B, and 25 and 27 m, one after the other, for the 28 m below door A.
// Also which escalator runs down, how wide everything is, materials and lamps. The shaft
// lies 1.6 m north of the mapped line, or its wall would stand in the tunnel of the trains.
//
// Not built: the lifts, the floors of the shopping centre, the works of art in the shaft and
// under the ceiling of the hall, and the western end. Its upper escalator runs askew to the
// platform, which the steps of domain/deep-ways.js cannot do. There it is shut.
const down = 1, up = -1, street = 5.35;
export const levels = { street, platform: -25 };
const shaft = { from: 115.8, to: 61.2, high: street, front: 60.7, north: -1.9, south: 6.3, steel: 2.4, lanes: [{ w: -0.1, way: down }, { w: 2.2, way: up }, { w: 4.5, way: up }] };
const doors = { B: { at: [114.79, -12.1], out: unit(-7.91, -1.75), street, ground: 5.31 } }, east = 121.5, parting = -8.6, north = -15;
export const lauttasaari = layWay({
  site: { x: -3350.04672, z: 1659.60629, yaw: 0.3601424 },
  paint: { steel: [0.72, 0.71, 0.68], tread: [0.34, 0.34, 0.33], wall: [0.30, 0.31, 0.33], vault: [0.46, 0.46, 0.46], floor: [0.50, 0.50, 0.48], ceiling: [0.30, 0.30, 0.31] },
  platform: levels.platform, shafts: [shaft], doors,
  rooms: [
    { points: box(shaft.from, east, parting, 7.5), floor: street, high: 4.2, power: 1.4, open: [[0, shaft.from, east, 3.6], [3, shaft.north, shaft.south, headroom]] },
    { points: [[behind(doors.B, 1, north), north], [east, north], [east, parting], [behind(doors.B, 1, parting), parting]], floor: street, high: 3.6, power: 1.4, doors: { 3: "B" }, open: [[2, shaft.from, east, 3.6]] },
  ],
  signs: [{ at: [east - 0.08, 0.6, street], way: 1 }],
});
