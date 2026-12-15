import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { planSurvey, chunk } from "./survey-ranges.js";
import { surveyClusterIndices as stride } from "./survey-view.js";
import { readSheet } from "./survey-sheet.js";
import { unpackBlock } from "./municipal.worker.js";
const city = async (name) => readFile("public/city/" + name);
let checks = 0,
  total = 0,
  pages = 0,
  maxExtra = 0;
function verify(spans, hidden) {
  const { sheets, words } = planSurvey(spans, hidden);
  for (const [i, { length, box }] of spans.entries()) {
    if (!hidden[i]?.length) continue;
    const keep = new Uint8Array(length / 3).fill(1);
    for (const [start, end] of hidden[i]) keep.fill(0, start / 3, end / 3);
    const { first, end } = sheets[i];
    let last = 0;
    for (let j = first; j < end; j++) {
      const offset = (words[2 * j] - box) * stride;
      const a = offset + (words[2 * j + 1] >>> 16),
        b = offset + (words[2 * j + 1] & 65535);
      assert(
        a >= last &&
          a < b &&
          b <= length &&
          b - offset <= chunk &&
          a % 3 === 0 &&
          b % 3 === 0,
      );
      for (let k = a / 3; k < b / 3; k++) {
        assert.equal(keep[k], 1);
        keep[k] = 0;
      }
      last = b;
    }
    assert(!keep.some(Boolean));
  }
  checks++;
}
for (const [key, { parts }] of Object.entries(
  JSON.parse(await city("index.json")),
)) {
  const manifest = JSON.parse(
    await city("detail/" + (key === "9327-4742" ? "index" : key) + ".json"),
  );
  let box = 0;
  const spans = [];
  for (let i = 0; i < parts; i++) {
    const sheet = readSheet(
      await unpackBlock(new Response(await city(key + "-" + i + ".bin"))),
      key,
    );
    const length = sheet.indices.length;
    spans.push({ length, box });
    box += sheet.boxes.length / 6;
    total += length / 3;
  }
  const cuts = () => spans.map(() => []);
  const all = cuts();
  const base = planSurvey(spans).words.length / 2;
  for (const page of manifest) {
    const one = cuts();
    for (const [i, start, count] of page.ranges) {
      one[i].push([start, start + count]);
      all[i].push([start, start + count]);
    }
    for (const ranges of one) ranges.sort((a, b) => a[0] - b[0]);
    verify(spans, one);
    maxExtra = Math.max(
      maxExtra,
      planSurvey(spans, one).words.length / 2 - base,
    );
    pages++;
  }
  for (const ranges of all) ranges.sort((a, b) => a[0] - b[0]);
  assert.equal(planSurvey(spans, all).words.length, 0);
  verify(
    spans,
    all.map((r) => r.filter((_, i) => i % 2)),
  );
  verify(
    spans,
    all.map((r) => r.filter((_, i) => !(i % 2))),
  );
}
const test = [{ length: chunk * 2 + 9, box: 3 }];
for (const ranges of [
  [[0, 3]],
  [
    [3, 6],
    [9, 15],
  ],
  [[chunk - 3, chunk + 3]],
  [[stride, 2 * chunk]],
])
  verify(test, [ranges]);
for (const ranges of [
  [[0, 1]],
  [
    [3, 6],
    [3, 9],
  ],
  [[3, 3]],
  [[-3, 0]],
  [[0, chunk * 3]],
])
  assert.throws(() => planSurvey(test, [ranges]));
assert(pages > 300 && total > 480000);
console.log({ pages, total, checks, maxExtra });
