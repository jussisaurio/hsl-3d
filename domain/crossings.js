import { stands } from "./indoors.js";
import { across } from "./sornainen-way.js";
import { across as university } from "./yliopisto-way.js";
import { stationPlan } from "./station-halls.js";

// The corridor between the two platforms of a station whose tracks lie far apart, at
// Helsingin yliopisto and Sörnäinen. Its own local metres: a from the wall of the hall
// for the trains to the east (0) to that of the other, b to the right of that. Heights
// over the sea.
//
// Mapped (OpenStreetMap), Helsingin yliopisto: the footway 465145488 from platform to
// platform, and from its middle the escalators 35744433 up to the west with the inclined
// lift 465145489 beside them. Sörnäinen: the foot of the escalators 35744430 up to the
// east between two inclined lifts, 465149338 and 465149341. How one gets there from the
// platforms is not mapped; a private corridor (1497332000) runs across from the one to
// beside the other, so that they join there is our estimate.
//
// Our estimate at both: width, height, lamps, materials. At Helsingin yliopisto the way up is not
// built: slats hang before the escalators. The lifts stay shut at both.
export const crossings = {
  "Helsingin yliopisto": { file: "yliopisto", side: -1, stairs: { a: university, half: 2.9, head: 2.55, open: true }, lifts: [university - 3.75] },
  // The ways up from here are yliopisto-way.js and sornainen-way.js. Three escalators need more room than the map
  // leaves between the lifts, so these stand up to 2.3 m further apart.
  "Sörnäinen": { file: "sornainen", side: 1, stairs: { a: across, half: 2.9, head: 2.55, open: true }, lifts: [across - 3.75, across + 3.75] },
};
export const wide = 2.4, neck = 0.7, tall = 2.85, stair = 2.4, lift = { half: 0.45, height: 2.15 };
const recess = 0.2, room = 0.36;

export function crossingPlan(station, all) {
  const halls = ["east", "west"].map((way) => stationPlan(`${station} ${way}`, all));
  // The door of each hall: the corners of its recess, as the hall itself has them.
  const doors = halls.map((plan) => {
    const { u, half, height } = plan.openings.find(({ at }) => at === "inner"), k = plan.lane, out = k ? 1 : -1;
    return { height, half, corners: [u - half, u + half].map((v) => plan.toWorld(v, plan.walls(v)[k] + out * recess)), middle: plan.toWorld(u, plan.walls(u)[k]), level: plan.level };
  });
  const [[x0, z0], [x1, z1]] = doors.map(({ middle }) => middle), long = Math.hypot(x1 - x0, z1 - z0), c = (x1 - x0) / long, s = (z1 - z0) / long;
  const toWorld = (a, b) => [x0 + c * a - s * b, z0 + s * a + c * b];
  const toLocal = (x, z) => [c * (x - x0) + s * (z - z0), -s * (x - x0) + c * (z - z0)];
  // From smaller to larger b at both ends.
  const ends = doors.map(({ corners, ...door }) => ({ ...door, corners: corners.map((p) => toLocal(...p)).sort((p, q) => p[1] - q[1]) }));
  return { ...crossings[station], station, halls: halls.map(({ key }) => key), long, ends, toWorld, toLocal, site: { x: x0, z: z0, yaw: -Math.atan2(s, c) }, height: (a) => ends[0].level + (ends[1].level - ends[0].level) * Math.max(0, Math.min(1, a / long)) };
}
// The floor under somebody in the corridor, or nothing. It reaches a metre into both halls.
export function find(plan, x, z, eye) {
  const [a, b] = plan.toLocal(x, z), { long, ends, height } = plan, side = Math.abs(b);
  const { stairs, side: hand } = plan, up = stairs.open && Math.abs(a - stairs.a) < stairs.half - room && b * hand > 1 && b * hand < wide + 1.2;
  const inside = a > neck + room && a < long - neck - room && side < wide - room, door = a > -1 && a < neck + 1 ? ends[0] : a > long - neck - 1 && a < long + 1 ? ends[1] : undefined;
  if (!inside && !up && !(door && side < door.half - 0.3)) return;
  const floor = height(a);
  return stands(floor, eye) ? { a, b, floor } : undefined;
}
export function crossingRoom(plan) {
  const corners = [-1, plan.long + 1].flatMap((a) => [-wide, wide].map((b) => plan.toWorld(a, b))), xs = corners.map((p) => p[0]), zs = corners.map((p) => p[1]);
  return {
    box: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], deep: true,
    floor: (x, z, eye) => find(plan, x, z, eye)?.floor ?? -Infinity,
    ceiling: (x, z, eye) => { const at = find(plan, x, z, eye); return at ? at.floor + 2.2 : -Infinity; },
  };
}
