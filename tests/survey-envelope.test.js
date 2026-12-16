import assert from "node:assert/strict";
import { Frustum, Matrix4, PerspectiveCamera, Vector3 } from "three";
import { surveyEnvelope } from "../survey-envelope.js";

const bounds = [-3570, -30, -2520, 2500, 190, 4050];
const points = Array.from(
  { length: 8 },
  (_, i) =>
    new Vector3(
      bounds[i & 1 ? 3 : 0],
      bounds[i & 2 ? 4 : 1],
      bounds[i & 4 ? 5 : 2],
    ),
);
const camera = new PerspectiveCamera(45, 1.6, 1, 90000);
function view(t) {
  camera.position.set(100 + t * 2, 50 - t, 120 + 3 * t);
  camera.rotation.set(-0.15 + t * 0.0007, 0.2 + t * 0.0008, -t * 0.0004);
  camera.fov = 45 + t * 0.02;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  return new Frustum().setFromProjectionMatrix(
    new Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    ),
  );
}
const cache = surveyEnvelope(6);
const base = view(0);
assert(!cache.covers(base, bounds));
cache.reset(base);
let accepted = 0;
for (let i = -500; i <= 500; i++) {
  const current = view(i / 100);
  // Independent exhaustive extrema at every scene corner.
  const valid = points.every((p) =>
    current.planes.every(
      (plane, j) =>
        plane.distanceToPoint(p) - base.planes[j].distanceToPoint(p) <= 6,
    ),
  );
  assert.equal(cache.covers(current, bounds), valid);
  if (valid) accepted++;
}
assert(accepted > 1 && accepted < 1001);
for (const plane of base.planes) {
  plane.constant += 6;
  assert(cache.covers(base, bounds));
  plane.constant += 0.1;
  assert(!cache.covers(base, bounds));
  plane.constant -= 6.1;
}
console.log("Conservative visibility envelope", accepted, "of 1001 views");
