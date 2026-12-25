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
// People further off are a few pixels tall. They get the far figure with its
// parts cut down to three centimetres: a second list of corners into the same mesh.
const far = person(), farJoint = far.attributes.joint, farSource = far.index.array, coarse = [];
// Arms and hands are thinner. Backpack, hood and drums stay whole: the shader makes
// dogs, prams and cases of them, where each ring stands for something else.
const coarseError = { 7: 0.023, 9: 0.024, 3: 0, 26: 0, 35: 0 };
const farPart = (i) => farJoint.getX(i) * 9 + (farJoint.getX(i) === 10 ? 0 : farJoint.getY(i));
for (let start = 0, end; start < farSource.length; start = end) {
  const id = farPart(farSource[start]), allowed = coarseError[farJoint.getX(farSource[start])] ?? 0.032;
  end = start + 3;
  while (end < farSource.length && farPart(farSource[end]) === id) end += 3;
  const [indices] = MeshoptSimplifier.simplifyWithAttributes(farSource.slice(start, end), far.attributes.position.array, 3,
    far.attributes.normal.array, 3, [0.004, 0.004, 0.004], null, 0, allowed, ["ErrorAbsolute"]);
  assert(indices.length > 0 && indices.every((i) => farPart(i) === id));
  coarse.push(...indices);
}
const table = new URL("./walker-coarse.js", import.meta.url);
const text = `// Written by compile-walker.js: the far figure for people of a few pixels.\nexport const coarseWalker = [${coarse}];\n`;
if (process.argv.includes("--write")) writeFileSync(table, text);
else assert.equal(readFileSync(table, "utf8"), text, "Regenerate with node compile-walker.js --write");
console.log("Far figure", farSource.length / 3, "→", coarse.length / 3, "vertices", far.attributes.position.count, "→", new Set(coarse).size);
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
