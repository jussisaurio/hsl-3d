import {
  terminal,
  compileTerminal,
  terminalSurvey,
} from "../domain/west-terminal.js";
import { keyAt, localTile, tileSize } from "../domain/grid.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { terminalFrame, terminalParts } from "../terminal-frame.js";
import { terminalPavingGLSL } from "../west-terminal.js";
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

// Removing one wing's supports must leave the opposite wing unchanged,
// even when the facade construction order changes.
const pierMatrices = (model) =>
  terminalParts(model)
    .filter(
      ({ mat }) =>
        Math.abs(new T.Vector3().setFromMatrixScale(mat).y - 10.48) < 0.001,
    )
    .map(({ mat }) => mat.elements);
const eastOnly = {
  ...terminal,
  faces: [...terminal.faces]
    .reverse()
    .map((face) => (face.id === "westWing" ? { ...face, piers: [] } : face)),
};
const eastPiers = pierMatrices(terminal).filter((matrix) => {
  const centre = new T.Vector3().setFromMatrixPosition(
    new T.Matrix4().fromArray(matrix),
  );
  return (
    (centre.x - terminal.x) * terminal.east +
      (centre.z - terminal.z) * terminal.south >
    terminal.hallAxis
  );
});
assert.equal(eastPiers.length, 3);
assert.deepEqual(pierMatrices(eastOnly), eastPiers);

// Shift and rotate the survey across a tile seam. All four finish-zone
// corners must select their shader, including an added gallery to the west.
const moved = compileTerminal({
  ...terminalSurvey,
  x: -40,
  z: 8,
  east: 0.6,
  south: -0.75,
  galleries: [...terminalSurvey.galleries, [-500, -480, -28, 99]],
});
for (const site of [terminal, moved]) {
  const [tileX, tileZ] = localTile(site.tile);
  assert.deepEqual(site.tileOrigin, [
    site.x - tileX * tileSize,
    site.z - tileZ * tileSize,
  ]);
  for (const [left, right, near, far] of [
    site.hall,
    site.apron,
    ...site.galleries,
  ]) {
    for (const u of [left, right])
      for (const v of [near, far]) {
        const [x, z] = site.toScene(u, v);
        assert(site.tiles.has(keyAt(x, z)));
        const dx = x - site.x,
          dz = z - site.z;
        assert(Math.abs(dx * site.east + dz * site.south - u) < 1e-9);
        assert(Math.abs(dz * site.east - dx * site.south - v) < 1e-9);
      }
  }
}
assert.deepEqual(terminal.tileOrigin, [1075, 298]);
assert.throws(
  () => compileTerminal({ ...terminalSurvey, east: 0, south: 0 }),
  /axes/,
);
assert.throws(
  () =>
    compileTerminal({
      ...terminalSurvey,
      faces: [{ ...terminal.faces[0], piers: [1.01] }],
    }),
  /face/,
);
// A define here gives the harbour a ground program of its own, and the map
// stands still for a quarter of a second while the driver builds it.
assert(terminalPavingGLSL.includes("if(portApron)") && !terminalPavingGLSL.includes("#if"));
