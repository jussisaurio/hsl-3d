// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { packBytes, unpackBytes } from "../infrastructure/packet-bytes.js";
import { createTileStore, gridMark, storeName } from "../infrastructure/tile-store.js";

class ImageData {
  constructor(data, width, height) { Object.assign(this, { data, width, height }); }
}
globalThis.ImageData ??= ImageData;
const packet = () => ({
  xyz: Float32Array.of(1, -0, NaN), index: Uint32Array.of(7, 8), mask: Uint8Array.of(1, 2, 3).subarray(1),
  sun: new globalThis.ImageData(Uint8ClampedArray.of(1, 2, 3, 4), 1, 1),
  parts: [{ planes: 3, odd: [undefined, NaN, -Infinity, -0, null, ""] }], entries: new Map([["K", { list: ["list", 1] }]]),
  station: null, kerbs: undefined, empty: new Float64Array(),
});

// The origin's private file system, as far as the store uses it.
function disk({ quota = 1e9, refuse = false, full = false, torn = false } = {}) {
  let clock = 0;
  const folder = () => {
    const inside = new Map();
    const missing = () => { throw new DOMException("none", "NotFoundError"); };
    return {
      kind: "directory", inside,
      async getDirectoryHandle(name) { if (!inside.has(name)) inside.set(name, folder()); return inside.get(name); },
      async getFileHandle(name, { create } = {}) {
        if (!inside.has(name)) create ? inside.set(name, { name, bytes: new Uint8Array(), at: ++clock }) : missing();
        const file = inside.get(name);
        return { name, async getFile() { return Object.assign(new Blob([file.bytes]), { lastModified: file.at }); },
          async createSyncAccessHandle() { return {
            truncate() { file.bytes = new Uint8Array(); }, flush() {}, close() {}, getSize: () => file.bytes.length,
            read(into, { at }) { into.set(file.bytes.subarray(at, at + into.length)); },
            write(bytes, { at }) {
              if (full) throw new DOMException("full", "QuotaExceededError");
              if (at === 0 && torn) return 0;
              const all = new Uint8Array(Math.max(file.bytes.length, at + bytes.length));
              all.set(file.bytes); all.set(bytes, at);
              Object.assign(file, { bytes: all, at: ++clock });
              return bytes.length;
            },
          }; } };
      },
      async removeEntry(name) { inside.delete(name) || missing(); },
      async *keys() { yield* [...inside.keys()]; },
      async *values() { for (const name of [...inside.keys()]) yield await this.getFileHandle(name); },
    };
  };
  const root = folder();
  return { root, estimate: async () => ({ quota, usage: 0 }),
    getDirectory: async () => { if (refuse) throw new DOMException("private", "SecurityError"); return root; },
    files: (release) => [...root.inside.get("hsl3d-tiles")?.inside.get(release)?.inside.keys() ?? []] };
}

test("a packet comes back the same, with buffers of its own", () => {
  const { packet: back, transfer } = unpackBytes(packBytes(packet()));
  assert.deepStrictEqual(back, packet());
  assert.equal(transfer.length, 5);
  assert.equal(back.mask.buffer.byteLength, 2);
  assert.deepEqual(packBytes(back), packBytes(packet()));
});
test("a row that was cut short is refused, and so is what a tile cannot hold", () => {
  assert.throws(() => unpackBytes(packBytes(packet()).slice(0, -8)), /cut short/);
  assert.throws(() => packBytes({ when: new Date(0) }), /Date/);
});
test("the name changes with the heights, the size of the device and the snow", () => {
  const grid = new Float32Array(9), entry = { key: "1-2", compact: true, snowy: false };
  const names = [storeName(entry, grid), storeName({ ...entry, compact: false }, grid), storeName({ ...entry, snowy: true }, grid),
    storeName(entry, grid.map((_, i) => i === 8 ? 0.1 : 0))];
  assert.equal(new Set(names).size, 4);
  assert.equal(gridMark(grid), gridMark(grid.slice()));
});
test("a block is written only when told, and the next visit finds it", async () => {
  const storage = disk(), store = createTileStore({ release: "a", storage });
  assert.equal(await store.read("one"), undefined);
  store.offer("one", packet());
  assert.deepEqual(storage.files("a"), []);
  await store.keep();
  assert.deepEqual(storage.files("a"), ["one"]);
  assert.equal(store.waiting, 0);
  assert.deepStrictEqual((await createTileStore({ release: "a", storage }).read("one")).packet, packet());
});
test("what an older release left goes, but only once there is something to write", async () => {
  const storage = disk(), old = createTileStore({ release: "a", storage });
  old.offer("one", packet());
  await old.keep();
  const store = createTileStore({ release: "b", storage });
  assert.equal(await store.read("one"), undefined);
  assert.deepEqual(storage.files("a"), ["one"]);
  store.offer("one", packet());
  await store.keep();
  assert.deepEqual([storage.files("a"), storage.files("b")], [[], ["one"]]);
});
test("the oldest blocks make room for new ones", async () => {
  const storage = disk(), noise = (seed) => ({ all: Uint8Array.from({ length: 1000 }, (_, i) => Math.imul(i + seed, 2654435761) >>> 24) });
  const store = createTileStore({ release: "a", storage, room: 2500 });
  for (const [i, name] of ["one", "two", "three"].entries()) { store.offer(name, noise(i * 5000)); await store.keep(); }
  assert.deepEqual(storage.files("a"), ["two", "three"]);
});
test("a file whose head was never written is refused", async () => {
  const storage = disk(), store = createTileStore({ release: "a", storage });
  store.offer("one", packet());
  await store.keep();
  storage.root.inside.get("hsl3d-tiles").inside.get("a").inside.get("one").bytes.fill(0, 0, 8);
  assert.equal(await store.read("one"), undefined);
});
test("the waiting room is limited, but takes one block of any size", () => {
  const store = createTileStore({ release: "a", storage: disk(), waitingRoom: 10 });
  store.offer("one", packet());
  store.offer("two", packet());
  assert.equal(store.waiting, 1);
});
test("a new block stops the writing, which goes on in the next quiet moment", async () => {
  const storage = disk(), store = createTileStore({ release: "a", storage });
  store.offer("one", packet());
  store.offer("two", packet());
  const writing = store.keep();
  await store.read("three");
  await writing;
  assert.equal(store.waiting, 1);
  await store.keep();
  assert.deepEqual(storage.files("a"), ["one", "two"]);
});
for (const [what, storage] of Object.entries({ "a private window": disk({ refuse: true }), "a full device": disk({ full: true }), "a file that breaks off": disk({ torn: true }), "a small quota": disk({ quota: 10 }), "no such file system": {} }))
  test(what + " only means that the block is built", async () => {
    const store = createTileStore({ release: "a", storage });
    assert.equal(await store.read("one"), undefined);
    store.offer("one", packet());
    await store.keep();
    assert.equal(store.waiting, 0);
    assert.equal(await store.read("one"), undefined);
  });
test("a store that does not answer is given up", async () => {
  const store = createTileStore({ release: "a", storage: { getDirectory: () => new Promise(() => {}) }, wait: async () => { throw Error("slow"); } });
  assert.equal(await store.read("one"), undefined);
  store.offer("one", packet());
  assert.equal(store.waiting, 0);
});
