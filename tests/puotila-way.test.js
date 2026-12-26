import test from "node:test";
import assert from "node:assert/strict";
import { platformRoom } from "../domain/metro-hall.js";
import { levels, puotila } from "../domain/puotila-way.js";
import { folk, inSight } from "../simulation/puotila-folk.js";
import { checkWay, eye } from "./deep-way-checks.js";

const [A, B] = puotila.doors, before = -3.5, sill = 1, { east, west, platform } = levels;
const routes = {
  down: [A.at(0, before), A.at(0, sill), [92.4, 5.5], [90, -1], [88.6, -1], [76.6, -1], [74, -0.7], [71.5, -0.7], [66, -2], [0, -2.5]],
  up: [[0, 2.5], [66, 2], [71.5, 0.6], [76.4, 1], [89, 1], [92.4, 5.5], A.at(0, sill), A.at(0, before)],
  westDown: [B.at(0, before), B.at(0, sill), [-96, 1], [-94.4, 1], [-81, 1], [-74, 0.7], [-71.5, 0.7], [-66, 2], [0, 2.5]],
  westUp: [[0, -2.5], [-66, -2], [-71.5, -0.7], [-80.8, -1], [-94.6, -1], [-97, 0], B.at(0, sill), B.at(0, before)],
  // The outer lane of the stairs, and from one door through the station to the other.
  through: [A.at(0, before), A.at(0, sill), [92.4, 5.5], [90, -2.4], [76.6, -2.4], [74, -1.5], [71.5, -1.5], [66, -2.4], [0, -2.4], [-66, -2.4], [-71.5, -0.7], [-80.8, -1], [-94.6, -1], [-97, 0], B.at(0, sill), B.at(0, before)],
};
const starts = { down: 6.92, up: platform, westDown: west, westUp: platform, through: 6.92 }, ends = { down: platform, up: 6.92, westDown: platform, westUp: west, through: west };
const plan = checkWay({ name: "Puotila", way: puotila, routes, starts, ends, folk, steps: 2, levelled: platform + 1, tallest: 9.5 });
test("at both ends one escalator runs up, beside stone steps of a common height", () => {
  for (const { flight: f } of puotila.stairs) {
    assert.deepEqual(f.lanes.filter(({ way }) => way).map(({ way }) => way), [-1]);
    assert((f.high - f.low) / f.stones < 0.175 && f.flat > 0.6, `${f.flat}`);
  }
});
test("nobody stands in a column, and one passes on both sides of it", () => {
  const room = platformRoom(plan), at = (u, w) => room.floor(...plan.toWorld(u, w), platform + eye) > -Infinity;
  for (const [u, w] of plan.columns) assert(!at(u, w) && !at(u + 0.7, w) && at(u, w - 1.2) && at(u, w + 1.2), `${u}`);
});
test("the street does not show who waits at the edge of the platform", () => {
  const [x, z] = plan.toWorld(95, 5), [px, pz] = plan.toWorld(60, 3);
  assert(!inSight(plan, { x, y: east + 1.7, z }, { px, pz, y: platform }));
});
