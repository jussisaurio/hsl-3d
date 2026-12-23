import { walkerMeshError } from "./visibility.js";
import { MeshoptSimplifier } from "three/addons/libs/meshopt_simplifier.module.js";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { person } from "./pedestrian-model.js";
import { headParts } from "./domain/head-parts.js";

// Keep the close mesh's exact vertex attributes. Collapse edges offline
// within one articulated part at a time, never across animation boundaries.
await MeshoptSimplifier.ready;
const mesh = person(true);
const { position, normal, joint } = mesh.attributes;
const source = mesh.index.array;
const result = [];
// Hair stores its row in the side slot. It is still one part.
const part = (i) => joint.getX(i) * 3 + (joint.getX(i) === headParts.hair.joint ? 0 : joint.getY(i));
for (let start = 0, end; start < source.length; start = end) {
  const id = part(source[start]);
  end = start + 1;
  while (end < source.length && part(source[end]) === id) end++;
  assert.equal((end - start) % 3, 0);
  const [indices, error] = MeshoptSimplifier.simplifyWithAttributes(
    source.subarray(start, end),
    position.array,
    3,
    normal.array,
    3,
    [0.002, 0.002, 0.002],
    null,
    Math.ceil((end - start) / 30) * 3,
    walkerMeshError,
    ["Sparse", "ErrorAbsolute"],
  );
  assert(error <= walkerMeshError + 0.00001 && indices.length > 0);
  assert(indices.every((i) => i < position.count && part(i) === id));
  result.push(...indices);
}
const bytes = Buffer.from(new Uint16Array(result).buffer);
const file = new URL("./walker-mid.bin", import.meta.url);
assert(result.length < source.length * 0.49);
if (process.argv.includes("--write")) writeFileSync(file, bytes);
else
  assert.deepEqual(
    readFileSync(file),
    bytes,
    "Regenerate with node compile-walker.js --write",
  );
console.log(
  "Walker triangles",
  source.length / 3,
  "→",
  result.length / 3,
  "vertices",
  position.count,
  "→",
  new Set(result).size,
);
