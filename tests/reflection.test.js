import assert from "node:assert/strict";
import * as T from "three";
import { reflectBank, reflectGrove } from "../reflected-bank.js";
import { updateReflection, reflectionUniforms } from "../reflection.js";
import { daylight, setSkyTime } from "../lighting.js";

const scene = new T.Scene();
const water = new T.Mesh(new T.PlaneGeometry(10, 10));
water.position.set(1216, 0, 2432);
const grid = new Float32Array(4);
assert.equal(reflectBank(scene, water, grid), undefined);
grid[1] = 7;
water.onBeforeRender = () => {};
water.onAfterRender = () => {};
const bank = reflectBank(scene, water, grid);
assert.equal(bank.onBeforeRender, water.onBeforeRender);
assert.equal(bank.onAfterRender, water.onAfterRender);
assert.equal(bank.geometry, water.geometry);
assert.equal(bank.material.side, T.FrontSide);
assert(bank.position.equals(water.position));
const source = new T.InstancedMesh(
  new T.PlaneGeometry(2, 2),
  new T.MeshBasicMaterial(),
  3,
);
source.setColorAt(0, new T.Color(0.2, 0.3, 0.2));
const lod = new T.LOD();
lod.addLevel(source, 0);
const grove = reflectGrove(lod, source);
assert.equal(lod.levels.length, 1);
assert.equal(grove.instanceMatrix, source.instanceMatrix);
assert.equal(grove.instanceColor, source.instanceColor);
assert.equal(grove.count, source.count);
for (const mesh of [bank, grove]) {
  assert.equal(mesh.layers.mask, 1 << 2);
  assert(!Object.hasOwn(mesh.material.uniforms, "shoreImage"));
}
const camera = new T.PerspectiveCamera(45, 1.6, 0.5, 5000);
camera.position.set(0, 12, 16);
camera.lookAt(0, 0, -20);
let target = null,
  draws = 0;
const renderer = {
  getRenderTarget: () => target,
  setRenderTarget: (r) => (target = r),
  getClearAlpha: () => 1,
  getClearColor: () => {},
  setClearColor: () => {},
  render(s, c) {
    assert(c.layers.test(bank.layers));
    assert(c.layers.test(grove.layers));
    assert(!c.layers.test(water.layers));
    assert.equal(c.position.y, -12);
    assert(target.texture.generateMipmaps);
    draws++;
  },
};
const render = (t) => {
  camera.updateMatrixWorld();
  updateReflection(renderer, scene, camera, 60, 1, t, true);
  assert.equal(target, null);
};
Object.defineProperty(globalThis, "navigator", {
  value: { hardwareConcurrency: 8 },
});
render(0);
assert.equal(draws, 1);
assert.equal(reflectionUniforms.shoreStrength.value, 1);
const saved = reflectionUniforms.shoreProject.value.clone();
render(100);
assert.equal(draws, 1);
camera.rotateY(0.06);
render(120);
assert.equal(draws, 2);
assert(!saved.equals(reflectionUniforms.shoreProject.value));
camera.rotateY(0.5);
render(131);
assert.equal(draws, 3);
camera.aspect = 0.55;
camera.updateProjectionMatrix();
render(142);
assert.equal(draws, 4);
daylight.value = !daylight.value;
render(150);
assert.equal(draws, 5);
camera.lookAt(0, 60, -10);
render(162);
assert.equal(reflectionUniforms.shoreStrength.value, 0);
assert.equal(draws, 5);
camera.lookAt(0, 0, -20);
render(175);
assert.equal(draws, 6);
setSkyTime(Date.parse("2026-06-21T18:30Z"));
render(200);
assert.equal(draws, 6, "a moving sun does not force a capture every frame");
render(270);
assert.equal(draws, 7, "a moving sun refreshes the water");
console.log(
  "Mirror terrain, shared tree transforms, mipmaps, stationary orbit and camera cuts passed",
);
