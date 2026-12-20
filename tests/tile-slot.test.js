import { tileImages } from "../infrastructure/tile-images.js";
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
  if (event === "onmessageerror") sources[0].dispatchEvent(new Event("messageerror"));
  else sources[0][event]({ message: "lost" });
  await Promise.resolve();
  assert.equal(slot.entry, undefined);
  assert(sources[0].dead);
  assert.deepEqual(events, ["release", "wake"]);
  slot.dispatch({ key: "next" });
  sources[0].onerror({ message: "late" });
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

test("synchronous dispatch failure frees the slot", async () => {
  const { slot, failures, events } = fixture();
  slot.dispatch({ key: "bad", unserializable() {} });
  await Promise.resolve();
  assert.equal(failures.length, 1);
  assert.equal(slot.entry, undefined);
  assert.deepEqual(events, ["release", "wake"]);
});

test("worker releases decoded images including survey sheets that finish after a failed fetch", async () => {
  const images = tileImages();
  const closed = [];
  const bitmap = name => ({ close: () => closed.push(name) });
  const late = Promise.resolve({ parts: [{ bitmap: bitmap("late") }] }).then(images.survey);
  images.keep(bitmap("ground"));
  images.survey({ parts: [{ bitmap: bitmap("sheet") }] });
  images.discard();
  images.discard();
  await late;
  assert.deepEqual(closed, ["ground", "sheet", "late"]);
});
