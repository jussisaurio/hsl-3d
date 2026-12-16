import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { ferry } from "../ferry.js";
import { deckView } from "../cab-view.js";
import { sailing, wakeBend, ferryPose } from "../ferry-motion.js";
import { updateWakes, wakeUniforms } from "../look.js";

for (const near of [false, true]) {
  const bounds = new T.Box3();
  let triangles = 0;
  const parts = new Set(),
    seats = new Set();
  function part(g, x, y, z, c, f = 0) {
    g.translate(x, y, z);
    for (const key of ["position", "uv", "normal"])
      assert(g.attributes[key].array.every(Number.isFinite));
    g.computeBoundingBox();
    bounds.union(g.boundingBox);
    if (f === 15) {
      seats.add(g.attributes.uv.getX(0));
      assert.ok(g.boundingBox.min.y >= 4.85);
      assert.ok(
        Math.min(Math.abs(g.boundingBox.min.x), Math.abs(g.boundingBox.max.x)) >
          0.75,
      );
      assert.ok(
        Math.max(Math.abs(g.boundingBox.min.x), Math.abs(g.boundingBox.max.x)) <
          3.2,
      );
    }
    triangles += (g.index?.count ?? g.attributes.position.count) / 3;
    parts.add(f);
  }
  function box(x, y, z, w, h, d, c, r, f, rx = 0, rz = 0) {
    part(new T.BoxGeometry(w, h, d).rotateX(rx).rotateZ(rz), x, y, z, c, f);
  }
  ferry({ near, box, part });
  const size = bounds.getSize(new T.Vector3());
  console.log(size, triangles);
  assert(
    Math.abs(size.x - 8.5) < 0.01 &&
      Math.abs(size.z - (near ? 33.842 : 33.8)) < 0.001,
  );
  assert(parts.has(9) && parts.has(10) && parts.has(11) === near);
  assert.equal(seats.size, near ? 6 : 0);
  assert(triangles < (near ? 12000 : 600));
}
const fix = { x: 0, z: 0, time: 10, speed: 4, angle: 90, mode: "ferry" };
let boat = { ...fix };
const last = sailing(boat, null, fix, 15, fix);
assert.equal(boat.x, 20);
const next = { ...fix, time: 18, x: 34 };
boat = { ...fix, x: 22 };
sailing(boat, last, fix, 15.1, next);
assert.equal(boat.x, 20);
boat = { ...fix };
sailing(boat, null, fix, 30, fix);
assert.equal(boat.x, 36);
assert.equal(boat.speed, 0);
assert(wakeBend(boat, [{ x: -18, z: -5 }], 0) < 0);
updateWakes([boat], null, 0, 0);
assert.equal(wakeUniforms.boatCount.value, 1);
assert.equal(wakeUniforms.speeds.value[0], 0);
updateWakes([boat], "bus", 0, 0);
assert.equal(wakeUniforms.boatCount.value, 0);
const field = await readFile("public/waves.bin");
assert.equal(field.length, 256 * 256 * 4);
assert(field.some((v) => v > 200) && field.some((v) => v < 55));

// A change of underlying terrain must not shift the camera off the ship.
for (const angle of [0, 90, 178, 275]) {
  const v = { angle, x: 76, z: 49 };
  for (const time of [0, 12, 107]) {
    const { level, bank, slope } = ferryPose(v, time);
    const rotation = new T.Quaternion()
      .setFromEuler(new T.Euler(slope, (-angle * Math.PI) / 180, bank, "YXZ"))
      .invert();
    for (const surface of [0, 3.8]) {
      for (const [role, x, y, z] of [
        ["deck", 0, 6.51, -5.18],
        ["bench", -2.04, 6.1, -8.3],
        ["bridge", 0, 9.08, -3.86],
      ]) {
        const view = deckView(v, time, surface, role);
        const eye = new T.Vector3().setFromSphericalCoords(
          view.distance,
          Math.PI / 2 - view.pitch,
          view.yaw,
        );
        eye.y += surface - level - 0.025;
        eye.applyQuaternion(rotation);
        assert.ok(eye.distanceTo(new T.Vector3(x, y, z)) < 1e-6);
      }
    }
  }
}
