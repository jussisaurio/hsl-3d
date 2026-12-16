import assert from "node:assert/strict";
import { surveyArena } from "../survey-arena.js";

globalThis.GPUBufferUsage = {
  STORAGE: 1,
  COPY_DST: 2,
  COPY_SRC: 4,
  INDEX: 8,
  INDIRECT: 16,
  VERTEX: 32,
};
const buffers = new Set();
const device = {
  limits: { minStorageBufferOffsetAlignment: 256, maxBufferSize: 4096 },
  createBuffer({ size, usage }) {
    const buffer = {
      size,
      usage,
      destroy() {
        assert(buffers.delete(buffer));
      },
    };
    buffers.add(buffer);
    return buffer;
  },
};
assert.throws(() => surveyArena(device, 4097, 0));
const arena = surveyArena(device, 1024, 1024);
for (const invalid of [-4, 0, 2, NaN, Infinity, 4097])
  assert.throws(() => arena.input(invalid));
assert.equal(buffers.size, 0);

const a = arena.vertex(4),
  b = arena.input(256),
  c = arena.vertex(252),
  d = arena.output(512);
assert.equal(a.buffer, b.buffer);
assert.notEqual(a.buffer, d.buffer);
assert.equal(b.offset, 256);
assert.equal(c.offset, 4);
assert.equal(d.offset, 0);
assert.throws(() => arena.trim(), /resident/);
assert.throws(() => arena.destroy(), /resident/);
const spill = arena.output(516);
assert.notEqual(spill.buffer, d.buffer);
assert.equal(arena.stats.spills, 1);
assert.equal(arena.stats.reservedBytes, 2564);
for (const part of [spill, b, a, c, d]) {
  part.destroy();
  part.destroy();
}
assert.equal(arena.stats.liveBytes, 0);
assert.equal(buffers.size, 2);
const full = arena.input(1024);
assert.equal(full.buffer, a.buffer);
assert.equal(full.offset, 0);
full.destroy();
arena.trim();
assert.equal(buffers.size, 0);
assert.equal(arena.stats.reservedBytes, 0);

// Stress offset alignment, coalescing, arbitrary eviction order and
// lifetime isolation when dedicated buffers are mixed with shared ones.
let seed = 178;
const random = (n) =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) % n;
const live = [];
for (let i = 0; i < 5000; i++) {
  if (live.length && (live.length >= 20 || random(100) < 45)) {
    live.splice(random(live.length), 1)[0].destroy();
  } else {
    const type = ["vertex", "input", "output"][random(3)];
    const slice = arena[type](4 * (1 + random(99)));
    assert(buffers.has(slice.buffer));
    assert.equal(slice.offset % (type === "vertex" ? 4 : 256), 0);
    assert(slice.offset + slice.size <= slice.buffer.size);
    for (const other of live)
      if (slice.buffer === other.buffer)
        assert(
          slice.offset >= other.offset + other.size ||
            other.offset >= slice.offset + slice.size,
        );
    live.push(slice);
  }
  assert.equal(
    arena.stats.liveBytes,
    live.reduce((sum, s) => sum + s.size, 0),
  );
  assert.equal(
    arena.stats.reservedBytes,
    [...buffers].reduce((sum, b) => sum + b.size, 0),
  );
}
for (const part of live) part.destroy();
const before = arena.stats.allocations;
for (const kind of ["input", "output"]) arena[kind](1024).destroy();
assert.equal(arena.stats.allocations, before);
arena.destroy();
assert.equal(buffers.size, 0);
assert.throws(() => arena.vertex(4));
delete globalThis.GPUBufferUsage;
console.log(
  "Survey buffer alignment, 5000 mixed allocations and evictions, spill cleanup and trim passed",
);
