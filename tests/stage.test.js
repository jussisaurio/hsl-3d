import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseAst } from "vite";
import config from "../vite.config.js";
import { borrowed, difference, median, memories, spread, verdict, versionOf } from "../tools/stage.js";

test("main.js still has every name that the comparing tools take from it", () => {
  const names = new Set();
  for (const node of parseAst(readFileSync("main.js", "utf8")).body) {
    for (const { local } of node.specifiers ?? []) names.add(local.name);
    if (node.id) names.add(node.id.name);
    for (const { id } of node.declarations ?? []) names.add(id.name);
  }
  assert.deepEqual(borrowed.filter((name) => !names.has(name)), [], "Tell tools/stage.js the new name");
});

test("cars, cyclists and walkers still begin where the tools look for them", () => {
  for (const [file, [place]] of Object.entries(memories)) assert(readFileSync(file, "utf8").includes(place), file);
});

test("the handle for measuring stays out of the production build", () => {
  assert(!config.plugins.some(({ name }) => name === "stage"));
  assert.doesNotMatch(readFileSync("main.js", "utf8") + readFileSync("feed.js", "utf8"), /\bLAB\b|labSeek/);
});

test("a picture compared with itself has no difference, one pixel is found where it is", () => {
  const width = 60, height = 40, a = new Uint8ClampedArray(width * height * 4).fill(100), b = a.slice();
  assert.equal(difference(a, b, width, height).changed, 0);
  b[(35 * width + 57) * 4 + 1] = 110;
  const found = difference(a, b, width, height);
  assert.deepEqual([found.changed, found.most, found.x, found.y, found.side], [1, 10, 50, 30, 10]);
  assert.equal(found.map[(35 * width + 57) * 4 + 1], 80);
});

test("one odd reading in ten changes neither the median nor the spread", () => {
  const list = [5, 5.1, 5.2, 5, 5.1, 5.2, 5, 5.1, 5.2, 90];
  assert.equal(median(list), 5.1);
  assert(spread(list) < .11);
});

test("a change counts only if fresh pages agree on it, whatever the speed of the card", () => {
  const steady = (ms) => [ms, ms * 1.01, ms * .99, ms];
  const odd = verdict([[steady(3.87), steady(3.32)], [steady(3.53), steady(3.53)], [steady(4.16), steady(4.17)]]);
  assert(Math.abs(odd.change) <= odd.noise);
  const slower = verdict([[steady(3.5), steady(4)], [steady(4.1), steady(4.7)], [steady(5), steady(5.7)]]);
  assert(slower.change > slower.noise);
  assert(Math.abs(slower.change - .143) < .005);
  // The card slows down by half in the middle of it.
  const drifting = verdict([[[4, 4, 6, 6], [4.4, 4.4, 6.6, 6.6]], [[6, 6, 4, 4], [6.6, 6.6, 4.4, 4.4]]]);
  assert(Math.abs(drifting.change - .1) < 1e-9 && drifting.noise < 1e-9);
});

test("a commit is labelled with its hash", () => {
  const version = versionOf("HEAD");
  assert.match(version.label, /^[0-9a-f]{8}$/);
  assert.equal(version.commit, version.hash);
  assert.throws(() => versionOf("no-such-version"));
});
