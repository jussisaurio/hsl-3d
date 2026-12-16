import assert from "node:assert/strict";
import { idleFleet } from "../idle-fleet.js";
const set = idleFleet(),
  reports = new Map();
assert.equal(set.begin(reports, 10, 0, 0, 1370), null);
set.add(1, { mode: "train", x: 5100, z: 0 });
set.add(2, { mode: "ferry", x: 9000, z: 300 });
set.add(3, { mode: "bus", x: 9000, z: 300 });
assert.deepEqual(set.begin(reports, 10.3, 0, 0, 1370), [1, 2]);
for (const [stream, time, x, z, d] of [
  [reports, 10.5, 0, 0, 1370],
  [reports, 10.2, 0, 0, 1370],
  [reports, 10.3, 3, 0, 1370],
  [reports, 10.4, 3, 1, 1370],
  [reports, 10.5, 3, 1, 1100],
  [{}, 10.6, 3, 1, 1100],
  [reports, 10.7, 3, 1, 0],
  [reports, 10.8, 3, 1, 0],
])
  assert.equal(set.begin(stream, time, x, z, d), null);

// A small pan remains inside the conservative spatial guard. Measure
// from the original sample, never the previous frame of a long gesture.
const moving = idleFleet();
const pan = (time, x, d = 30) => moving.begin(reports, time, x, 0, d, true);
assert.equal(pan(1, 0), null);
moving.add(1, { mode: "bus", x: 3929, z: 0 });
moving.add(2, { mode: "bus", x: 3931, z: 0 });
moving.add(3, { mode: "ferry", x: 15000, z: 0 });
assert.deepEqual(pan(1.09, 60), [1, 3]);
assert.deepEqual(pan(1.12, 120), [1, 3]);
assert.equal(pan(1.14, 121), null);
assert.equal(pan(1.15, 121, 1600), null);
assert.deepEqual(pan(1.16, 300, 30), []);
assert.equal(pan(1.36, 300), null);
reports.set(1, {});
assert.equal(pan(1.37, 300), null);
assert.equal(pan(1.34, 300), null);
assert.equal(pan(1.38, 300, 0), null);

// A fresh live batch can move an existing ID without changing map size.
assert.equal(moving.begin(reports, 2, 0, 0, 30, true, 1), null);
assert.deepEqual(moving.begin(reports, 2.01, 0, 0, 30, true, 1), []);
assert.equal(moving.begin(reports, 2.02, 0, 0, 30, true, 2), null);

// A moving vehicle may approach the view between the 2 Hz full samples.
// Retain the whole near interaction disk and the swept model in each case.
import { outsideIdleView } from "../idle-fleet.js";
import { Frustum, Matrix4, PerspectiveCamera, Sphere } from "three";
let skipped = 0,
  checked = 0;
for (const aspect of [0.46, 1.6]) {
  const camera = new PerspectiveCamera(45, aspect, 0.1, 90000);
  camera.position.set(0, 716, 1168);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const view = new Frustum().setFromProjectionMatrix(
    new Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    ),
  );
  const sweep = new Sphere();
  sweep.radius = 240;
  for (let x = -5300; x <= 5300; x += 100)
    for (let z = -5300; z <= 5300; z += 100) {
      const outside = outsideIdleView(
        { mode: "train", x, z },
        0,
        0,
        view.planes,
      );
      checked++;
      if (!outside) continue;
      skipped++;
      assert(Math.hypot(x, z) > 1500);
      for (const y of [2, 60, 123]) {
        sweep.center.set(x, y, z);
        assert(!view.intersectsSphere(sweep));
      }
      assert(!outsideIdleView({ mode: "ferry", x, z }, 0, 0, view.planes));
    }
}
assert(skipped > checked / 2);
console.log("Conservative aerial fleet culling", { skipped, checked });
