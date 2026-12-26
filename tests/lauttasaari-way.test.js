import test from "node:test";
import assert from "node:assert/strict";
import { lauttasaari, levels } from "../domain/lauttasaari-way.js";
import { folk, inSight } from "../simulation/lauttasaari-folk.js";
import { checkWay } from "./deep-way-checks.js";

const [B] = lauttasaari.doors, before = -3.5, sill = 1, { platform, street } = levels;
const routes = {
  down: [B.at(0, before), B.at(0, sill), [118, -9.6], [118, -2], [117.2, -0.1], [62.4, -0.1], [57, -0.1], [40, -3], [0, -4]],
  up: [[0, 4], [40, 3.6], [57, 2.2], [62.4, 2.2], [117.4, 2.2], [119, -2], [119, -10], B.at(0, sill), B.at(0, before)],
};
const plan = checkWay({ name: "Lauttasaari", way: lauttasaari, routes, starts: { down: 5.31, up: platform }, ends: { down: platform, up: 5.31 }, folk, steps: 3 });
test("the street does not show who waits on the platform", () => {
  const [x, z] = plan.toWorld(118, -10), [px, pz] = plan.toWorld(0, 4);
  assert(!inSight(plan, { x, y: street + 1.7, z }, { px, pz, y: platform }));
});
