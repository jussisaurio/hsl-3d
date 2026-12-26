import "../tools/in-turn.js";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { extrude } from "../buildings.js";
import { packBuildings } from "../building-mesh.js";
import { surveyBounds } from "../survey-view.js";

const fields = { xyz: 3, normals: 3, wall: 1 };
function bytes(mesh) {
  return Object.keys(fields).reduce((n, k) => n + mesh[k].byteLength, 0);
}
// Compare the multiset of oriented triangles, including seams and
// duplicates. The packed ordering intentionally differs from the source.
function triangles(mesh, index) {
  const values = [];
  const length = index?.length ?? mesh.xyz.length / 3;
  const attributes = Object.entries(fields);
  for (let i = 0; i < length; i += 3) {
    const row = [];
    for (let j = i; j < i + 3; j++) {
      const v = index ? index[j] : j;
      for (const [field, n] of attributes)
        for (let k = 0; k < n; k++) row.push(mesh[field][v * n + k]);
    }
    values.push(row.join(","));
  }
  return values.sort();
}
let before = 0,
  after = 0,
  faces = 0;
for (const file of readdirSync("public/tiles").filter((f) =>
  f.endsWith(".pbf"),
)) {
  const key = file.slice(0, -4);
  const layer = new VectorTile(
    new PbfReader(readFileSync("public/tiles/" + file)),
  ).layers.building;
  if (!layer) continue;
  const mesh = extrude(layer, key);
  const expected = triangles(mesh);
  before += bytes(mesh);
  const index = packBuildings(mesh);
  faces += index.length / 3;
  after +=
    bytes(mesh) +
    index.byteLength +
    surveyBounds(mesh.xyz, 3, index).byteLength;
  assert.deepEqual(triangles(mesh, index), expected, key);
}
console.log({ faces, before, after });
assert(faces > 0 && after < before);
