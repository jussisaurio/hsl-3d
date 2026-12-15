import assert from "node:assert/strict";
import * as T from "three";
import { renderAerial, terrainLayer } from "./aerial-cache.js";
import { daylight } from "./lighting.js";
const scene = new T.Scene();
scene.add(terrainLayer);
const camera = new T.PerspectiveCamera();
let draws = 0,
  captures = 0,
  output = null;
const renderer = {
  domElement: { width: 1024, height: 600 },
  setRenderTarget(t) {
    output = t;
  },
  render(root) {
    if (root === terrainLayer) {
      assert(output);
      assert(root.visible);
      captures++;
    } else if (root === scene) {
      assert(!terrainLayer.visible);
      draws++;
    }
  },
};
function frame(t, count, full = null) {
  renderAerial(renderer, scene, camera, t, full);
  assert.equal(captures, count);
  assert.equal(output, full);
  assert(terrainLayer.visible);
  assert(!scene.children[1].visible);
}
frame(100, 1);
frame(200, 1);
frame(600, 2);
camera.position.x += 1;
camera.updateMatrixWorld();
frame(610, 3);
camera.zoom = 2;
camera.updateProjectionMatrix();
frame(620, 4);
terrainLayer.add(new T.Group());
frame(630, 5);
terrainLayer.clear();
frame(640, 6);
daylight.value = !daylight.value;
frame(650, 7);
renderer.domElement.width++;
frame(660, 8);
const full = new T.WebGLRenderTarget(1, 1, {
  depthTexture: new T.DepthTexture(1, 1),
});
frame(670, 9, full);
frame(680, 9, full);
assert.equal(draws, 11);
console.log(
  "Aerial cache preserves dynamic frames and invalidates on view, mode, size and tile changes",
);

camera.position.y = 700;
camera.zoom = 1;
camera.updateProjectionMatrix();
daylight.value = false;
let stamp = 700;
function slide(reuse, dx = 2, elapsed = 16) {
  camera.position.x += dx;
  camera.updateMatrixWorld();
  const before = captures;
  renderAerial(renderer, scene, camera, stamp += elapsed, null, true);
  assert.equal(captures - before, reuse ? 0 : 1);
  assert.equal(scene.children[1].material.uniforms.fresh.value, !reuse);
  assert(terrainLayer.visible);
  assert.equal(output, null);
}
slide(false);
slide(true);
const {toOld, toNew} = scene.children[1].material.uniforms;
const testPoint = new T.Vector3(0.3, -0.5, 0.9);
const prior = testPoint.clone().applyMatrix4(toOld.value);
assert(prior.x > testPoint.x);
assert(prior.clone().applyMatrix4(toNew.value).distanceTo(testPoint) < 1e-8);
slide(true);
const twice = testPoint.clone().applyMatrix4(toOld.value);
assert(Math.abs(twice.x - testPoint.x - 2 * (prior.x - testPoint.x)) < 1e-8);
slide(false, 2, 1); // third use expires even on high-refresh displays
slide(true, 10);
slide(false, 10); // combined movement leaves the safe margin
slide(true);
slide(false, 1, 21); // total age reaches 37 ms
slide(false, 80);
slide(false, 1, 40);
camera.rotateY(.01);
slide(false);
renderer.domElement.height++;
slide(false);
terrainLayer.add(new T.Group());
slide(false);
camera.setViewOffset(1024, 600, 0, 0, 1024, 600);
slide(false);
slide(false);
camera.clearViewOffset();
slide(false);
// A pinch changes both eye height and range. Verify the reprojection
// against a real world point through both steps of the same capture.
camera.position.set(0, 715, 1168);
camera.lookAt(0, 0, 0);
camera.far = 90000;
camera.updateProjectionMatrix();
slide(false, 0, 50);
const anchor = new T.Vector3(130, 18, -44);
const { width, height } = renderer.domElement;
// The cache lens has a 24 px border on each side.
const padding = new T.Vector3(width / (width + 48), height / (height + 48), 1);
const oldPoint = anchor.clone().project(camera).multiply(padding);
for (let i = 0; i < 2; i++) {
  camera.position.multiplyScalar(.9983);
  slide(true, .2);
  const current = anchor.clone().project(camera).multiply(padding);
  assert(current.applyMatrix4(toOld.value).distanceTo(oldPoint) < 1e-8);
}
camera.position.y = 400;
slide(false);
slide(false);
const draw = renderer.render;
renderer.render = () => { throw Error("capture interrupted"); };
assert.throws(() => slide(false), /capture interrupted/);
renderer.render = draw;
slide(false, 0);
console.log("Aerial motion rejects stale, interrupted and incompatible captures");

// During the awake period after a gesture, require exact camera stability.
// The first motion frame must draw the whole scene again, including turns
// around a fixed eye. Every invocation must still render the dynamic layer.
const { renderCity } = await import("./optics.js");
let native = 0;
renderer.render = root => {
  if (root === scene && terrainLayer.visible) native++;
  else draw(root);
};
function settle(t, expected) {
  const prior = [native, captures, draws];
  camera.updateMatrixWorld();
  renderCity(renderer, scene, camera, renderer.sceneSamples ? 1 : .77, 0, 0, t);
  const delta = [native, captures, draws].map((n, i) => n - prior[i]);
  assert.deepEqual(delta, expected);
  assert(terrainLayer.visible && !scene.children[1].visible && !output);
}
const direct = [1, 0, 0], capture = [0, 1, 1], cached = [0, 0, 1];
Object.defineProperty(navigator, "hardwareConcurrency", { value: 8, configurable: true });
renderer.capabilities = { maxSamples: 4 };
for (const samples of [0, 4]) {
  renderer.sceneSamples = samples;
  camera.position.set(1 + samples, 850, 200);
  settle(6000, direct);
  settle(6016, capture);
  settle(6115, cached);
  settle(6116, capture);
  camera.rotateY(.001);
  settle(6133, direct);
  settle(6150, capture);
  camera.position.x += .0001;
  settle(6167, direct);
  settle(6184, capture);
  camera.zoom += .1;
  camera.updateProjectionMatrix();
  settle(6200, capture);
  settle(6216, cached);
  settle(0, direct);
}
delete navigator.hardwareConcurrency;
console.log("Settled aerial frames refresh within 100 ms and exit on movement");
