import test from "node:test";
import assert from "node:assert/strict";
import { makeClock } from "../gpu/clock.js";

globalThis.GPUBufferUsage ??= { MAP_READ: 1, COPY_SRC: 4, COPY_DST: 8, QUERY_RESOLVE: 512 };

for (const tagged of [false, true]) test("the card counts overlapping passes once in each submit " + (tagged ? "by frame" : "by name"), async () => {
  const finish = [], read = [], answers = [[0, 10, 5, 20, 40, 50], [0, 3]].map((l) => l.map((ms) => BigInt(ms * 1e6)));
  const device = {
    features: new Set(["timestamp-query"]), createQuerySet: () => ({ own: true }),
    queue: { submit() {}, onSubmittedWorkDone: () => new Promise((done) => finish.push(done)) },
    createCommandEncoder: () => ({ resolveQuerySet: (set) => read.push(set), copyBufferToBuffer() {}, finish() {} }),
    createBuffer: () => ({ mapAsync: async () => {}, unmap() {}, getMappedRange: () => new BigUint64Array(answers.shift()).buffer }),
  };
  const pass = { w: 4, h: 4, formats: ["rgba8unorm"], samples: 1 }, clock = makeClock(device);
  assert.deepEqual(clock.times(pass), {}, "off until somebody asks");
  let frame = 0;
  assert.equal(clock.run(true, tagged ? () => frame : undefined), true);
  for (const passes of [3, 1]) {
    for (let i = 0; i < passes; i++) clock.times(pass);
    frame++;
    clock.sent();
  }
  await new Promise(setImmediate);
  assert.equal(read.length, 0, "no stamp is read before the card has finished");
  finish.forEach((done) => done());
  await new Promise(setImmediate);
  const all = clock.take();
  if (tagged) assert.deepEqual(all.map((t) => t.frame), [0, 1]);
  assert.deepEqual(all.map((t) => t.ms), [30, 3]);
  if (!tagged) assert.deepEqual(all[0].passes, { "effects 4x4, 4x4 rgba8unorm x1": { ms: 35, own: all[0].ms, times: 3 } });
  assert.notEqual(read[0], read[1], "two pictures on their way have a set each");
  if (!tagged) assert.deepEqual([all[0].from, all[0].to], [0, 50]);
  assert.equal(clock.read().ms, 3);
  assert.deepEqual(clock.take(), []);
});
