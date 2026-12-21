import assert from "node:assert/strict";
import { flightClock } from "../simulation/flyover.js";
import { pacing } from "../pacing.js";
for (const compact of [false, true]) {
  const meter = pacing(compact);
  let t = 0;
  function run(n, dt) {
    let q;
    for (let i = 0; i < n; i++) q = meter.sample((t += dt));
    return q;
  }
  assert.equal(run(3000, 16.67), meter.ceiling);
  run(1, 133);
  assert.equal(run(90, 16.67), meter.ceiling);
  assert.ok(run(68, 33.33) < meter.ceiling);
  assert.equal(run(110, 33), 0.55);
  assert.equal(run(120, 16.67), 0.55);
  assert.equal(run(35000, 16.67), meter.ceiling);
}
for (const hz of [30, 60, 90, 120]) {
  const frame = flightClock();
  let time = 0;
  for (let i = 0; i <= hz * 10; i++) time += frame((i * 1000) / hz, true);
  assert.ok(Math.abs(time - 9.65) < 0.35);
  assert.ok(frame(10150, true) < 0.04);
  assert.equal(frame(14600, true), 0);
  assert.equal(frame(14617, false), 0);
}
console.log("Cadence, missed frames, pause and compact quality ceiling passed");
import { compactDevice } from "../device.js";
assert.equal(compactDevice({ hardwareConcurrency: 8 }, true), true);
assert.equal(compactDevice({ hardwareConcurrency: 8 }, false), false);
assert.equal(
  compactDevice({ hardwareConcurrency: 8, deviceMemory: 4 }, false),
  true,
);

import { cadence } from "../pacing.js";
import { modestGPU } from "../device.js";
for (const name of [
  "ANGLE (Intel, Intel(R) UHD Graphics 620)",
  "Intel Iris Xe",
  "SwiftShader Device",
])
  assert(modestGPU(name));
assert(!modestGPU("Apple M2"));
for (const compact of [true, false]) {
  for (const hz of [60, 90, 120, 144]) {
    for (const [moving, range, wanted] of [
      [false, 1400, compact ? 10 : 12],
      [false, 50, compact ? 30 : 60],
      [false, 390, 30],
      [true, 1400, 60],
      [false, 5000, 8],
    ]) {
      const limiter = cadence(compact);
      let rendered = 0;
      for (let i = 0; i < 5 * hz; i++) {
        const now = (i * 1000) / hz;
        const rate = limiter.rate(now, moving, range);
        if (limiter.ready(now, rate)) rendered++;
      }
      assert(Math.abs(rendered - 5 * wanted) <= 1);
    }
  }
  const limiter = cadence(compact);
  assert(limiter.ready(0, 10));
  limiter.wake(1);
  assert(limiter.ready(2, limiter.rate(2, false, 1400)));
  assert.equal(limiter.rate(1400, false, 1400), compact ? 10 : 12);
}

// A 16,666 microsecond refresh arrives 2/3 microsecond earlier per tick
// than a 60 Hz deadline. Chrome also rounds timestamps to tenths of a ms.
for (const period of [16.666, 16.65, 16.683]) {
  const limiter = cadence(false);
  for (let i = 0; i < 18000; i++) {
    const now = Math.round((5000 + i * period) * 10) / 10;
    assert(limiter.ready(now, 60), `skipped tick ${i} at period ${period}`);
  }
}
for (const hz of [61, 75, 90, 120, 144, 165, 240]) {
  const limiter = cadence(false);
  let draws = 0;
  for (let i = 0; i < hz * 60; i++) {
    if (limiter.ready(Math.round(i * 10000 / hz) / 10, 60)) draws++;
  }
  assert(Math.abs(draws - 3600) <= 1, `${draws} draws at ${hz} Hz`);
}

// A cold 30 Hz browser should keep native quality. A warm start can
// discover the same limit from skipped idle draws. A 60 Hz renderer
// missing alternate refreshes must still scale down.
for (const compact of [false, true]) {
  const opening = Array.from({ length: 10 }, (_, i) => i * 1000 / 30);
  function exercise(meter, ms, idle = false) {
    let quality;
    for (let i = 0; i < 120; i++) {
      meterTime += ms;
      const now = meterTime;
      meter.tick(now, idle && i % 3 !== 0);
      quality = meter.sample(now, idle);
    }
    return quality;
  }
  let meterTime = 300;
  const cold = pacing(compact, opening);
  assert.equal(exercise(cold, 1000 / 30), cold.ceiling);
  assert.equal(exercise(cold, 1000 / 15), 0.55);
  const warm = pacing(compact);
  exercise(warm, 1000 / 30, true);
  assert.equal(exercise(warm, 1000 / 30), warm.ceiling);
  exercise(warm, 1000 / 60);
  assert.equal(exercise(warm, 1000 / 30), 0.55);
  const normal = pacing(compact, opening.map(t => t / 2));
  assert.equal(exercise(normal, 1000 / 30), 0.55);
  const slow = pacing(compact, opening.slice(0, 5));
  assert.equal(exercise(slow, 1000 / 30), 0.55);
}
