import { behind, box, layWay, unit } from "./deep-ways.js";

// The two ways between the street and the platform of Puotila, in the metres of its hall
// (domain/station-halls.js): u along the platform towards the east of the line, w to the
// right of that, heights over the sea. It lies in a covered cutting, one floor down.
//
// Mapped (OpenStreetMap, 25 December 2026): the doors A "Puotilan metrotori" in the east and
// B "Vanhanlinnantie" in the west (nodes 559697857 and 418035072), the ways from them, in the
// east an escalator that runs up (515794556) and stairs beside it (515794558), in the west
// stairs (35738987), and a lift at both ends (nodes 3215374588 and 3215374589).
// Published: two escalators, two lifts and two entrances (Finnish Wikipedia).
//
// Seen in pictures (tasks/puotila.md): at the foot stairs on the left, a lift of glass in the
// middle and an escalator on the right, dark ceilings, walls of brown panels and pink granite.
//
// Our estimate: that the second escalator is the western one and runs up as well, how wide
// everything is, materials and lamps, and the height of the platform. The eastern stairs are
// mapped 7.9 m long. Our 5 m need 8.7 m at thirty degrees, and higher up the hall would come
// out of the ground between the two doors.
//
// Not built: the lifts, the windows under the roofs, and the art on the walls.
const up = -1, east = 6.93, west = 7.69, platform = 1.9, high = 3.6;
export const levels = { east, west, platform };
const ends = [{ front: 73.2, w: -0.7, half: 2.6 }, { front: -73.4, west: true, w: 0.7, half: 2.6 }];
const lid = platform + 3.05, reveal = 0.16;
const inEast = { from: 87.8, to: 77.6, high: east, low: platform, roof: high, lid, lanes: [{ w: 1, way: up }, { w: -1 }, { w: -2.4 }] };
const inWest = { from: -93.5, to: -82, high: west, low: platform, turned: true, roof: high, lid, lanes: [{ w: -1, way: up }, { w: 1 }, { w: 2.4 }] };
const beside = ({ lanes }) => [Math.min(...lanes.map(({ w }) => w)) - 0.74, Math.max(...lanes.map(({ w }) => w)) + 0.74];
const doors = {
  A: { at: [93.3, 10.03], out: unit(-0.43, 18.35), street: east, ground: 6.92 },
  B: { at: [-103.96, 0], out: unit(-7.51, -0.14), street: west, ground: 7.69 },
}, { A, B } = doors, back = 98.8, side = { n: -2.95, s: 3.85 };
// The room at the foot, from the end of the hall to behind the stairs.
const foot = (stair, end, k) => {
  const [n, s] = beside(stair), a = end.front + k * reveal, b = stair.from + k * 0.4;
  return { points: box(Math.min(a, b), Math.max(a, b), n - 0.3, s + 0.3), floor: platform, high: lid - platform, open: [[k > 0 ? 3 : 1, end.w - end.half, end.w + end.half, 2.9]], power: 1.3 };
};
export const puotila = layWay({
  site: { x: 8533.3822, z: -4497.1504, yaw: -0.139307 },
  paint: { wall: [0.52, 0.44, 0.39], ceiling: [0.12, 0.115, 0.11], floor: [0.62, 0.54, 0.45], column: [0.50, 0.41, 0.35], vault: [0.16, 0.155, 0.15], steel: [0.66, 0.65, 0.63], stone: [0.52, 0.51, 0.49] },
  platform, ends, stairs: [inEast, inWest], doors,
  rooms: [
    foot(inEast, ends[0], 1), foot(inWest, ends[1], -1),
    { points: [[inEast.from, -7.8], [back, -7.8], [back, behind(A, 0, back)], [inEast.from, behind(A, 0, inEast.from)]], floor: east, high, doors: { 2: "A" }, open: [[3, ...beside(inEast), high]], power: 1.6 },
    { points: [[behind(B, 1, side.n), side.n], [inWest.from, side.n], [inWest.from, side.s], [behind(B, 1, side.s), side.s]], floor: west, high, doors: { 3: "B" }, open: [[1, ...beside(inWest), high]], power: 1.6 },
  ],
  // The name of the station before whoever comes up.
  signs: [{ at: [back - 0.08, -3.1, east], way: 1 }],
});
