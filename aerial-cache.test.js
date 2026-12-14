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
