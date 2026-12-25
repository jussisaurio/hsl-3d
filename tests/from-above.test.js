import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { surveySheet, tileKeys } from "../building-survey.js";
import { facesFromAbove } from "../bake-from-above.js";
import { facesOf, indexAbove, packFaces } from "../from-above.js";
import { dropFloors } from "../survey-floors.js";
import { ready } from "../bake-solids.js";

const read = () => { const b = readFileSync("public/from-above.bin"); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); };

test("from-above.bin belongs to the houses that are drawn", async () => {
  await ready();
  const file = read();
  let all = 0, stay = 0;
  for (const key of tileKeys()) for (let i = 0, sheet; (sheet = surveySheet(key, i)); i++) {
    const on = facesOf(file, key + "-" + i, sheet.indices.length / 3);
    assert(on, `run node bake-from-above.js again, ${key}-${i} has other faces`);
    all += on.length;
    stay += on.reduce((n, v) => n + v, 0);
  }
  assert(stay > .5 * all && stay < .72 * all, `${stay} of ${all}`);
  const own = [surveySheet("9328-4743", 0)];
  assert.deepEqual(facesOf(file, "9328-4743-0", own[0].indices.length / 3), facesFromAbove(own), "and says what the bake finds");
  assert.equal(facesOf(file, "9328-4743-0", 5), undefined);
});

test("the list follows a sheet whose floors go", () => {
  const on = Uint8Array.of(1, 0, 1), vertices = new Float32Array(60), up = (y) => [0, y, 0, 0, y, 4, 4, y, 0], down = [0, 0, 0, 4, 0, 0, 0, 0, 4];
  [...up(5), ...down, ...up(6), ...up(7)].forEach((v, i) => { vertices[Math.floor(i / 3) * 5 + i % 3] = v; });
  const part = { vertices, normals: new Int8Array(48), wall: new Float32Array(12), indices: Uint16Array.from({ length: 12 }, (_, i) => i), above: Uint8Array.of(0, 1, 1) };
  const left = dropFloors(part, () => 0), { index, boxes } = indexAbove(left);
  assert.deepEqual([...left.above], [0, 1, 1], "a face that the list does not know stays");
  assert.equal(left.indices.length, 9);
  assert.deepEqual([...index], [...left.indices.subarray(3)]);
  assert.equal(boxes.length, 6);
  const file = packFaces([{ name: "1-2-0", on }, { name: "1-2-1", on: Uint8Array.of(0, 1) }]);
  assert.deepEqual([...facesOf(file.buffer, "1-2-0", 3)], [1, 0, 1]);
  assert.deepEqual([...facesOf(file.buffer, "1-2-1", 2)], [0, 1]);
});
