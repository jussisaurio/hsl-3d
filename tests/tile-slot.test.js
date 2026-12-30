// One of the quick checks: npm run test:contracts
import { pixelsOf } from "../infrastructure/tile-images.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { createTileSlot } from "../infrastructure/tile-slot.js";

function fixture(consume = () => {}) {
  const sources = [], failures = [], grids = [], events = [];
  const slot = createTileSlot({
    spawn() {
      const worker = Object.assign(new EventTarget(), {
        terminate() { this.dead = true; },
        postMessage(message, transfer) { this.request = structuredClone(message, { transfer }); },
        send(fields = {}) { return this.onmessage({ data: { ...this.request, ...fields } }); },
      });
      sources.push(worker);
      return worker;
    },
    sample(entry, grid) {
      grids.push(grid);
      return grid ?? new Float32Array(2);
    },
    opening: {
      release: () => events.push("release"),
      progress: () => events.push("progress"),
      downloaded: () => events.push("downloaded"),
    },
    failed: (entry, error) => failures.push([entry.key, error.message]),
    wake: () => events.push("wake"),
    consume,
  });
  return { slot, sources, grids, events, failures };
}

for (const event of ["onerror", "onmessageerror"]) test(event + " releases capacity and replaces worker", async () => {
  const { slot, sources, failures, events } = fixture();
  slot.dispatch({ key: "first" });
  const lateError = sources[0].onerror;
  if (event === "onmessageerror") sources[0].dispatchEvent(new Event("messageerror"));
  else sources[0][event]({ message: "lost" });
  await Promise.resolve();
  assert.equal(slot.entry, undefined);
  assert(sources[0].dead);
  assert.deepEqual(events, ["release", "wake"]);
  slot.dispatch({ key: "next" });
  assert.equal(sources[0].onerror, null);
  lateError({ message: "late" });
  assert.equal(slot.entry.key, "next");
  await sources[1].send();
  assert.equal(slot.entry, undefined);
  assert.equal(failures.length, 1);
});

test("grid stays leased through a failed upload even if the worker dies", async () => {
  const upload = Promise.withResolvers();
  const { slot, sources, grids, failures, events } = fixture(() => upload.promise);
  const entry = { key: "station" };
  slot.dispatch(entry);
  const source = sources[0];
  await source.send({ openingProgress: true });
  await source.send({ openingDownloaded: true });
  const result = source.send();
  const grid = entry.grid;
  assert.equal(grid.length, 2);
  source.onerror({ message: "lost" });
  assert.throws(() => slot.dispatch({ key: "next" }), /busy/);
  upload.reject(Error("upload"));
  await result;
  assert.deepEqual(events, ["progress", "downloaded", "release", "wake"]);
  assert.deepEqual(failures, [["station", "upload"]]);
  assert.equal(entry.grid, undefined);
  slot.dispatch({ key: "next" });
  assert.equal(grids[1], grid);
  assert.equal(grid.byteLength, 0);
  await sources[1].send();
});

test("reused key rejects stale packets and closes all their bitmaps", async () => {
  let count = 0, closed = 0;
  const { slot, sources } = fixture(() => count++);
  slot.dispatch({ key: "same" });
  const source = sources[0], previous = source.request;
  await source.send();
  slot.dispatch({ key: "same" });
  const bitmap = { close() { closed++; } };
  await source.send({ ...previous, bitmap, sun: bitmap, parts: [{ bitmap }] });
  assert.equal(closed, 3);
  assert.equal(count, 1);
  assert.equal(slot.entry.key, "same");
  await source.send();
  assert.equal(count, 2);
});

test("discarding a survey without bitmaps still releases a mismatched slot", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { slot, sources, failures } = fixture();
  slot.dispatch({ key: "station" });
  const parts = [{ vertices: new Float32Array(9) }];
  await sources[0].send({ generation: 0, parts });
  assert.equal(slot.entry.key, "station");
  await sources[0].send({ key: "elsewhere", parts });
  assert.equal(slot.entry, undefined);
  assert(sources[0].dead);
  assert.deepEqual(failures, [["station", "Mismatched tile response"]]);
});

test("synchronous dispatch failure frees the slot", async () => {
  const { slot, failures, events } = fixture();
  slot.dispatch({ key: "bad", unserializable() {} });
  await Promise.resolve();
  assert.equal(failures.length, 1);
  assert.equal(slot.entry, undefined);
  assert.deepEqual(events, ["release", "wake"]);
});

test("only current progress extends a silent worker's lease", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { slot, sources, failures, events } = fixture();
  slot.dispatch({ key: "station" });
  const source = sources[0];
  t.mock.timers.tick(25000);
  await source.send({ openingProgress: true });
  t.mock.timers.tick(25000);
  assert.equal(slot.entry.key, "station");
  await source.send({ generation: 0, openingDownloaded: true });
  t.mock.timers.tick(5000);
  await Promise.resolve();
  assert.equal(slot.entry, undefined);
  assert.equal(source.onmessage, null);
  assert.deepEqual(events, ["progress", "release", "wake"]);
  assert.deepEqual(failures, [["station", "Tile worker timed out"]]);
});

test("a brief reversal keeps the job, sustained absence cancels without cooldown", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { slot, sources, failures } = fixture();
  const absent = new Set(), present = new Set(["station"]);
  slot.dispatch({ key: "station" });
  const source = sources[0], late = source.onmessage;
  slot.reconcile(absent, 4000);
  t.mock.timers.tick(3500);
  slot.reconcile(present, 4000);
  t.mock.timers.tick(1000);
  assert.equal(slot.entry.key, "station");
  slot.reconcile(absent, 4000);
  t.mock.timers.tick(3000);
  slot.reconcile(absent, 4000);
  await source.send({ openingDownloaded: true });
  t.mock.timers.tick(1000);
  assert(source.dead);
  slot.dispatch({ key: "station" });
  let closed = false;
  await late({ data: { ...source.request, bitmap: { close() { closed = true; } } } });
  assert(closed);
  assert.equal(slot.entry.key, "station");
  await sources[1].send();
  assert.deepEqual(failures, []);
});

test("a pending upload outlives both worker deadlines", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const upload = Promise.withResolvers();
  const { slot, sources, failures } = fixture(() => upload.promise);
  slot.dispatch({ key: "station" });
  slot.reconcile(new Set(), 4000);
  const staged = sources[0].send();
  slot.reconcile(new Set(), 4000);
  t.mock.timers.tick(60000);
  assert.equal(slot.entry.grid.length, 2);
  assert(!sources[0].dead);
  upload.resolve();
  await staged;
  assert.equal(slot.entry, undefined);
  assert.deepEqual(failures, []);
});

test("the bytes of a canvas come with the lowest row first", () => {
  const rows = (...list) => new Uint8ClampedArray(list.flatMap((v) => Array(12).fill(v)));
  const picture = pixelsOf({ getImageData: (x, y, w, h) => ({ width: w, height: h, data: rows(1, 2, 3) }) }, 3);
  assert.deepEqual(picture.data, rows(3, 2, 1));
});
