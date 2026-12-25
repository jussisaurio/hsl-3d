import test from "node:test";
import assert from "node:assert/strict";
import { fogAt, placed, showery } from "../weather-air.js";
import { blurred, fogTops } from "../fog-map.js";
import { deckOf, skyLayer } from "../weather-sky.mjs";
import { sample } from "../weather-state.mjs";
import { sky } from "../lighting.js";

const now = Date.UTC(2026, 11, 25, 10), here = { x: 1000, z: 1000 };
const seen = (station) => sample("live", { station: { time: now - 60000, ...station }, grid: null }, here, now, true);

test("only a view below a kilometre without rain is fog with a top", () => {
  assert.ok(Math.abs(seen({ vis: 300, n_man: 8 }).fog - .013) < 1e-9);
  assert.equal(seen({ vis: 1500, n_man: 8 }).fog, 0);
  assert.equal(seen({ vis: 300, ri_10min: 1.2 }).fog, 0);
  assert.equal(seen({}).fog, 0);
  // Nobody in the fog sees the clouds, so the sky says nothing about them.
  const hidden = seen({ vis: 300, n_man: 9 });
  assert.equal(hidden.cloud, null);
  assert.ok(hidden.mist < .2);
  assert.ok(seen({ vis: 1500, n_man: 9 }).cloud === 1);
});
placed.drawn = true;
test("fog dims the light of those who stand in it, not above it", () => {
  const layer = skyLayer(), state = sample("fog", {}, here, now, false);
  layer.update(0, state, 5, 8);
  assert.ok(placed.fogBank.value[0] > .02 && sky.weatherAir.value[0] > .7);
  assert.ok(fogAt(5) > .9 * placed.fogBank.value[0] && fogAt(80) < .001 * placed.fogBank.value[0]);
  layer.update(1000, state, 300, 300);
  assert.ok(sky.weatherAir.value[0] < .01);
  layer.dispose();
  assert.equal(placed.fogBank.value[0], 0);
});
test("a shower stays where the radar has it, falls at the eye only inside, and leaves nothing behind", () => {
  const layer = skyLayer(), state = sample("shower", {}, here, now, false), [shower] = state.showers;
  layer.update(0, state, 5, 8);
  assert.ok(showery());
  assert.ok(Math.abs(placed.showerA.value[0] - shower.x) < .1 && placed.showerB.value[3] === 0);
  assert.equal(state.rate, 0);
  assert.ok(sample("shower", {}, shower, now, false).rate > 0);
  for (let t = 1; t < 60; t++) layer.update(t * 1000, { ...state, showers: [] }, 5, 8);
  assert.equal(showery(), false);
  layer.dispose();
});
test("fair weather asks for neither", () => {
  const state = seen({ vis: 40000, n_man: 2, ws_10min: 3, wd_10min: 200 }), layer = skyLayer();
  layer.update(0, state, 5, 8);
  assert.equal(placed.fogBank.value[0], 0);
  assert.equal(showery(), false);
  assert.ok(deckOf(state).share < .3);
  layer.dispose();
});
test("a screen without the last passes gets the same view as an even haze", () => {
  const layer = skyLayer(), state = sample("fog", {}, here, now, false);
  placed.drawn = false;
  layer.update(0, state, 5, 8);
  placed.drawn = true;
  assert.equal(placed.fogBank.value[0], 0);
  // 4.3 lengths of what is left at the visibility make a twentieth.
  assert.ok(sky.weatherAir.value[1] > .006);
  layer.dispose();
});
test("the bank stands high over open water, lower over the town, and hills stand out of it", () => {
  // Water south of zero, a town at four metres north of it, one hill of 45.
  const hill = (x, z) => Math.hypot(x + 3000, z + 4000) < 500 ? 45 : z > 0 ? 0 : 4;
  const tops = fogTops(hill), at = (x, z) => tops[Math.floor((z + 6300) / 109.375) * 128 + Math.floor((x + 6500) / 109.375)];
  assert.ok(at(0, 4000) > 35 && at(0, -4000) < 18);
  assert.ok(at(0, 0) > at(0, -900) && at(0, 0) < at(0, 900));
  assert.ok(at(-3000, -4000) < 45);
  const total = (list) => list.reduce((a, b) => a + b, 0), spot = new Float32Array(128 * 128);
  spot[64 * 128 + 64] = 9;
  assert.ok(Math.abs(total(blurred(spot, 2)) - 9) < 1e-4);
});
