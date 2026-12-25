import assert from "node:assert/strict";
import { Frustum, Matrix4, PerspectiveCamera, Sphere } from "three";
import { shellReach, withinDetail, fleetTier } from "../domain/fleet-detail.js";
import { outsideView, streetFocus, tileDistance, retireSurplus } from "../visibility.js";

let tier = fleetTier(32, 0, true, false);
assert.equal(tier, 2);
for (const d of [61, 64, 69, 62, 70, 75]) {
  tier = fleetTier(d, tier, true, false);
  assert.equal(tier, 2);
}
assert.equal(fleetTier(12, 2, false, false), 1);
tier = fleetTier(120, 2, true, false);
for (const d of [287, 310, 299, 320, 350]) {
  tier = fleetTier(d, tier, true, false);
  assert.equal(tier, 1);
}
assert.equal(fleetTier(450, tier, true, false), 0);
assert.equal(fleetTier(340, 0, true, false), 0);
assert.equal(fleetTier(90, 0, true, true), 2);
// The same pixels a metre decide on every screen, and nowhere is it farther than before.
assert.equal(shellReach(1800), 302);
const phone = shellReach(628);
assert(phone > 115 && phone < 140);
assert.equal(fleetTier(200, 1, false, false, phone), 0);
assert.equal(fleetTier(phone + 10, 1, false, false, phone), 1);
assert.equal(fleetTier(phone + 10, 0, false, false, phone), 0);
const tile = { x: -1, y: 0 };
const eye = { x: 1, z: 1217 };
assert.equal(tileDistance(eye, tile, 1216), Math.SQRT2);
assert.ok(withinDetail(530, 520, true, 90));
assert.ok(!withinDetail(530, 520, false, 90));
const low = streetFocus({}, 0, 0, 500, { x: 499.99, z: 0 });
assert.ok(low.x > 499 && low.range < 45);
const overhead = streetFocus({}, 10, 30, 500, { x: 10, z: 30 });
assert.deepEqual(overhead, { x: 10, z: 30, range: 500 });

const resident = new Map([
  ["a", 1],
  ["b", 2],
]);
const wanted = new Set(["b", "c"]);
const retire = () =>
  retireSurplus(resident, wanted, (key) => resident.delete(key));
retire();
assert.ok(resident.has("a")); // c is loading
resident.set("c", 3);
retire();
assert.deepEqual([...resident.keys()], ["b", "c"]);
wanted.clear();
retire();
assert.equal(resident.size, 0);
console.log("Detail retention, foreground and bounded replacement verified");

// For each possible side of a reflected or ordinary view, every rejected
// column must also be rejected at the actual elevation. Include the
// endpoints of the terrain grid, plus padding for pavement grades.
const sphere = new Sphere();
let rejected = 0, visible = 0;
for (const aspect of [0.46, 1.6]) {
  for (const pitch of [-1.52, -.65, 0, .35]) {
    const camera = new PerspectiveCamera(45, aspect, .1, 90000);
    camera.position.set(13, pitch < -1 ? 600 : 4, 21);
    camera.rotation.set(pitch, .74, 0, "YXZ");
    camera.updateMatrixWorld();
    const frustum = new Frustum().setFromProjectionMatrix(
      new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    );
    for (const [raise, radius] of [[.035, 6], [2, 28], [2, 98], [0, 4]]) {
      sphere.radius = radius;
      for (let x = -650; x <= 650; x += 17)
        for (let z = -650; z <= 650; z += 13) {
          const skip = outsideView(frustum.planes, x, z, raise, radius);
          if (skip) rejected++;
          for (const ground of [0, .4, 35, 83, 118.4, 121]) {
            sphere.center.set(x, ground + raise, z);
            if (frustum.intersectsSphere(sphere)) {
              visible++;
              assert(!skip, "Visible vehicle rejected before elevation lookup");
            }
          }
        }
    }
  }
}
assert(rejected > 100000 && visible > 100000);
console.log({ rejected, visible });

import { walkerDetailRange, walkerMeshError, walkerWardrobeRange } from "../visibility.js";
for (const height of [707, 1103]) {
  const lens = new PerspectiveCamera(45, 1.6, 0.1, 200);
  const range = walkerDetailRange(height, lens.projectionMatrix.elements[5]);
  const errorPx = (metres) => walkerMeshError * height * lens.projectionMatrix.elements[5] / (2 * metres);
  assert(Math.abs(errorPx(range) - 1 / 3) < 1e-8);
  assert.equal(withinDetail(20, range, false, range * 0.2), height === 1103);
  assert(withinDetail(range * 1.1, range, true, range * 0.2));
  lens.fov = 80;
  lens.updateProjectionMatrix();
  assert(walkerDetailRange(height, lens.projectionMatrix.elements[5]) < range);
}
assert.equal(walkerWardrobeRange(25), 52);
assert.equal(walkerWardrobeRange(5), 36);
assert(Math.abs(walkerWardrobeRange(walkerDetailRange(800, 2.5)) - 43.75) < 1e-8);
