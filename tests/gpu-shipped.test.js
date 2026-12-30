import assert from "node:assert/strict";
import { test } from "node:test";
import { readRecipes, readWords, splitWords } from "../gpu/word-table.js";
import { gzipSync } from "node:zlib";
import { shippedWords, compressWords } from "../gpu/shipped-words.js";

const { bytes, usable } = shippedWords(".", "");
const table = JSON.parse(bytes), words = readWords(table), recipes = readRecipes(table);

// Programs whose GLSL has changed since are only missing. Another translator is a fault:
// its repairs would not reach anybody.
test("the table was made with the translator of today", () => {
  assert.ok(usable, "gpu/wgsl.js has changed: node tools/make-words.js");
});

test("every program of the table keeps to what phones allow", () => {
  assert.ok(words.keys.length > 150);
  for (const key of words.keys) {
    const { fragment, slots, attributes, size } = words.get(key);
    const values = new Set(fragment.match(/i\.v\d+/g)).size + /front_facing/.test(fragment);
    assert.ok(values <= 16, `${key} passes ${values} values to its pixels`);
    for (const stage of [1, 2]) assert.ok(slots.filter((slot) => slot.stages & stage).length <= 16, `${key} has too many textures`);
    assert.ok(attributes.reduce((sum, { columns }) => sum + columns, 0) <= 16 && size <= 65536, key);
  }
});

test("pipelines come in the order of a visit, and each has its program", () => {
  assert.ok(recipes.length > 200);
  for (const { key } of recipes) assert.ok(words.keys.includes(key), key);
  assert.deepEqual(recipes.map(({ group }) => group), recipes.map(({ group }) => group).sort((a, b) => a - b));
  assert.ok(recipes[0].group === 0);
});

test("the title waits for the first minute alone, and everything is asked for at once", async () => {
  const { prepareFirst } = await import("../gpu/context.js");
  const asked = [], ends = [], gl = { fault: (text) => assert.fail(text), prepare: (list) => { asked.push(list.map(({ key }) => key)); return new Promise((end) => ends.push(end)); } };
  prepareFirst(gl, Promise.resolve([{ key: "city" }, { key: "dusk", group: 1 }, { key: "sea", group: 0 }]));
  await new Promise(setImmediate);
  assert.deepEqual(asked, [["city", "sea"], ["dusk"]]);
  let all = false;
  gl.prepared.then(() => { all = true; });
  ends[0]();
  await gl.opening;
  await new Promise(setImmediate);
  assert.equal(all, false);
  ends[1]();
  await gl.prepared;
});

test("the two shipped downloads reproduce every program, with daylight usable on its own", () => {
  const plain = splitWords(table);
  const [day, dusk] = JSON.parse(JSON.stringify(compressWords(plain)));
  const size = (data) => gzipSync(JSON.stringify(data), { level: 9 }).length;
  assert.ok(size(day) < size(plain[0]) * .9);
  assert.ok(size(dusk) < size(plain[1]) * .55);
  const decoded = readWords(day);
  assert.deepEqual(readRecipes(day), recipes);
  for (const key of decoded.keys) assert.deepEqual(decoded.get(key), words.get(key), key);
  for (const key of decoded.late) assert.equal(decoded.get(key), undefined);
  decoded.add(dusk);
  for (const key of words.keys) assert.deepEqual(decoded.get(key), words.get(key), key);
});

// Check the actual WGSL independently of the sampler stage flags in the queue.
function fitsScreen(key, few) {
  const { vertex, fragment } = words.get(key);
  return !fragment.includes("wallRecords_t") || vertex.includes("wallRecords_t") === !few;
}

test("the measured flyover and street programs come first without dropping other applicable recipes", async () => {
  const { createWords } = await import("../gpu/words.js");
  const { default: opening } = await import("../gpu/opening-words.json", { with: { type: "json" } });
  assert.equal(opening.mark, table.mark);
  const [day] = splitWords(table);
  for (const few of [true, false]) {
    const keys = new Set(few ? opening.phone : opening.desktop);
    assert.ok(keys.size);
    for (const key of keys) assert.ok(words.get(key), key);
    const plan = await createWords({ table: { ...day, opening }, few, flyover: true }).recipes();
    const priority = plan.filter(({ group }) => !group);
    assert.ok(priority.length && priority.length < plan.length);
    assert.deepEqual(plan.slice(0, priority.length), priority);
    assert.ok(priority.every(({ key }) => keys.has(key)));
    const offered = new Set(plan.map(({ key, ints, kinds, recipe }) => JSON.stringify([key, ints, kinds, recipe])));
    for (const { key, group, use, ints, kinds, recipe } of recipes)
      if (!group && (use & 1) && day.table[key])
        assert.equal(offered.has(JSON.stringify([key, ints, kinds, recipe])), fitsScreen(key, few), key);
  }
});

test("links, single-sample phones and dusk prepare only compatible walls but retain both for lookup", async () => {
  const { createWords } = await import("../gpu/words.js");
  const [day, dusk] = splitWords(table);
  for (const [few, plain] of [[false, false], [true, false], [true, true]]) {
    const city = createWords({ table: day, rest: () => dusk, few, plain });
    const early = await city.recipes();
    const walls = words.keys.filter(key => words.get(key).fragment.includes("wallRecords_t"));
    assert.ok(walls.some(key => day.late.includes(key)));
    for (const key of walls) assert.equal((await city.at(key)).vertex, words.get(key).vertex);
    const plan = early.concat(await city.lateRecipes());
    const expected = recipes.filter(({ key, group, use }) => (use & (plain ? 2 : 1)) &&
      (!few || (!group && !day.late.includes(key))) && fitsScreen(key, few));
    assert.deepEqual(plan, expected.filter(r => day.table[r.key]).concat(expected.filter(r => dusk.table[r.key])));
  }
});
