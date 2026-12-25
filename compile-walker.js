import { walkerMeshError } from "./visibility.js";
import { MeshoptSimplifier } from "three/addons/libs/meshopt_simplifier.module.js";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { person } from "./pedestrian-model.js";
import { curtainPoint, headParts } from "./domain/head-parts.js";

// Keep the close mesh's exact vertex attributes. Collapse edges offline
// within one articulated part at a time, never across animation boundaries.
await MeshoptSimplifier.ready;
const mesh = person(true);
const { position, normal, joint } = mesh.attributes;
const source = mesh.index.array;
const result = [];
// Long hair is judged where the shader hangs it. At rest it is a film of
// strands on the crown, too thin to see from this far.
const shape = position.array.slice();
for (let i = 0; i < position.count; i++)
  if (joint.getX(i) === headParts.locks.joint && joint.getY(i) > 0.5) shape.set(curtainPoint(joint.getY(i)), i * 3);
// Hair, long hair, ears, collars and straps store their row in the side slot. Each is one part.
const rows = new Set([headParts.hair.joint, headParts.ear.joint, headParts.locks.joint, 10, 20, 28]);
const part = (i) => joint.getX(i) * 3 + (rows.has(joint.getX(i)) ? 0 : joint.getY(i));
// The shader closes these two sleeve rings into the hem of a short sleeve,
// and turns each strap into two legs of a dog.
const hem = Uint8Array.from({ length: position.count }, (_, i) =>
  joint.getX(i) === 20 || joint.getX(i) === 7 && position.getY(i) > 1.19 && position.getY(i) < 1.29 ? 1 : 0);
for (let start = 0, end; start < source.length; start = end) {
  const id = part(source[start]);
  end = start + 1;
  while (end < source.length && part(source[end]) === id) end++;
  assert.equal((end - start) % 3, 0);
  // Coats, sleeves and trousers hang two more millimetres off, still under half a pixel.
  const allowed = walkerMeshError + ([0, 4, 7].includes(joint.getX(source[start])) ? 0.002 : 0);
  const [indices, error] = MeshoptSimplifier.simplifyWithAttributes(
    source.subarray(start, end),
    shape,
    3,
    normal.array,
    3,
    [0.002, 0.002, 0.002],
    hem,
    Math.ceil((end - start) / 30) * 3,
    allowed,
    ["Sparse", "ErrorAbsolute"],
  );
  assert(error <= allowed + 0.00001 && indices.length > 0);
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
