import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { headParts, headFinish } from "../domain/head-parts.js";
import { head } from "../pedestrian-head.js";
import {
  commuterSheet,
  compilePortraits,
  hairTone,
  compileCast,
} from "../domain/portrait-sheet.js";
import { portraits, loadPortraits } from "../portrait.js";

let bytes = 0;
for (const name of ["commuters", "outerwear"]) {
  const data = readFileSync(
    new URL("../public/" + name + ".webp", import.meta.url),
  );
  assert.equal(data.toString("ascii", 8, 16), "WEBPVP8 ");
  assert.equal(
    data.readUInt16LE(26),
    name === "commuters" ? commuterSheet.width : 1254,
  );
  assert.equal(
    data.readUInt16LE(28),
    name === "commuters" ? commuterSheet.height : 1254,
  );
  bytes += data.length;
}
assert(bytes <= 640 * 1024);
const { width, height, rows, columns, faces } = commuterSheet;
const features = portraits.landmarks.value;
assert.equal(features.length, faces.length * 4);
assert.equal(portraits.faceTraits.value.length, faces.length * 3);
assert.equal(commuterSheet.cast.length, faces.length);
for (const [i, face] of faces.entries()) {
  const [x, y, spacing, lip] = features.slice(i * 4, i * 4 + 4);
  assert.deepEqual(
    [x, y, spacing, lip],
    [...face.eyes, face.spacing, face.lip],
  );
  const w = width / columns,
    h = height / rows;
  assert((x % w) - spacing / 2 > 8 && (x % w) + spacing / 2 < w - 8);
  assert(y % h > 8 && y + 100 < lip && lip % h < h - 8);
}

// Non-square layout, sparse occupancy and casting order unrelated to UVs.
const silver = {
  eyes: [250, 45],
  spacing: 42,
  lip: 83,
  tone: "silver",
  recessed: true,
};
const warm = {
  eyes: [50, 45],
  spacing: 32,
  lip: 72,
  cheek: "warm",
  tone: "dark",
};
const compile = (...faces) =>
  compilePortraits({ width: 300, height: 120, rows: 1, columns: 3, faces });
const cast = compile(silver, warm);
assert.deepEqual(
  cast.traits,
  new Float32Array([
    hairTone.silver,
    0.015,
    0,
    hairTone.dark,
    0.004,
    1,
  ]),
);
assert.deepEqual(
  compile({ ...silver, eyes: [150, 45] }, warm).traits,
  cast.traits,
);
assert.deepEqual(
  compile(warm, silver).traits.slice(3),
  cast.traits.slice(0, 3),
);
assert.throws(() => compile(silver, silver), /registration/);
assert.throws(() => compile({ ...warm, lip: 121 }), /registration/);
assert.throws(() => compile({ ...silver, spacing: 105 }), /registration/);
assert.throws(() => compile({ ...silver, tone: "unknown" }), /styling/);
// A figure takes its skin, build and age from the face it wears.
const older = compileCast([["#8040c0", 1, 0.75]]);
assert.deepEqual([...older].map((v) => Math.round(v * 255)), [128, 64, 192, 446]);
assert.throws(() => compileCast([["#8040c0", 0, 1]]), /cast/);
assert.throws(() => compileCast([["purple", 0, 0.5]]), /cast/);
function meshes(indexed) {
  const shapes = [];
  head({
    indexed,
    oval() {},
    add(g, x, y, z, kind) {
      const { position, normal } = g.attributes;
      assert.equal(normal.count, position.count);
      assert(
        position.array.every(Number.isFinite) &&
          normal.array.every(Number.isFinite),
      );
      assert(!g.index || g.index.array.every((i) => i < position.count));
      shapes.push([
        kind.joint,
        g.index?.count ?? position.count,
        position.count,
      ]);
    },
  });
  return shapes;
}
// A joint hidden by a loaded portrait may never include permanent geometry.
const fallback = new Set(
  Object.values(headParts)
    .filter((part) => part.finish === headFinish.fallback)
    .map((part) => part.joint),
);
for (const part of Object.values(headParts))
  assert.equal(fallback.has(part.joint), part.finish === headFinish.fallback);
assert.equal(headParts.innerEar.finish, headFinish.ear);
const detailed = meshes(true);
assert.deepEqual(
  detailed.filter(([k]) => ![15, 17, 19].includes(k)).map(([k, n]) => [k, n]),
  meshes(false).map(([k, n]) => [k, n]),
);
assert(detailed.some(([kind]) => kind === 17));
assert(detailed[0][2] < detailed[0][1] / 4);
loadPortraits();
assert(!portraits.faceReady.value && !portraits.fabricReady.value);
console.log(
  "Checked portrait landmarks, indexed heads and texture budget",
  bytes,
);
