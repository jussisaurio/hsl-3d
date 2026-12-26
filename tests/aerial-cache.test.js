import assert from "node:assert/strict";
import * as T from "three";
import { renderAerial, terrainLayer } from "../aerial-cache.js";
import { daylight } from "../lighting.js";
import { ownMotion } from "../lit-shader.js";
import { renewPart } from "../presentation/kept-view.js";
const scene = new T.Scene();
scene.add(terrainLayer);
const camera = new T.PerspectiveCamera();
let draws = 0,
  captures = 0,
  output = null;
const renderer = {
  domElement: { width: 1024, height: 600 },
  // Without a card that can repeat draws, Three draws the city each time.
  getContext: () => ({}),
  getClearColor: color => color,
  getClearAlpha: () => 1,
  setClearColor() {},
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
function checkPadding(pixels) {
  const u = scene.children[1].material.uniforms;
  assert.equal(u.border.value, pixels);
  for (const axis of ["width", "height"]) {
    const expected = renderer.domElement[axis] + pixels * 2;
    assert.equal(u.image.value.image[axis], expected);
  }
}
checkPadding(0);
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

// A part of a kept view is drawn on the very pixels it has in the whole one,
// and nothing beside it is cleared or resolved.
{
  const plain = renderer.render, w = 900, h = 600, part = [0.31, 0.12, 0.64, 0.4];
  const options = { width: w, height: h };
  const spot = new T.Vector4(12, 3, -40, 1);
  let seen;
  renderer.render = (root, lens) => {
    if (root === terrainLayer) seen = {
      lens: lens.projectionMatrix.clone(), viewport: output.viewport.clone(), scissor: output.scissorTest && output.scissor.clone(),
      shift: ownMotion.value.clone(),
    };
    plain(root);
  };
  full.setSize(w + 36, h + 36);
  full.viewport.set(0, 0, w, h);
  renderAerial(renderer, scene, camera, 690, full, false, 0, options);
  const whole = seen;
  assert.equal(whole.scissor, false);
  seen = null;
  renderAerial(renderer, scene, camera, 700, full, false, Infinity, options);
  assert.equal(seen, null, "kept");
  ownMotion.value.set(2e-4, -3e-4, 0);
  renderAerial(renderer, scene, camera, 710, full, false, Infinity, { ...options, part, renew: renewPart });
  const { viewport: v, scissor } = seen;
  assert.deepEqual(scissor.toArray(), v.toArray());
  assert(v.x <= part[0] * w - 1 && v.y <= part[1] * h - 1 && v.x + v.z >= part[2] * w + 1 && v.y + v.w >= part[3] * h + 1);
  assert(v.z * v.w < w * h * 0.12);
  const pixel = (matrix, box) => {
    const at = spot.clone().applyMatrix4(camera.matrixWorldInverse).applyMatrix4(matrix);
    return [box.x + (at.x / at.w / 2 + 0.5) * box.z, box.y + (at.y / at.w / 2 + 0.5) * box.w, at.z / at.w];
  };
  const [a, b] = [pixel(whole.lens, whole.viewport), pixel(seen.lens, v)];
  a.forEach((value, i) => assert(Math.abs(value - b[i]) < 1e-6, `${a} ${b}`));
  // Moving things take the shift back by as many pixels as before.
  assert(Math.abs(seen.shift.x * v.z - 2e-4 * w) < 1e-9 && Math.abs(seen.shift.y * v.w + 3e-4 * h) < 1e-9);
  assert.deepEqual(ownMotion.value.toArray(), [2e-4, -3e-4, 0]);
  assert.deepEqual(full.viewport.toArray(), [0, 0, w, h]);
  assert.equal(full.scissorTest, false);
  ownMotion.value.set(0, 0, 1);
  renderer.render = plain;
}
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
checkPadding(24);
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
const { renderCity, loadMovingLayer } = await import("../optics.js");
await loadMovingLayer();
let native = 0;
renderer.render = root => {
  if (root === scene && terrainLayer.visible) native++;
  else draw(root);
};
function settle(t, expected, maxAge) {
  const prior = [native, captures, draws];
  camera.updateMatrixWorld();
  renderCity(renderer, scene, camera, renderer.sceneSamples ? 1 : .77, 0, 0, t, maxAge);
  const delta = [native, captures, draws].map((n, i) => n - prior[i]);
  assert.deepEqual(delta, expected);
  assert(terrainLayer.visible && !scene.children[1].visible && !output);
}
const direct = [1, 0, 0], capture = [0, 1, 1], cached = [0, 0, 1];
Object.defineProperty(navigator, "hardwareConcurrency", { value: 8, configurable: true });
renderer.capabilities = { maxSamples: 4 };
// The passes are linked once, and nothing is drawn until they are.
Object.assign(renderer, {
  compile() {}, info: { programs: [] }, properties: { get: () => ({}) }, getContext: () => ({ whole: async () => {} }),
  getRenderTarget: () => output, getScissorTest: () => false, setScissorTest() {}, getScissor: (area) => area, setScissor() {},
});
settle(5900, [0, 0, 0]);
await new Promise(setImmediate);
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
  camera.position.y = 3;
  settle(6300, direct, 46);
  settle(6316, capture, 46);
  settle(6361, cached, 46);
  settle(6362, capture, 46);
  camera.rotateY(.00001);
  settle(6378, direct, 46);
  settle(6394, capture, 46);
  terrainLayer.add(new T.Group());
  settle(6410, capture, 46);
  settle(0, direct);
}
delete navigator.hardwareConcurrency;
console.log("Settled aerial frames refresh within 100 ms and exit on movement");

// Mounted tiles have fixed transforms. A late roof LOD or municipal
// detail page is complete when attached and must be ready even if the
// next pass is a reflection before the next primary camera update.
const { lockTile } = await import("../aerial-cache.js");
const tile = new T.Group(), base = new T.Object3D();
tile.position.set(1216, 0, -1216);
tile.add(base);
base.position.set(7, 8, 9);
terrainLayer.add(tile);
lockTile(tile);
assert.deepEqual(base.matrixWorld.elements.slice(12, 15), [1223,8,-1207]);
const other = new T.Object3D();
terrainLayer.add(other);
const detail = new T.Group(), sign = new T.Object3D();
detail.position.set(30, 2, 20);
detail.rotation.y = Math.PI / 2;
detail.add(sign);
sign.position.z = 5;
frame(8100, captures + 1);
frame(8110, captures);
tile.add(detail);
assert.deepEqual(sign.matrixWorld.elements.slice(12, 15), [1251,2,-1196]);
frame(8120, captures + 1);
frame(8130, captures);
let visits = 0;
for (const node of [base, detail, sign]) node.updateMatrixWorld = () => visits++;
for (let i=0;i<60;i++) {
  other.position.x = i;
  scene.updateMatrixWorld(true);
  assert.equal(other.matrixWorld.elements[12], i);
}
assert.equal(visits, 0);
detail.removeFromParent();
frame(8140, captures + 1);
console.log("Late scenery updated on attachment with zero tile descendant visits across 60 world updates");

// On desktop the terrain stays in the multisample target. The pipeline
// must read the dynamic layer from a distinct, same-sized destination.
const { releaseAerial } = await import("../aerial-cache.js");
daylight.value = false;
camera.position.set(0, 720, 0);
camera.rotation.set(-0.7, 0, 0);
camera.clearViewOffset();
camera.updateProjectionMatrix();
function desktop(t, fresh) {
  camera.position.x += 2;
  camera.updateMatrixWorld();
  const prior = captures;
  const source = renderAerial(renderer, scene, camera, t, full, true, 37);
  assert.equal(captures - prior, Number(fresh));
  assert.equal(output, source);
  assert.notEqual(source, full);
  assert.equal(source.width, renderer.domElement.width);
  const u = scene.children[1].material.uniforms;
  assert.equal(u.image.value, full.texture);
  assert.equal(u.depths.value, full.depthTexture);
  assert.equal(u.fresh.value, fresh);
  assert.equal(u.inverseSize.value.x, 1 / (source.width + 2 * u.border.value));
}
desktop(9000, true);
releaseAerial(new T.WebGLRenderTarget());
desktop(9016, false);
desktop(9032, false);
desktop(9048, true);
releaseAerial(full);
desktop(9064, true);
desktop(9101, true);
camera.rotateY(.1);
desktop(9117, true);
frame(9133, captures + 1, full);
desktop(9149, true);
console.log("Desktop pan preserves the original MSAA scenery until another pass overwrites it");

// Exercise the real pipeline across motion boundaries. The MSAA target
// must stay allocated through pans and the post passes must sample only
// the rendered rectangle, even after the viewport shrinks again.
Object.defineProperty(navigator, "hardwareConcurrency", { value: 8, configurable: true });
const lens = new T.PerspectiveCamera(45, 1766 / 1103, 1, 90000);
lens.position.set(0,720,1168);
lens.lookAt(0,0,0);
renderer.domElement = { width:1766, height:1103 };
renderer.sceneSamples = 4;
let msaa, disposals = 0, moving, terrainDraws, finalPass;
renderer.render = root => {
  if (root === terrainLayer || (root === scene && terrainLayer.visible)) {
    if (!msaa) {
      msaa = output;
      msaa.addEventListener("dispose", () => disposals++);
    }
    assert.equal(output, msaa);
    const extra = daylight.value ? 36 : 68;
    assert.equal(msaa.width, 1766 + extra);
    assert.equal(msaa.height, 1103 + extra);
    assert.equal(msaa.viewport.z, moving ? msaa.width : 1766);
    assert.equal(msaa.viewport.w, moving ? msaa.height : 1103);
    terrainDraws++;
  } else if (root === scene) {
    assert.equal(output.width, 1766);
    assert.notEqual(output, msaa);
    assert.equal(scene.children[1].material.uniforms.cubic.value, daylight.value);
  } else if (!output) {
    const { sourceScale } = root.material.uniforms;
    assert.equal(sourceScale.value.x, moving ? 1 : 1766 / msaa.width);
    assert.equal(sourceScale.value.y, moving ? 1 : 1103 / msaa.height);
    finalPass = true;
  }
};
function panFrame(t, distance, expectMoving, fresh) {
  moving = expectMoving;
  finalPass = false;
  terrainDraws = 0;
  lens.position.x += distance;
  lens.updateMatrixWorld();
  renderCity(renderer, scene, lens, 1, 0, t);
  assert(finalPass);
  assert.equal(terrainDraws, Number(fresh));
}
daylight.value = true;
panFrame(0,0,false,true);
panFrame(10000,5,true,true);
panFrame(10016,5,true,false);
panFrame(10032,5,true,true); // 10 m since capture exceeds daytime bound
panFrame(10048,35,false,true);
panFrame(10064,2,true,true);
panFrame(10080,2,true,false);
panFrame(10096,2,true,false);
panFrame(0,0,false,true);
assert.equal(disposals,0);
daylight.value = false;
panFrame(10112,5,true,true);
panFrame(10128,5,true,false);
panFrame(10144,5,true,false);
assert.equal(disposals,1);
delete navigator.hardwareConcurrency;
console.log("Aerial targets survive motion and refresh on lighting changes");
