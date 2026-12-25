import assert from "node:assert/strict";
import { test } from "node:test";
import { readRecipes, readWords } from "../gpu/word-table.js";
import { shippedWords } from "../gpu/shipped-words.js";

const { bytes, usable } = shippedWords(".", "");
const table = JSON.parse(bytes), words = readWords(table), recipes = readRecipes(table);

// Programs whose GLSL has changed since are only missing. Another translator is a fault:
// its repairs would not reach anybody.
test("the table was made with the translator of today", () => {
  assert.ok(usable, "gpu/wgsl.js has changed: node tools/program-tour.js --out <folder> --ship");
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
