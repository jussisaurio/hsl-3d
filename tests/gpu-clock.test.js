import test from "node:test";
import assert from "node:assert/strict";
import { makeClock } from "../gpu/clock.js";

globalThis.GPUBufferUsage ??= { MAP_READ: 1, COPY_SRC: 4, COPY_DST: 8, QUERY_RESOLVE: 512 };

test("the card's clock counts passes that overlap once, and keeps every submit", async () => {
  const answers = [[0, 10, 5, 20, 40, 50], [0, 3]].map((l) => l.map((ms) => BigInt(ms * 1e6)));
  const device = {
    features: new Set(["timestamp-query"]), createQuerySet: () => ({}),
    createBuffer: () => ({ mapAsync: async () => {}, unmap() {}, getMappedRange: () => new BigUint64Array(answers.shift()).buffer }),
  };
  const encoder = { resolveQuerySet() {}, copyBufferToBuffer() {} };
  const pass = { w: 4, h: 4, formats: ["rgba8unorm"], samples: 1 }, clock = makeClock(device);
  assert.deepEqual(clock.times(pass), {}, "off until somebody asks");
  assert.equal(clock.run(true), true);
  for (const passes of [3, 1]) { for (let i = 0; i < passes; i++) clock.times(pass); clock.collect(encoder); clock.sent(); }
  await new Promise(setImmediate);
  const all = clock.take();
  assert.deepEqual(all.map((t) => t.ms), [30, 3]);
  assert.deepEqual(all[0].passes, { "effects 4x4, 4x4 rgba8unorm x1": { ms: 35, own: all[0].ms, times: 3 } });
  assert.equal(clock.read().ms, 3);
  assert.deepEqual(clock.take(), []);
});
