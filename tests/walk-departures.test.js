import test from "node:test";
import assert from "node:assert/strict";
import { walkDepartures } from "../application/walk-departures.js";

const rows = [
  { x: 2, z: 0, code: "near", id: 1, shelter: { display: true } },
  { x: 1, z: 0, code: "plain", id: 2 },
  { x: 10, z: 0, code: "far", id: 3, shelter: { display: true } },
];
function fixture(loadStops = async () => rows) {
  const timers = new Set(),
    starts = [],
    ends = [];
  const reader = walkDepartures({
    clock: {
      setInterval(fn) {
        timers.add(fn);
        return fn;
      },
      clearInterval(fn) {
        timers.delete(fn);
      },
    },
    nearby: () => rows,
    loadStops,
    watch(stop, draw) {
      starts.push({ stop, draw });
      return () => ends.push(stop.code);
    },
  });
  return {
    reader,
    starts,
    ends,
    timers,
    tick() {
      for (const fn of timers) fn();
    },
  };
}
const origin = () => ({ x: 0, z: 0 });

test("pinning the automatic sign reuses its reader and frame, and switching poles rejects old replies", async () => {
  const { reader, starts, ends, timers } = fixture();
  const close = reader.start(origin);
  await Promise.resolve();
  assert.equal(starts[0].stop.code, "near");
  starts[0].draw([1]);
  const seen = [];
  const unpin = reader.select("near", (rows) => seen.push(...rows));
  assert.deepEqual(seen, [1]);
  assert.equal(starts.length, 1);
  const clear = reader.select("plain", (rows) => seen.push(...rows));
  unpin();
  await Promise.resolve();
  assert.equal(starts[1].stop.code, "plain");
  starts[0].draw([2]);
  starts[1].draw([3]);
  assert.deepEqual(seen, [1, 3]);
  clear();
  await Promise.resolve();
  assert.equal(starts[2].stop.code, "near");
  close();
  close();
  assert.equal(timers.size, 0);
  assert.deepEqual(ends, ["near", "plain", "near"]);
});

test("an index reply after leaving Walk cannot restart polling, even on re-entry at the same pole", async () => {
  const gate = Promise.withResolvers();
  const { reader, starts, ends, timers } = fixture(() => gate.promise);
  const seen = [];
  const first = reader.start(origin);
  const stale = [...timers][0];
  const release = reader.select("near", (rows) => seen.push(...rows));
  first();
  const close = reader.start(origin);
  stale();
  first();
  gate.resolve(rows);
  await gate.promise;
  assert.equal(starts.length, 1);
  assert.equal(timers.size, 1);
  starts[0].draw([1]);
  close();
  starts[0].draw([2]);
  assert.deepEqual(seen, [1]);
  assert.deepEqual(ends, ["near"]);
  release();
});

test("source changes, stop watch, distance, and a failed lookup release or retry the correct reader", async () => {
  let location = origin(),
    attempt = 0;
  const { reader, starts, ends, tick } = fixture(async () => {
    if (!attempt++) throw Error("offline");
    return rows;
  });
  const errors = [];
  const unpin = reader.select("near", (_, message) => errors.push(message));
  const close = reader.start(() => location);
  await Promise.resolve();
  assert.deepEqual(errors, ["Departures unavailable"]);
  tick();
  await Promise.resolve();
  assert.equal(starts.length, 1);
  location = false;
  tick();
  assert.deepEqual(ends, ["near"]);
  unpin();
  location = { x: 100, z: 0 };
  tick();
  await Promise.resolve();
  assert.equal(starts.length, 1);
  location = { x: 9, z: 0 };
  tick();
  await Promise.resolve();
  assert.equal(starts[1].stop.code, "far");
  close();
});
