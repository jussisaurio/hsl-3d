import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { plantTrees, streetTrees } from "./tree-register.js";
import { loadTerrain } from "./terrain.js";

// Exercise the real tile LOD with the municipal tree register. Only the
// DOM texture constructors are stubbed, leaving Three's buffers intact.
global.fetch = async (path) => new Response(await readFile("public" + path));
const brush = new Proxy({}, { get: () => () => {} });
global.document = { createElement: () => ({ getContext: () => brush }) };
T.TextureLoader.prototype.load = () => new T.Texture();
const { vegetation } = await import("./vegetation.js");
await loadTerrain();
const key = "9327-4742";
const points = plantTrees(await streetTrees(key), []);
const n = points.length / 5;
const group = new T.Group();
const update = vegetation(group, key, points, new Uint8Array(n),
  new Uint8Array(n).fill(255), new Uint16Array(n));
const [lod] = group.children;
const [planted, far, mirror] = lod.children;
const [near, roots] = planted.children;
const camera = new T.PerspectiveCamera();
let before = 0, after = 0;
const center = new T.Vector3();
for (const x of [275, 295, 314, 316, 850, -15, 1230, 305]) {
  camera.position.set(x, 135, 350);
  update(camera);
  lod.update(camera);
  assert(far.visible && planted.visible);
  assert.equal(far.count, n);
  assert.equal(mirror.instanceMatrix, far.instanceMatrix);
  assert.equal(roots.instanceMatrix, far.instanceMatrix);
  before += n * (near.geometry.attributes.position.count + far.geometry.attributes.position.count);
  after += near.count * near.geometry.attributes.position.count + n * far.geometry.attributes.position.count;
  let k = 0;
  for (let i = 0; i < n; i++) {
    center.fromArray(far.instanceMatrix.array, i * 16 + 12).add(lod.position);
    if (k < near.count && near.instanceMatrix.array[k * 16 + 12] === center.x - lod.position.x &&
        near.instanceMatrix.array[k * 16 + 14] === center.z - lod.position.z) {
      assert.equal(near.instanceColor.getX(k++), far.instanceColor.getX(i));
    } else {
      assert(center.distanceTo(camera.position) > 293, "Missing a tree in the blend zone");
    }
  }
  assert.equal(k, near.count);
}
assert(after < before / 2);
// Fine foliage can promote a tree while the camera remains inside the
// guard band. Its low-detail counterpart must fade without a matrix upload.
const revision = near.instanceMatrix.version;
const old = near.instanceColor.getX(0);
for (let i = 0; i < n; i++)
  far.instanceColor.setX(i, far.instanceColor.getX(i) + 1);
far.instanceColor.needsUpdate = true;
lod.update(camera);
assert.equal(near.instanceMatrix.version, revision);
assert.equal(near.instanceColor.getX(0), Math.fround(old + 1));
camera.position.y = 500;
lod.update(camera);
assert(!planted.visible && far.visible);
camera.position.y = 2000;
lod.update(camera);
assert(!planted.visible && !far.visible);
console.log("Central tile canopy vertices submitted over eight views", { n, before, after });
