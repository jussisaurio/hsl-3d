import test from "node:test";
import assert from "node:assert/strict";
import { levels, ruoholahti } from "../domain/ruoholahti-way.js";
import { folk, inSight } from "../simulation/ruoholahti-folk.js";
import { checkWay } from "./deep-way-checks.js";

const [A, B] = ruoholahti.doors, before = -3.5, sill = 1, { platform, street } = levels;
const routes = {
  down: [A.at(0, before), A.at(0, sill), [-77, 0], [-72, 1.8], [-66, 1.8], [-21, 1.8], [-8, 1.5], [0, 4], [30, 8]],
  up: [[30, -8], [0, -4], [-8, -0.5], [-21, -0.5], [-71, -0.5], [-77, 3], B.at(0, sill), B.at(0, before)],
  lift: [B.at(0, before), B.at(0, sill), [-76, 4.6], [-70, 5.8], [-64.3, 5.8]],
};
const plan = checkWay({ name: "Ruoholahti", way: ruoholahti, routes, starts: { down: 3.74, up: platform, lift: 3.82 }, ends: { down: platform, up: 3.82, lift: street }, folk, steps: 3 });
test("the street does not show who waits at the edge of the platform", () => {
  const [x, z] = plan.toWorld(-76, 0), [px, pz] = plan.toWorld(20, 9), [qx, qz] = plan.toWorld(-40, 0);
  assert(!inSight(plan, { x, y: street + 1.7, z }, { px, pz, y: platform }));
  assert(inSight(plan, { x, y: street + 1.7, z }, { px: qx, pz: qz, y: -10 }));
});
