import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { terminalFrame, terminalParts } from "../terminal-frame.js";
const parts = terminalParts(),
  mesh = terminalFrame(new T.Texture());
assert.equal(mesh.count, parts.length);
assert.equal(mesh.geometry.attributes.emit.count, parts.length);
assert(mesh.layers.isEnabled(1) && mesh.layers.isEnabled(2));
const atlas = (key) => {
  const data = readFileSync("public/city/" + key + ".bin");
  const g = new T.BufferGeometry();
  g.setAttribute(
    "position",
    new T.InterleavedBufferAttribute(
      new T.InterleavedBuffer(
        new Float32Array(data.buffer, data.byteOffset, data.length / 4),
        5,
      ),
      3,
      0,
    ),
  );
  return new T.Mesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide }));
};
const base = atlas("9325-4744-0");
const detail = atlas("detail/9325-4744-15-18651-9488");
for (const survey of [base, detail]) {
  let piers = 0,
    fins = 0;
  for (const { mat } of parts) {
    assert(mat.determinant() > 0);
    const c = new T.Vector3().setFromMatrixPosition(mat),
      s = new T.Vector3().setFromMatrixScale(mat);
    if (Math.abs(s.y - 10.48) < 0.001) {
      const hits = new T.Raycaster(c, new T.Vector3(0, 1, 0)).intersectObject(
        survey,
      );
      assert(
        hits.length && Math.abs(hits[0].point.y - 11.59) < 0.04,
        JSON.stringify(c),
      );
      piers++;
    }
    if (Math.abs(s.y - 16.35) < 0.001) {
      const hits = new T.Raycaster(
        c,
        new T.Vector3(-0.469, 0, 0.883).normalize(),
      ).intersectObject(survey);
      assert(hits.length && hits[0].distance < 0.15, JSON.stringify(c));
      fins++;
    }
  }
  assert.equal(piers, 6);
  assert.equal(fins, 19);
}
console.log(
  parts.length,
  "terminal parts, six piers and 19 entrance mullions verified on both meshes",
);
