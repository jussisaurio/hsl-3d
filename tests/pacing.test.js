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
  for (const hz of [60, 120]) {
    for (const [moving, range, wanted] of [
      // Vehicles glide past a view that nobody touches.
      [false, 1400, compact ? 30 : 60],
      // Cars are still drawn here, but hardly move.
      [false, 1800, 15],
      [false, 50, compact ? 30 : 60],
      [false, 390, compact ? 30 : 60],
      [false, 2600, 15],
      [true, 1400, compact ? 60 : hz],
      [false, 5000, 8],
    ]) {
      const limiter = cadence(compact);
      let rendered = 0;
      for (let i = -hz; i < 5 * hz; i++) {
        const now = (i * 1000) / hz;
        if (!i) rendered = 0;
        const rate = limiter.rate(now, moving, range);
        if (limiter.ready(now, rate)) rendered++;
      }
      assert(Math.abs(rendered - 5 * wanted) <= 1);
    }
  }
  const limiter = cadence(compact);
  assert(limiter.ready(0, 8));
  limiter.wake(1);
  assert(limiter.ready(2, limiter.rate(2, false, 1400)));
  assert(!limiter.rests(1300) && !limiter.rests(1400, true) && limiter.rests(1400));
  assert.equal(limiter.rate(1400, false, 1400), compact ? 30 : 60);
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
// Real clock, real limiter. A frame that takes `cost` milliseconds of work
// is late when it misses its refresh, and quality only makes it a bit cheaper.
function drive(hz, { compact = false, moving = true, secs = 60, cost = () => 0, share } = {}) {
  const limiter = cadence(compact), meter = pacing(compact), gaps = [];
  let quality = meter.ceiling, free = 0, last;
  limiter.afford(share);
  for (let i = 0; i < secs * hz; i++) {
    const now = Math.round((i * 10000) / hz) / 10;
    if (now < free) continue;
    const ready = limiter.ready(now, limiter.rate(now, moving, 50));
    meter.tick(now, !ready);
    if (!ready) continue;
    if (now > secs * 500) gaps.push(now - last);
    last = now;
    free = now + cost(quality, now);
    quality = meter.sample(now, false, limiter.interval, () => limiter.ease(now));
  }
  return { quality, rate: 1000 / (gaps.reduce((a, b) => a + b) / gaps.length), spread: Math.max(...gaps) - Math.min(...gaps) };
}
for (const [hz, calm] of [[50, 50], [60, 60], [61, 61], [70, 70], [72, 72], [75, 75], [90, 90], [100, 100], [120, 60], [144, 72], [165, 82.5], [240, 60]]) {
  for (const moving of [false, true]) {
    const { quality, rate, spread } = drive(hz, { moving });
    assert.equal(quality, 1, `quality at ${hz} Hz`);
    assert(Math.abs(rate - (moving ? hz : calm)) < 0.5, `${rate} draws at ${hz} Hz`);
    assert(spread < 0.3, `uneven by ${spread} ms at ${hz} Hz`);
  }
  // A phone keeps to about 60, with its full quality.
  const phone = drive(hz, { compact: true });
  assert.equal(phone.quality, pacing(true).ceiling, `phone at ${hz} Hz`);
  assert(phone.rate < 80, `${phone.rate} draws on a phone at ${hz} Hz`);
}
// Desktops keep their quality at every rate, also before the rate is known.
for (let hz = 60; hz <= 165; hz++) assert.equal(drive(hz).quality, 1, `quality at ${hz} Hz`);
// Phones between 60 and 120 Hz: even steps, all refreshes only with time to spare.
for (let hz = 81; hz <= 109; hz++) for (const [share, wanted] of [[undefined, hz / 2], [1, hz / 2], [1.5, hz]]) {
  const { quality, rate, spread } = drive(hz, { compact: true, share });
  assert.equal(quality, pacing(true).ceiling, `phone at ${hz} Hz`);
  assert(Math.abs(rate - wanted) < 0.5 && spread < 0.3, `${rate} draws at ${hz} Hz, uneven by ${spread} ms`);
}
// Warm and slower than measured: every second refresh, and the picture stays.
{
  const { quality, rate, spread } = drive(90, { compact: true, share: 1.5, cost: (_, now) => (now > 10000 ? 14 : 5) });
  assert(quality === pacing(true).ceiling && Math.abs(rate - 45) < 0.5 && spread < 0.3, `${quality} ${rate} ${spread}`);
}
// Too slow for 120 a second but fine at 60: give up the rate, not the picture.
for (const hz of [120, 144]) {
  const { quality, rate } = drive(hz, { cost: () => 11 });
  assert.equal(quality, 1);
  assert(rate > 59 && rate < 73, `${rate} draws at ${hz} Hz`);
}
// Too slow for 60: quality falls, whatever the screen.
for (const hz of [60, 75, 90, 120, 144]) assert(drive(hz, { cost: (q) => 26 * q }).quality < 0.8, `overload at ${hz} Hz`);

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

// A phone at rest near the street draws 30 pictures a second on purpose. They are
// not late, so they must not cost sharpness.
{
  const clock = cadence(true), budget = pacing(true);
  let now = 0, quality, drawn = 0;
  for (let i = 0; i < 60 * 20; i++) {
    now += 1000 / 60;
    budget.tick(now, false);
    const rate = clock.rate(now, false, 22);
    if (!clock.ready(now, rate)) continue;
    drawn++;
    quality = budget.sample(now, false, clock.spacing(rate), () => clock.ease(now));
  }
  assert(drawn > 580 && drawn < 620, `${drawn} pictures in 20 s`);
  assert.equal(quality, budget.most);
}
