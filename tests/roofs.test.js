import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { mountRoofs, disposeRoofs } from "../roofs.js";
const original = globalThis.fetch;
globalThis.fetch = async (p) => new Response(await readFile("public" + p));
let count = 0;
let fittings;
try {
  for (const key of Object.keys(
    JSON.parse(await readFile("public/city/index.json")),
  )) {
    const entry = { key, group: new T.Group() };
    const records = JSON.parse(await readFile("public/roofs/" + key + ".json"));
    await mountRoofs(entry);
    const kinds = [...new Set(records.map((r) => r[6]))].sort();
    assert.equal(entry.group.children.length, kinds.length);
    for (const [kind, lod] of entry.group.children.entries()) {
      const mesh = lod.children[0];
      fittings ??= mesh.material;
      assert.equal(mesh.material, fittings);
      assert.equal(mesh.instanceColor, null);
      const rows = records.filter((r) => r[6] === kinds[kind]);
      assert.equal(mesh.count, rows.length);
      const matrix = new T.Matrix4(),
        v = new T.Vector3();
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, matrix);
        assert.ok(matrix.determinant() > 0);
        const [x, y, z, , sx, sz] = rows[i];
        assert.ok(!(x >= -95 && x <= 266 && z >= -560 && z <= 414));
        assert.ok(!(x >= 640 && x <= 830 && z >= 310 && z <= 526));
        const positions = mesh.geometry.attributes.position;
        let min = Infinity,
          max = -Infinity;
        for (let j = 0; j < positions.count; j++) {
          v.fromBufferAttribute(positions, j).applyMatrix4(matrix);
          const gap = v.y - y - sx * (v.x - x) - sz * (v.z - z);
          if (positions.getY(j) < 0) assert.ok(gap < -0.035);
          min = Math.min(min, gap);
          max = Math.max(max, gap);
        }
        assert.ok(min < 0 && max > 0.1 && max < 1.6);
        count++;
      }
    }
    disposeRoofs(entry);
    assert.equal(entry.group.children.length, 0);
    const pending = mountRoofs(entry);
    disposeRoofs(entry);
    await pending;
    assert.equal(entry.group.children.length, 0);
  }
} finally {
  globalThis.fetch = original;
}
console.log(
  "Verified",
  count,
  "roof fittings, attachment, landmark exclusions and disposal",
);

import { kaivokatu } from "../roofs.js";
const assembly = kaivokatu();
assert.ok(assembly.instanceColor);
assert.notEqual(assembly.material, fittings);
assert.equal(assembly.material.uniforms, fittings.uniforms);
assert.equal(assembly.material.vertexShader, fittings.vertexShader);
assert.equal(assembly.material.fragmentShader, fittings.fragmentShader);
assert.ok(assembly.count < 380);
async function roofMesh(name) {
  const bytes = await readFile("public/city/" + name + ".bin");
  const vertices = new Float32Array(
    bytes.buffer,
    bytes.byteOffset,
    bytes.byteLength / 4,
  );
  const g = new T.BufferGeometry();
  g.setAttribute(
    "position",
    new T.InterleavedBufferAttribute(
      new T.InterleavedBuffer(vertices, 5),
      3,
      0,
    ),
  );
  return new T.Mesh(g);
}
const base = JSON.parse(await readFile("public/city/index.json"))["9327-4742"];
for (const names of [
  Array.from({ length: base.parts }, (_, i) => "9327-4742-" + i),
  ["detail/17-74616-37939", "detail/17-74617-37939"],
]) {
  const mesh = await Promise.all(names.map(roofMesh));
  let posts = 0;
  for (let i = 0; i < assembly.count; i++) {
    const m = new T.Matrix4();
    assembly.getMatrixAt(i, m);
    const p = new T.Vector3(),
      size = new T.Vector3();
    m.decompose(p, new T.Quaternion(), size);
    assert.ok(m.determinant() > 0);
    if (size.y < 1) continue;
    const ray = new T.Raycaster(
      new T.Vector3(p.x, 70, p.z),
      new T.Vector3(0, -1, 0),
    );
    const surface = ray.intersectObjects(mesh)[0]?.point.y;
    assert.ok(
      Math.abs(surface - p.y) < size.y / 2,
      [p.x, p.y, p.z, size.y, surface].join(),
    );
    posts++;
  }
  assert.ok(posts > 100);
  console.log(
    posts,
    "Kaivokatu posts and equipment bases on",
    names.length,
    "mesh parts",
  );
}
