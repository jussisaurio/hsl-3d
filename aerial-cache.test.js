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
camera.position.y = 400;
slide(false);
slide(false);
const draw = renderer.render;
renderer.render = () => { throw Error("capture interrupted"); };
assert.throws(() => slide(false), /capture interrupted/);
renderer.render = draw;
slide(false, 0);
console.log("Aerial motion rejects stale, interrupted and incompatible captures");
