import assert from "node:assert/strict";
import { crownMesh } from "./branchwork.js";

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
