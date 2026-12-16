import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
import * as T from "three";
import {
  openArcade,
  installBookshop,
  shopPage,
  fittings,
} from "../kirjatalo.js";
const b = read("public/city/detail/" + shopPage + ".bin");
const a = new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4),
  v = a.slice();
assert(openArcade(v));
assert.deepEqual(a.slice(0, 420), v.slice(0, 420));
assert.deepEqual(a.slice(510), v.slice(510));
for (let i = 420; i < 510; i += 5) {
  assert.equal(a[i], v[i]);
  assert.equal(a[i + 2], v[i + 2]);
  assert(v[i + 1] >= 10.629 && v[i + 3] >= a[i + 3] && v[i + 3] <= 0.365);
}
const copy = v.slice();
assert(!openArcade(v));
assert.deepEqual(v, copy);
const { solids, glass } = fittings();
assert.equal(glass.length, 14);
for (const {
  matrix,
  region: [x, y, w, h],
} of [...solids, ...glass]) {
  assert(matrix.determinant() > 0);
  assert(x >= 0 && y >= 0 && x + w <= 2048 && y + h <= 1024);
}
const parent = new T.Group();
const release = installBookshop(parent, { value: null });
const shop = parent.children[0];
assert.equal(shop.children.length, 2);
assert(shop.children[0].layers.isEnabled(1));
assert(!shop.children[1].layers.isEnabled(1));
let disposed = 0;
for (const mesh of shop.children) {
  for (const obj of [mesh, mesh.geometry, mesh.material])
    obj.addEventListener("dispose", () => disposed++);
}
release();
assert.equal(disposed, 6);
assert.equal(parent.children.length, 0);
console.log(
  solids.length,
  "shop components and",
  glass.length,
  "panes in two draws",
);
