import assert from "node:assert/strict";
import * as T from "three";
import { reflectBank, reflectGrove } from "../reflected-bank.js";
import { invalidateReflection, updateReflection, reflectionUniforms } from "../reflection.js";
import { daylight, setSkyTime } from "../lighting.js";
import { floodTile, drainTile, lookForWater } from "../water-view.js";
import { roofArea, roofCell } from "../domain/roof-grid.js";
import { tileSize } from "../domain/grid.js";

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
camera.updateMatrixWorld();
// Dry ground beside the sea is as low as the sea. Only drawn water counts.
const wet = new Uint8Array((128 * 128) / 8).fill(255), roofs = new Uint8Array(roofArea);
const around = [[0, 0], [-1, 0], [0, -1], [-1, -1]];
assert.equal(lookForWater(camera, 500).share, 0);
for (const [a, b] of around) floodTile(a, b, wet, roofs);
const { share, reach } = lookForWater(camera, 500);
assert(share > 0.5 && reach > 60 && reach <= 500);
// A row of houses in front of the camera hides the water behind it.
const tall = new Uint8Array(roofArea);
for (let x = 0; x < tileSize; x += 2)
  for (let z = 1; z < 11; z += 2) tall[roofCell(x, z)] = 30;
for (const [a, b] of around) floodTile(a, b, wet, b ? roofs : tall);
assert(lookForWater(camera, 500).share < 0.1);
for (const [a, b] of around) floodTile(a, b, wet, roofs);
// A tile that leaves takes only its own water along.
drainTile(0, 0, new Uint8Array(1));
assert.equal(lookForWater(camera, 500).share, share);
let target = null,
  draws = 0;
let parallel = false, compiled;
const renderer = {
  extensions: { has: () => parallel },
  properties: new Map([[bank.material, {}], [grove.material, {}]]),
  compileAsync(set, c, s) {
    compiled = [];
    set.traverse((o) => compiled.push(o));
    assert(target && s === scene && !c.layers.test(water.layers));
    return link;
  },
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
// New mirror materials link first, and the old picture stays meanwhile.
let done;
const link = new Promise((resolve) => (done = resolve));
// Frames as microtasks: all that follows the link is over by the next turn of
// the event loop, however busy the machine is.
globalThis.requestAnimationFrame = queueMicrotask;
parallel = true;
scene.add(bank, grove);
invalidateReflection();
render(400);
assert.equal(draws, 7);
assert.deepEqual(compiled, [bank, grove]);
assert.equal(reflectionUniforms.shoreStrength.value, 1);
done();
await new Promise(setImmediate);
render(410);
assert.equal(draws, 8);
// A puddle of sea in a corner of the picture is not worth a second view.
const drop = new Uint8Array(wet.length);
drop[(127 * 128) >> 3] = 1;
for (const [a, b] of around) floodTile(a, b, b < 0 && a === 0 ? drop : undefined, roofs);
camera.rotateY(0.3);
render(500);
assert.equal(reflectionUniforms.shoreStrength.value, 0);
assert.equal(draws, 8);
console.log(
  "Mirror terrain, shared tree transforms, mipmaps, stationary orbit and camera cuts passed",
);
