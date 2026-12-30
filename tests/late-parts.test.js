// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { lateSignals } from "../application/late-signals.js";
import { createStreetPlatform } from "../application/street-platform.js";

function recorder() {
  const calls = [];
  return { calls, register: (...a) => calls.push(["register", ...a]), update: (...a) => calls.push(["update", ...a]), warm: (...a) => calls.push(["warm", ...a]) };
}

test("junctions of tiles that stand are there when their lights arrive", () => {
  const late = lateSignals(), lights = recorder(), a = {}, b = {}, c = {};
  late.register(a, "A");
  late.register(b, "B");
  late.register(b);
  late.update(1, 2, 3, 4);
  late.warm(1, 2);
  late.bring(lights);
  assert.deepEqual(lights.calls, [["register", a, "A"]]);
  late.register(c, "C");
  late.register(a);
  late.update(5, 6, 7, 8);
  assert.deepEqual(lights.calls.slice(1), [["register", c, "C"], ["register", a, undefined], ["update", 5, 6, 7, 8]]);
});

test("a second delivery does not register the junctions again", () => {
  const late = lateSignals(), first = recorder(), second = recorder();
  late.register({}, "A");
  late.bring(first);
  late.bring(second);
  assert.equal(first.calls.length, 1);
  assert.equal(second.calls.length, 0);
});

test("the stops that came near before the shelters did get theirs at once", async () => {
  const placed = [];
  let bring;
  const code = new Promise((resolve) => { bring = resolve; });
  const platform = createStreetPlatform({ height: () => 0 }, undefined, () => code);
  const feed = { actors: [], online: true, time: 0 };
  platform.sample(feed, 1, 30, ["old"]);
  platform.sample(feed, 2, 30, ["new"]);
  assert.equal(platform.shelters, undefined);
  bring({ createShelterLife: () => ({ placeShelters: (stops) => placed.push(stops) }) });
  await new Promise(setImmediate);
  assert.deepEqual(placed, [["new"]]);
  assert.ok(platform.shelters);
});

test("only the current signal layer gets an idle turn", () => {
  const late = lateSignals(), calls = [];
  late.prepare(3, 5);
  late.bring({ prepare: (x, z) => calls.push([x, z]) });
  assert.deepEqual(calls, []);
  late.prepare(7, 9);
  assert.deepEqual(calls, [[7, 9]]);
});
