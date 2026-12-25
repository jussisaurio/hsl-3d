import assert from "node:assert/strict";
import { test } from "node:test";
import { alphabet, facade, familyCount, readFinish } from "../building-style.js";
import { choosePaint, finishCode, luma, paintOf, paints } from "../house-paint.js";
import { tileKeys } from "../building-survey.js";
import { readTopic } from "../tile-props.js";

const facts = { year: 1910, material: 7, storeys: 6, height: 22 };
const tone = (family, ...rest) => luma(paints[family][choosePaint(family, ...rest)]);

test("each family has seven paints and a code names one of them", () => {
  for (const family of Object.values(facade)) {
    assert.equal(paints[family].length, Math.floor(alphabet.length / familyCount));
    for (const [i, paint] of paints[family].entries())
      assert.equal(paintOf(readFinish(alphabet[finishCode(family, i)], "test", 0)), paint);
  }
});

test("a dark photograph gives a dark house, a light one a light house", () => {
  assert(tone(facade.ornate, facts, { level: .72, warm: 0 }) < .45);
  assert(tone(facade.ornate, facts, { level: 1.25, warm: 0 }) > .75);
  assert(tone(facade.brick, { ...facts, year: 1924 }, { level: .8, warm: .05 }) < .45);
});

test("the register rules paints out", () => {
  // Dark stone fronts came after 1898. The empire houses are ochre, yellow or white.
  assert(choosePaint(facade.ornate, { ...facts, year: 1885 }, { level: .6, warm: 0 }) > 1);
  for (const level of [.6, .9, 1.2]) assert([3, 4, 5].includes(choosePaint(facade.ornate, { ...facts, year: 1840 }, { level, warm: 0 })));
  assert([0, 2, 6].includes(choosePaint(facade.ornate, { ...facts, material: 4 }, { level: 1.2, warm: 0 })));
});

test("the same facts always give the same paint, and a neighbour another", () => {
  const first = choosePaint(facade.ornate, facts);
  assert.equal(choosePaint(facade.ornate, facts), first);
  assert.notEqual(choosePaint(facade.ornate, facts, undefined, new Set([first])), first);
});

test("the parts of one building share a paint", async () => {
  const finishes = readTopic("finishes"), rows = JSON.parse((await import("node:fs")).readFileSync("register-extract.json")).tiles, seen = new Map();
  for (const key of tileKeys()) for (const [id, record] of rows[key] ?? []) {
    const paint = Math.floor(alphabet.indexOf(finishes[key][id]) / familyCount);
    assert.equal(seen.get(record) ?? paint, paint, key + " " + id);
    seen.set(record, paint);
  }
  assert(seen.size > 9000);
});
