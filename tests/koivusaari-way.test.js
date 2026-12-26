import test from "node:test";
import assert from "node:assert/strict";
import { koivusaari, levels } from "../domain/koivusaari-way.js";
import { folk, inSight } from "../simulation/koivusaari-folk.js";
import { checkWay } from "./deep-way-checks.js";

const [A] = koivusaari.doors, before = -3.5, sill = 1, { platform, street } = levels;
const routes = {
  down: [A.at(0, before), A.at(0, sill), [90.6, 6.4], [94.4, 4.6], [94.2, -1], [92, -2.3], [31, -2.3], [27, -2.3], [22, -4], [0, -5.5]],
  up: [[0, 5.5], [22, 3], [27, 0], [31, 0], [91.6, 0], [93, 4.6], [90, 7], A.at(0, sill), A.at(0, before)],
};
const plan = checkWay({ name: "Koivusaari", way: koivusaari, routes, starts: { down: 0.9, up: platform }, ends: { down: platform, up: 0.9 }, folk, steps: 3 });
test("the street does not show who waits at the edge of the platform", () => {
  const [x, z] = plan.toWorld(95, 7), [px, pz] = plan.toWorld(0, 6);
  assert(!inSight(plan, { x, y: street + 1.7, z }, { px, pz, y: platform }));
});
