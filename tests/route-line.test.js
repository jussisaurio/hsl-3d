import assert from "node:assert/strict";
import { Scene } from "three";
import { routePoints, installRoute } from "../route-line.js";
assert.deepEqual(
  routePoints(
    [
      [1, 2],
      [1, 2],
      [7, 2],
    ],
    (x, z) => x + z,
  ),
  [1, 3.18, 2, 4, 6.18, 2, 7, 9.18, 2],
);
const scene = new Scene();
const update = installRoute(scene);
update(null, null, 1);
assert.ok(scene.children.every((m) => !m.visible));
const path = {
  line: [
    [1, 2],
    [5, 7],
  ],
};
update(path, "#ffaa00", 1);
const g = scene.children[0].geometry;
assert.ok(
  scene.children.every(
    (m) => m.visible && m.geometry === g && m.material.depthTest,
  ),
);
let released = false;
g.addEventListener("dispose", () => (released = true));
update(path, "#ffaa00", 2);
assert.ok(!released);
update(null, null, 1);
assert.ok(released);
assert.ok(scene.children.every((m) => !m.visible));
