import assert from "node:assert/strict";
import { crownMesh } from "../branchwork.js";

const mesh = crownMesh();
const { position, normal, uv } = mesh.attributes;
assert.equal(position.count, normal.count);
assert.equal(position.count, uv.count);
assert(mesh.index.count / 3 < 2000);
assert.deepEqual(crownMesh().attributes.position.array, position.array);
assert(mesh.boundingSphere.radius < 1.6);
let leaves = 0;
for (let i = 0; i < mesh.index.count; i += 3) {
  const a = mesh.index.getX(i);
  const leaf = uv.getX(a) >= 0;
  if (leaf) leaves++;
  for (let j = 0; j < 3; j++) {
    const k = mesh.index.getX(i + j);
    assert(k >= 0 && k < position.count);
    assert.equal(uv.getX(k) >= 0, leaf);
    if (leaf) assert(position.getY(k) > -0.95);
    assert(
      Math.abs(Math.hypot(normal.getX(k), normal.getY(k), normal.getZ(k)) - 1) <
        1e-5,
    );
  }
}
assert(leaves > 500);
console.log(
  "Tree mesh",
  mesh.index.count / 3,
  "triangles including",
  leaves,
  "foliage triangles",
);

// Worst-case displacement in fineMaterial. Pine taper and the wide
// broadleaf / drooping variants are mutually exclusive.
const sway = Math.hypot(.076 + .012 * 1.3, .065 + .006 * 1.3);
for (let i = 0; i < position.count; i++) {
  const r = Math.hypot(position.getX(i), position.getZ(i));
  const y = position.getY(i);
  assert(Math.abs(y) + .088 + .18 + .37 < 2);
  assert(r * (1 + .088 + .138) + sway < 1.65);
  const taper = Math.max(Math.abs(.91 - .63 * (y - .088 - .025)), Math.abs(.91 - .63 * (y + .088)));
  assert(r * 1.088 * taper + sway < 2.5);
}
