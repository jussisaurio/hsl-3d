import assert from "node:assert/strict";
import * as T from "three";
import { readFileSync, readdirSync } from "node:fs";
import {
  facade,
  coverage,
  viewVolume,
  reflectCamera,
  roomPlanes,
  planGlazing, renderGlazing,
  glazingUniforms,
} from "../glazing.js";
import { daylight } from "../lighting.js";
function near(actual, want) {
  assert.ok(Math.abs(actual - want) < 1e-7, actual + " expected " + want);
}
const camera = new T.PerspectiveCamera(90, 1, 0.1, 2200),
  mirror = new T.PerspectiveCamera(),
  rect = new T.Vector4();
camera.position.set(0, 0, 10);
camera.updateMatrixWorld();
viewVolume(camera);
near(coverage(facade(0, 0, 0, 1, 10, -5, 5), camera.position), 0.25);
near(coverage(facade(0, 0, 0, 1, 60, -15, 15), camera.position), 1);
near(coverage(facade(10, 0, 0, 1, 10, -5, 5), camera.position), 0.125);
near(coverage(facade(0, 0, 0, -1, 10, -5, 5), camera.position), 0);
near(coverage(facade(0, 15, 0, 1, 10, -5, 5), camera.position), 0);
for (const angle of [0, 0.054, 1.622, -2.14]) {
  const nx = Math.sin(angle),
    nz = Math.cos(angle),
    f = facade(192, 348, nx, nz, 16, 2, 19);
  const normal = new T.Vector3(nx, 0, nz),
    tangent = new T.Vector3(nz, 0, -nx);
  const center = new T.Vector3(192, 8, 348);
  camera.position
    .copy(center)
    .addScaledVector(normal, 11)
    .addScaledVector(tangent, 5);
  camera.lookAt(center);
  camera.updateMatrixWorld();
  viewVolume(camera);
  assert.ok(coverage(f, camera.position) > 0.23);
  reflectCamera(mirror, camera.position, f, rect);
  near(mirror.position.clone().sub(center).dot(normal), -11);
  assert.ok(center.clone().project(mirror).z < -1);
  for (const offset of [-4, 0, 4]) {
    const at = center.clone().addScaledVector(tangent, offset);
    at.y += offset;
    // An object on this reflected ray must project onto the pane at 'at'.
    const target = at.clone().sub(mirror.position).multiplyScalar(2).add(at);
    const screen = target.project(mirror);
    near((screen.x + 1) * 0.5, 1 - (at.dot(tangent) - rect.x) * rect.z);
    near((screen.y + 1) * 0.5, (at.y - rect.y) * rect.w);
    assert.ok(Math.abs(screen.z) < 1);
  }
}
let count = 0,
  planes = 0;
for (const name of readdirSync("public/city/openings").filter((n) =>
  n.endsWith(".bin"),
)) {
  const bytes = readFileSync("public/city/openings/" + name),
    data = new Float32Array(
      bytes.buffer,
      bytes.byteOffset,
      bytes.byteLength / 4,
    );
  const faces = roomPlanes(data);
  for (const f of faces) {
    assert.ok(
      f.density > 0 && f.density <= 1 && f.right > f.left && f.top > f.bottom,
    );
    near(Math.hypot(f.nx, f.nz), 1);
  }
  count += data.length / 8;
  planes += faces.length;
}
assert.ok(count > 15000 && planes < count / 5);
const previous = {},
  scene = {};
let active = previous,
  draws = 0;
const renderer = {
  getRenderTarget: () => active,
  setRenderTarget: (t) => (active = t),
  render() {
    draws++;
    assert.notEqual(active, previous);
    assert.equal(glazingUniforms.paneImage.value, null);
    assert.equal(glazingUniforms.panePlane.value.w, 0);
  },
};
camera.position.set(202, 5, 349);
camera.lookAt(191, 8, 348);
camera.updateMatrixWorld();
const draw = (now, quality = 1) => {
  const view = planGlazing(camera, 10, quality, now);
  renderGlazing(renderer, scene);
  return view;
};
assert.equal(draw(1)?.planes.length, 6);
assert.equal(draw(2), null);
assert.equal(draws, 1);
assert.ok(glazingUniforms.panePlane.value.w > 0.9);
assert.equal(active, previous);
daylight.value = !daylight.value;
draw(3);
assert.equal(draws, 2);
assert.equal(draw(4, 0.6), undefined);
assert.equal(glazingUniforms.panePlane.value.w, 0);
console.log(
  count,
  "openings grouped on",
  planes,
  "planes. Projection, clipping, reuse and lighting switch passed.",
);

const planned = planGlazing(camera, 10, 1, 100);
assert(planned);
const calls = [];
renderer.render = () => { throw Error("mirror failure"); };
assert.throws(() => renderGlazing(renderer, scene, view => calls.push(view)), /mirror failure/);
assert.deepEqual(calls, [planned, undefined]);
assert.equal(active, previous);
