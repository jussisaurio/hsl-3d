import test from "node:test";
import assert from "node:assert/strict";
import { allowance, drawingTime, fitting, knownPace, paceOf } from "../presentation/phone-pace.js";
import { pacing } from "../pacing.js";

// A card that works for `cost` milliseconds on every drawing, and is asleep at first.
function card(cost) {
  let now = 0, busy = 0, asleep = 30, open = 0;
  const gl = {
    SYNC_STATUS: 1, SIGNALED: 2, SYNC_GPU_COMMANDS_COMPLETE: 3,
    fenceSync: () => (open++, { at: busy }), flush() {}, deleteSync() { open--; },
    getSyncParameter: (fence) => ((now += 1), now >= fence.at ? 2 : 0),
  };
  return { gl, draw() { busy = Math.max(busy, now) + cost + asleep; asleep = 0; }, clock: () => now, open: () => open };
}

test("a fence tells how long a drawing takes, without the time the card needs to wake", async () => {
  const { gl, draw, clock, open } = card(8);
  const time = await drawingTime(gl, draw, { clock });
  assert(time >= 8 && time < 8.6, String(time));
  assert.equal(open(), 0);
});

test("a lost card ends the measurement", async () => {
  const { gl, draw, clock } = card(1e9);
  assert(await drawingTime(gl, draw, { clock }) > 100);
  assert(clock() < 1100);
  assert.equal(await drawingTime({ ...gl, fenceSync: () => null }, draw, { clock }), undefined);
});

test("a phone keeps a third of the time between two pictures free", () => {
  assert(Math.abs(fitting(allowance, 0.77) - 0.77) < 1e-9);
  // Twice the time means half the pixels.
  assert(Math.abs((fitting(2 * allowance, 0.77) / 0.77) ** 2 - 0.5) < 1e-9);
});

test("the next visit remembers it, and quality never climbs above it", async () => {
  globalThis.localStorage = {};
  const real = performance.now;
  const { gl, draw, clock } = card(20);
  performance.now = clock;
  let fit;
  try { fit = await paceOf(gl, draw, 0.77); } finally { performance.now = real; }
  assert(fit > 0.55 && fit < 0.6, String(fit));
  assert.equal(knownPace(), Number(fit.toFixed(2)));
  const budget = pacing(true);
  budget.limit(undefined);
  assert.equal(budget.ceiling, 0.77);
  budget.limit(fit);
  let quality;
  for (let i = 0, t = 0; i < 5000; i++) quality = budget.sample((t += 1000 / 60));
  assert.equal(quality, fit);
  delete globalThis.localStorage;
  assert.equal(knownPace(), undefined);
});

test("a busy first visit does not hold a fast phone back for good", async () => {
  globalThis.localStorage = {};
  const real = performance.now;
  const visit = async (cost, quality, options) => {
    const { gl, draw, clock } = card(cost);
    performance.now = clock;
    try { return await paceOf(gl, draw, quality, options); } finally { performance.now = real; }
  };
  const budget = pacing(true);
  budget.limit(await visit(21, 0.77));
  assert(budget.ceiling < 0.6);
  const again = { most: budget.most, shown: true, spared: 1.5 };
  budget.limit(await visit(3, budget.ceiling, again));
  assert.equal(budget.ceiling, 0.77);
  assert(knownPace() > 0.77);
  // Nothing left to gain: no drawing at all.
  assert.equal(await paceOf({}, () => assert.fail("drawn"), 0.77, again), knownPace());
  // A slow phone stays where it is, and a busy later visit takes nothing away.
  localStorage["hsl3d-pace"] = "0.56";
  assert.equal(await visit(20, 0.56, again), 0.56);
  assert.equal(knownPace(), 0.56);
  delete globalThis.localStorage;
});
