import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { surveySheet } from "../building-survey.js";
import { unpackSurvey } from "../survey-codec.js";
import { survey } from "../bake-survey-feet.js";
import { heightAt } from "../terrain.js";
import { sheetBlocks } from "../compile-sheet.js";
import { readSheet as unpack } from "../compiled-sheet.js";
import { footSurvey } from "../survey-feet.js";
import feet from "../survey-feet.json" with { type: "json" };

test("nothing hangs in the air around Hakaniemi", async () => {
  // After a change to the ground or the survey: node bake-survey-feet.js
  const hanging = await survey(["9327-4740", "9327-4741"]);
  assert.deepEqual(hanging.map(({ key, lo }) => [key, lo]), []);
});

test("every foot reaches into the ground, or lies on the house below", async () => {
  await survey([]);
  let ground = 0;
  for (const [path, parts] of Object.entries(feet)) for (const { corners } of parts)
    for (let i = 0; i < corners.length; i += 3) {
      const depth = heightAt(corners[i], corners[i + 1]) - corners[i + 2];
      if (path === "9327-4740-1") assert(depth < -10);
      else { assert(depth > 0.3 && depth < 3, `${path}: ${depth}`); ground++; }
    }
  assert(ground > 80);
});

const box = () => {
  // One wall of 10 x 4 m that ends 5 m over the ground, with its photograph missing.
  const at = [[0, 5, 0], [10, 5, 0], [10, 9, 0], [0, 5, 0], [10, 9, 0], [0, 9, 0]];
  return Float32Array.from(at.flatMap((p) => [...p, 0.5, 0.5]));
};
test("only the lowest corners move, and only once", () => {
  const v = box(), list = [{ below: 6, corners: [0, 0, -1, 10, 0, -1.2] }];
  assert.equal(footSurvey(v, "", list), 3);
  assert.deepEqual([1, 6, 11, 16, 21, 26].map((i) => +v[i].toFixed(1)), [-1, -1.2, 9, -1, 9, 9]);
  assert.equal(footSurvey(v, "", list), 0);
});

const lowest = (vertices) => {
  const low = new Map();
  for (let i = 0; i < vertices.length; i += 5) {
    const at = Math.round(vertices[i] * 50) + "," + Math.round(vertices[i + 2] * 50);
    low.set(at, Math.min(low.get(at) ?? Infinity, vertices[i + 1]));
  }
  return low;
};
test("every corner is found again, in the sheet as it came and as the site packs it", () => {
  for (const [path, parts] of Object.entries(feet)) {
    const key = path.slice(0, 9);
    let bytes = readFileSync(`public/city/${path}.bin`);
    if (bytes[0] === 31) bytes = gunzipSync(bytes);
    const raw = new Float32Array(unpackSurvey(Uint8Array.from(bytes).buffer)).slice();
    const packed = Buffer.concat(sheetBlocks(Buffer.from(raw.buffer), key, path));
    for (const { vertices } of [surveySheet(key, Number(path.slice(10))), unpack(Uint8Array.from(packed).buffer)]) {
      const low = lowest(vertices);
      for (const { corners } of parts) for (let i = 0; i < corners.length; i += 3)
        assert(Math.abs(low.get(Math.round(corners[i] * 50) + "," + Math.round(corners[i + 1] * 50)) - corners[i + 2]) < 0.05, path);
    }
  }
});
