import { box, layWay } from "./deep-ways.js";
import { lay } from "./short-ways.js";
import { frameAt, planAt } from "./turned-frame.js";

// The way between the street and the corridor that joins the two platforms of Helsingin
// yliopisto (crossings.js), by exit E. In metres of its own: u up the long escalators, w to the right
// of that, heights over the sea.
//
// Mapped (OpenStreetMap, 26 December 2026): the long escalator (way 35744433) with an inclined lift
// beside it (465145489), the corridor that leads back over it (300629899, 300629900, 300629897), two
// flights of stairs round a corner (300629901) and the door in the house (node 1110723793).
//
// Our estimate: every height, all widths, materials and lamps. The escalator is mapped with
// 34.7 m, so at thirty degrees it rises by 17.8 m, up to 1.4 m under the sea. From there the
// street is 7.7 m up: two flights of 24 steps, as many as are counted at exit A beside it. Published
// are three long escalators, of which the map has one. Three need more room, so the corridor lies
// up to 2.3 m further to the west than mapped, beside their vault.
//
// The drawn house stands 1.2 m further into the street than the map has the door, and its front at
// nine degrees to ours (`slope`), so the door hangs in that front.
// Not built: exits A, B, C, F and G. Slats hang where the way goes on to them, and the lift stays shut.
export const levels = { platform: -19.18, hall: -1.4, landing: 2.45, street: 6.3 };
const down = 1, up = -1, high = 2.9, side = 2.9;
// Where the middle of the shaft lies in the corridor below, along that, and in the city.
export const across = 23.8;
export const site = { x: 494.5885, z: 252.4491, yaw: -2.051341 };
export const plan = planAt(site);
const shaft = { flush: true, from: 37.4, to: 5, high: levels.hall, front: 3.4, north: -side, south: side, lanes: [{ w: -1.75, way: down }, { w: 0, way: up }, { w: 1.75, way: up }] };

const flight = { steps: 24, tread: 0.28 }, top = 1 + flight.steps * flight.tread, half = 1.3;
const stairs = { foot: 0, open: [0, 1.2], top, clear: top - 4.4, north: -half, south: half, stair: [-half, half] };
// The first flight goes to the west, the second one back beside the corridor towards the door.
const first = frameAt([5.6, -4.6], [0, -1], plan), turn = 9.2;
const landing = lay("Helsingin yliopisto E landing", {
  file: "yliopisto-landing", steelSides: true, street: levels.landing, platform: levels.hall, ...flight,
  rooms: [[stairs.clear, turn + half + 0.2, -half, half]], wells: [stairs], doors: [{ at: [turn, -half - 0.1], out: [0, -1], thick: 0.1 }], lifts: [], signs: [],
});
const second = frameAt(first.spot(turn, -half), [-1, 0], plan);
const exitE = lay("Helsingin yliopisto E", {
  file: "yliopisto-e", steelSides: true, street: levels.street, platform: levels.landing, ...flight,
  rooms: [[stairs.clear, top + 2, -half, half], [5.2, top + 2, -6.15, -half]], wells: [stairs], doors: [{ at: [6.7, -6.6], out: [0, -1], thick: 0.45, slope: 0.156 }], lifts: [], signs: [],
});
export const parts = [[landing, first], [exitE, second]];

export const yliopisto = layWay({
  site, platform: levels.platform, shafts: [shaft], doors: {},
  rooms: [
    { points: box(2.58, shaft.front, -side, side), floor: levels.platform, high: 3.1, open: [[3, -side, side, 2.55], [1, -side, side, 2.9]] },
    // The head of the escalators, and the corridor that leads back beside and over them.
    { points: box(shaft.from, 43, -6.5, 3.2), floor: levels.hall, high: 3.4, open: [[3, -side, side], [3, -6.5, -3.1, high]] },
    { points: box(29, shaft.from, -6.5, -3.1), floor: levels.hall, high, open: [[1, -6.5, -3.1], [3, -6.5, -3.1]] },
    { skew: 3, points: [[8.6, -4.6], [29, -6.5], [29, -3.1], [8.6, -1.2]], floor: levels.hall, high, open: [[1, -6.5, -3.1], [3, -4.6, -1.2]] },
    { points: box(3.4, 8.6, -4.6, -1), floor: levels.hall, high, open: [[1, -4.6, -1.2], [0, 5.6 - 1.2, 5.6 + 1.2, 2.4, 0.1]] },
  ],
  signs: [{ at: [42.92, -2.4, levels.hall], way: 1 }],
});
// Always shut: where the way goes on to the other exits.
export const onward = { u: 40.2, w: 3.16, half: 2.2, height: 2.5, y: levels.hall, turned: true };
