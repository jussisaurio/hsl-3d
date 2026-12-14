import assert from "node:assert/strict";
import { pacing, flightClock } from "./pacing.js";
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
import { compactDevice } from "./device.js";
assert.equal(compactDevice({ hardwareConcurrency: 8 }, true), true);
assert.equal(compactDevice({ hardwareConcurrency: 8 }, false), false);
assert.equal(
  compactDevice({ hardwareConcurrency: 8, deviceMemory: 4 }, false),
  true,
);
