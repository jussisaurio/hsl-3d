import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { preparePage } from "./detail-mesh.js";
import { flatDetail } from "./detail-flat.js";
import { surveyBounds } from "./survey-view.js";
const first = process.argv.includes("--first");
const json = (path) =>
  JSON.parse(readFileSync("public/city/" + path + ".json"));
const walls = { ...json("walls/index"), ...json("walls/blocks") };
const central = new Set(json("detail/index").map((p) => p.key));
let pages = 0,
  corners = 0,
  used = 0,
  oldBytes = 0,
  bytes = 0,
  largest = 0,
  regressions = 0;
for (const file of readdirSync("public/city/detail")) {
  if (!/^[0-9-]+\.bin$/.test(file)) continue;
  const key = file.slice(0, -4),
    groups = walls[key] ?? [];
  const source = new Blob([readFileSync("public/city/detail/" + file)]);
  const mesh = await preparePage({ source, key, centre: central.has(key) });
  const { indices, vertices, normals } = flatDetail(mesh, groups, first);
  const owners = new Uint32Array(indices.length);
  const slots = new Int32Array(vertices.length / 5).fill(-1);
  let owner = 0;
  for (const group of groups)
    for (const [first, n] of group.spans)
      owners.fill(++owner, first, first + n);
  const v = new Float32Array(mesh.vertices.length),
    f = new Float32Array(mesh.normals.length);
  for (let i = 0; i < indices.length; i++) {
    const j = indices[i],
      k = indices[i - (i % 3) + (first ? 0 : 2)];
    if (slots[j] !== -1) assert.equal(slots[j], owners[i]);
    slots[j] = owners[i];
    for (let d = 0; d < 5; d++) v[i * 5 + d] = vertices[j * 5 + d];
    for (let d = 0; d < 3; d++) f[i * 3 + d] = normals[k * 3 + d];
  }
  assert.deepEqual(v, mesh.vertices);
  assert.deepEqual(f, mesh.normals);
  assert.deepEqual(surveyBounds(vertices, 5, indices), mesh.boxes);
  const size = vertices.byteLength + normals.byteLength + indices.byteLength;
  const old = mesh.vertices.byteLength + mesh.normals.byteLength;
  if (size >= old) regressions++;
  oldBytes += old;
  bytes += size;
  pages++;
  corners += indices.length;
  used += vertices.length / 5;
  largest = Math.max(largest, indices.length);
}
console.log({ pages, corners, used, oldBytes, bytes, largest, regressions });
assert.equal(pages, 305);
assert.equal(regressions, 0);
assert(bytes < oldBytes * (first ? 0.7 : 0.6));
