import { box, layWay } from "./deep-ways.js";
import { lay } from "./short-ways.js";
import { frameAt } from "./turned-frame.js";

// The way between the street and the corridor that joins the two platforms of Sörnäinen
// (crossings.js), by exit C. In metres of its own: u up the long escalators, w to the right
// of that, heights over the sea.
//
// Mapped (OpenStreetMap, 26 December 2026): the long escalators (way 35744430) with an
// inclined lift on each side (465149338, 465149341), the line one walks from their head to
// exit C (462782333, 27177183, 31817126), two lifts beside it (nodes 1110692340 and
// 1110692347), the escalator up to the house (23098592) and the door in its front (node
// 269301672). Published: three long escalators, a platform 3 m under the sea.
//
// Our estimate: every height but that of the platform, all widths, materials and lamps. The
// hall lies at 15 m, because the escalator of exit C needs 4.9 m of height for its mapped
// 12.3 m, and the 31 steps of exit D about as much. So the long ones rise 18 m. At thirty
// degrees that takes 34.5 m, and 47.2 are mapped: ours begin at the mapped head, and a level
// corridor leads from the platforms to their foot. Which one runs down is not mapped, nor
// that exit C has stairs beside its escalator.
//
// Not built: exits A, B, D and E. Slats hang where the way goes on to D and E, and all lifts
// stay shut.
export const levels = { platform: -3, hall: 15, street: 19.88 };
const down = 1, up = -1, high = 2.9, side = 2.9;
// Where the middle of the corridor below lies in the city, as the rails give it.
export const site = { x: 1145.3382, z: -1425.4945, yaw: 1.098657 };
const c = Math.cos(site.yaw), s = Math.sin(site.yaw);
export const plan = {
  site,
  toWorld: (u, w) => [site.x + c * u + s * w, site.z - s * u + c * w],
  toLocal: (x, z) => [c * (x - site.x) - s * (z - site.z), s * (x - site.x) + c * (z - site.z)],
};
// The middle of the shaft in the corridor below, along that.
export const across = 20.65;
const shaft = { from: 50.3, to: 15.8, high: levels.hall, front: 14, north: -side, south: side, lanes: [{ w: -1.75, way: down }, { w: 0, way: up }, { w: 1.75, way: up }] };

// The escalator of exit C, from its foot towards the house.
export const frame = frameAt([114.2, 52.65], [6.8 / 12.259, 10.2 / 12.259], plan);
const top = 12.26, wide = [-2.7, 0.3];
export const exitC = lay("Sörnäinen C", {
  file: "sornainen-c", steelSides: true, street: levels.street, platform: levels.hall, steps: 30, tread: 0.28,
  rooms: [[top - 4.7, top + 2.5, ...wide]],
  wells: [{ foot: 0, open: [-1.2, 1.3], top, clear: top - 4.7, north: wide[0], south: wide[1], escalator: { w: -0.45, way: up }, stair: [wide[0], -1.2] }],
  doors: [{ at: [13.1, 0.7], out: [0, 1], thick: 0.4 }], lifts: [], signs: [],
});
const foot = (z) => frame.spot(0, z), gate = [foot(-2.5), foot(0.1)];

export const sornainen = layWay({
  site, platform: levels.platform, shafts: [shaft], doors: {},
  rooms: [
    // From the corridor below to the foot of the long escalators.
    { points: box(2.58, shaft.front, -side, side), floor: levels.platform, high: 3.1, open: [[3, -side, side, 2.55], [1, -side, side, 2.9]] },
    // Their head, and the passage from there, which turns twice.
    { points: box(shaft.from, 56, -side, 3.4), floor: levels.hall, high: 3.4, open: [[3, -side, side], [1, -1.75, 3.05, high]] },
    { points: [[56, -1.75], [93, 6.03], [93, 10.83], [56, 3.05]], floor: levels.hall, high, open: [[1, 6.03, 10.83], [3, -1.75, 3.05]] },
    { points: box(93, 102.2, 5.6, 12.8), floor: levels.hall, high, open: [[3, 6.03, 10.83], [2, 96.26, 101.88]] },
    { points: [[96.26, 12.8], [101.88, 12.8], [109.6, 25.5], [104, 25.5]], floor: levels.hall, high, open: [[0, 96.26, 101.88], [2, 104, 109.6]] },
    // Before the two lifts of exit B.
    { points: box(101.2, 113.9, 25.5, 33.9), floor: levels.hall, high, open: [[0, 104, 109.6], [2, 108.6, 113.7]], leaves: [102.4, 104.6] },
    { points: [[108.6, 33.9], [113.7, 33.9], [111.4, 40.5], [106.4, 40.5]], floor: levels.hall, high, open: [[0, 108.6, 113.7], [2, 106.4, 111.4]] },
    // Where the ways to C and to D and E part.
    { points: box(103, 117.2, 40.5, 50), floor: levels.hall, high, open: [[0, 106.4, 111.4], [2, 111, 116.7]] },
    { points: [[111, 50], [116.7, 50], foot(-3), foot(0.8)], floor: levels.hall, high, open: [[0, 111, 116.7], [2, gate[1][0], gate[0][0], 2.4, 0.1]] },
  ],
  signs: [{ at: [93.08, 6, levels.hall], way: 1 }],
});
// Always shut: where the way goes on to exits D and E, in the south wall of the hall.
export const onward = { u: 105.6, w: 49.96, half: 2.2, height: 2.5, y: levels.hall, turned: true };
