import test from "node:test";
import assert from "node:assert/strict";
import { kamppi, levels } from "../domain/kamppi-way.js";
import { folk as kamppiFolk, inSight } from "../simulation/kamppi-folk.js";
import { checkWay } from "./deep-way-checks.js";

// The middle of the ways, both down and up.
const [D, doorA, doorB, doorC, bus] = kamppi.doors, before = -3.5, sill = 1;
const routes = {
  east: [D.at(0, before), D.at(0, sill), [104.5, 14.6], [96, 13.2], [89.5, 12], [86, 9.5], [83, 2], [82, -2.9], [78, -2.9], [32.2, -2.9], [28, -2.6]],
  eastUp: [[28, -0.6], [78, -0.6], [82, -0.6], [86.4, 8], [88.5, 12.8], [96, 14], [104.5, 15.2], D.at(0, sill), D.at(0, before)],
  west: [doorA.at(0, before), doorA.at(0, sill), [-120.2, -14], [-118.5, 0], [-114, 2.8], [-106, 2.8], [-50, 2.8], [-45, 2.5]],
  westUp: [[-45, 0.7], [-106, 0.7], [-114, 0.7], [-119, -0.4], [-122, -1.5], [-126, -1.5], doorB.at(0, sill), doorB.at(0, before)],
  south: [doorC.at(0, before), doorC.at(0, sill), [-120.6, 6.1], [-112, 6.1], [-110.2, 6.1]],
  // From the metro to the buses and out, and by the other escalators in again.
  buses: [[28, -0.6], [78, -0.6], [82, -0.6], [85, -8], [86.6, -11.35], [102.5, -11.35], [104, -11.8], [104, -17], [134, -17], [135, -10.85], [152, -10.85], bus.at(0, sill), bus.at(0, before)],
  busesIn: [bus.at(0, before), bus.at(0, sill), [152.4, -12.35], [135, -12.35], [132, -7], [48, -7], [47, -17], [22, -17], [47, -17], [103, -17], [102.6, -12.85], [86.6, -12.85], [84, -6], [82, -2.9], [78, -2.9], [32.2, -2.9], [28, -2.6]],
  round: [[86, 9.5], [82, 9.5], [68.5, 9.5], [68.5, -9.5], [84, -9.5], [84, 5]],
};
const starts = { east: 10.26, eastUp: levels.platform, west: 16.51, westUp: levels.platform, south: 16.88, round: levels.east, buses: levels.platform, busesIn: 10.97 }, ends = { east: levels.platform, eastUp: 10.26, buses: 10.97, busesIn: levels.platform, west: levels.platform, westUp: 16.62, south: levels.west, round: levels.east };
const plan = checkWay({ name: "Kamppi", way: kamppi, routes, starts, ends, folk: kamppiFolk, steps: 10 });
test("from one end of the platform nobody at the other end is in sight", () => {
  const [x, z] = plan.toWorld(120, 14), [px, pz] = plan.toWorld(-120, 0);
  assert(!inSight(plan, { x, y: 12, z }, { px, pz, y: 16.7 }));
});
