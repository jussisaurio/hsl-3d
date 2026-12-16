import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  planSurvey,
  chunk,
  surveyReservation,
  fitSurvey,
} from "../survey-ranges.js";
import { surveyClusterIndices as stride } from "../survey-view.js";
import { readSheet } from "../survey-sheet.js";
import { unpackBlock } from "../municipal.worker.js";
const city = async (name) => readFile("public/city/" + name);
let windows = 0,
  combinations = 0;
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
  // Every completion order visits only subsets of the pending queue.
  // Check all such subsets in overlapping windows across the whole city.
  for (let j = 0; j < manifest.length; j++) {
    const queue = manifest.slice(j, j + 5);
    function subset(mask) {
      const hidden = cuts();
      for (const [k, page] of queue.entries()) {
        if (!(mask & (1 << k))) continue;
        for (const [id, start, count] of page.ranges)
          hidden[id].push([start, start + count]);
      }
      for (const ranges of hidden) ranges.sort((a, b) => a[0] - b[0]);
      return hidden;
    }
    const layout = surveyReservation(spans, subset(-1));
    for (let mask = 0; mask < 1 << queue.length; mask++) {
      const fitted = fitSurvey(
        planSurvey(spans, subset(mask)),
        layout,
        base + 32,
      );
      assert.deepEqual(fitted.sheets, layout.sheets);
      combinations++;
    }
    windows++;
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

const pair = [...test, { length: chunk * 3, box: 1000 }];
const holes = [
  [0, 3],
  [3, 9],
  [stride, chunk - 3],
  [chunk + 3, chunk + 6],
  [chunk * 2, chunk * 2 + 9],
];
const reservation = surveyReservation(pair, [holes]);
let peak = 0;
for (let mask = 0; mask < 1 << holes.length; mask++) {
  const exact = planSurvey(pair, [holes.filter((_, i) => mask & (1 << i))]);
  const fitted = fitSurvey(exact, reservation, 32);
  assert.deepEqual(fitted.sheets, reservation.sheets);
  peak = Math.max(peak, exact.sheets[0].end);
  for (const [i, { first, end }] of exact.sheets.entries()) {
    const slot = fitted.sheets[i];
    const stop = slot.first + end - first;
    assert.deepEqual(
      fitted.words.slice(slot.first * 2, stop * 2),
      exact.words.slice(first * 2, end * 2),
    );
    assert(!fitted.words.slice(stop * 2, slot.end * 2).some(Boolean));
  }
}
assert.equal(peak, reservation.sheets[0].end);
// Unexpected arrivals need space on a different sheet. Spare slots
// must yield to real draws, even with no free capacity left.
const miss = planSurvey(pair, [
  [],
  [
    [3, 6],
    [9, 12],
  ],
]);
assert.equal(fitSurvey(miss, reservation, miss.words.length / 2), miss);
assert.throws(() => fitSurvey(miss, reservation, miss.words.length / 2 - 1));

assert.equal(windows, pages);
console.log({ pages, total, checks, maxExtra, windows, combinations });
