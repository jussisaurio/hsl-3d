import { packBytes, unpackBytes } from "./packet-bytes.js";

// Finished blocks stay on the device, so that nobody has to build them twice. This runs
// in a tile worker. Its files lie in the origin's private file system, in a folder that
// has the name of the worker's own script: that name changes with the code and with the
// table of the city's files, and what an older release left is deleted.
// Whatever goes wrong here, a private window, a full device, another tab with the same
// file open, only means that the block is built as if there were no store.
// They are not compressed: gzip takes a third of the room, but for each block more than
// half a second of work, and four times as long to read. See tasks/tile-store.md.
const home = "hsl3d-tiles";
const patience = 1500;

// The heights under a block become finer while the terrain arrives.
export function gridMark(grid) {
  let mark = 0x811c9dc5;
  for (const word of new Uint32Array(grid.buffer, grid.byteOffset, grid.length)) mark = Math.imul(mark ^ word, 0x01000193);
  return (mark >>> 0).toString(36);
}
export const storeName = ({ key, compact, snowy }, grid) =>
  [key, compact ? "phone" : "desk", snowy ? "snow" : "bare", gridMark(grid)].join(".");

export function createTileStore({
  release,
  storage = globalThis.navigator?.storage,
  // Finished blocks that wait here for a quiet moment, and all that lies on the device.
  waitingRoom = 24e6,
  room = 250e6,
  wait = (ms) => new Promise((_, no) => setTimeout(() => no(Error("The store is slow")), ms)),
}) {
  const waiting = new Map();
  let held = 0, folder, dead = !storage?.getDirectory, writing = false, jobs = 0, cleared = false;

  const open = () => (folder ??= storage.getDirectory()
    .then((root) => root.getDirectoryHandle(home, { create: true }))
    .then(async (all) => ({ all, own: await all.getDirectoryHandle(release, { create: true }) })));

  async function load(name) {
    const { own } = await open();
    const handle = await own.getFileHandle(name).catch(() => {});
    if (!handle) return;
    const file = await handle.createSyncAccessHandle();
    try {
      const bytes = new Uint8Array(await file.getSize());
      file.read(bytes, { at: 0 });
      return unpackBytes(bytes);
    } finally {
      await file.close();
    }
  }
  // The packet with its buffers, or nothing.
  async function read(name) {
    jobs++;
    if (dead) return;
    try {
      return await Promise.race([load(name), wait(patience)]);
    } catch {
      // A private window refuses the folder itself. There is no use in asking again.
      if (!await Promise.race([open(), wait(0)]).catch(() => {})) dead = true;
    }
  }

  // Before the packet leaves for the page, which takes its buffers along.
  function offer(name, packet) {
    if (dead || waiting.has(name) || held > waitingRoom) return;
    try {
      const bytes = packBytes(packet);
      waiting.set(name, bytes);
      held += bytes.length;
    } catch (error) {
      console.warn("Tile not kept", name, error);
    }
  }

  async function clear({ all, own }, needed) {
    if (!cleared) {
      cleared = true;
      for await (const name of all.keys()) if (name !== release) await all.removeEntry(name, { recursive: true }).catch(() => {});
    }
    const files = [];
    for await (const handle of own.values()) {
      const { size, lastModified } = await handle.getFile();
      files.push({ name: handle.name, size, lastModified });
    }
    let sum = needed + files.reduce((all, { size }) => all + size, 0);
    for (const { name, size } of files.sort((a, b) => a.lastModified - b.lastModified)) {
      if (sum <= room) break;
      await own.removeEntry(name);
      sum -= size;
    }
    // Never the last of a device's room.
    const { quota = Infinity, usage = 0 } = await storage.estimate?.() ?? {};
    return quota - usage > 4 * needed;
  }
  async function write(name, bytes) {
    const folders = await open();
    if (!await clear(folders, bytes.length)) return;
    const handle = await folders.own.getFileHandle(name, { create: true });
    const file = await handle.createSyncAccessHandle();
    let whole = false;
    try {
      await file.truncate(0);
      // The head comes last. Without it, what a closed tab left half written is refused.
      const rest = file.write(bytes.subarray(8), { at: 8 });
      await file.flush();
      whole = file.write(bytes.subarray(0, 8), { at: 0 }) + rest === bytes.length;
      await file.flush();
    } finally {
      await file.close();
      if (!whole) await folders.own.removeEntry(name).catch(() => {});
    }
  }
  // Called when the page has nothing to do. The next block that is asked for stops it.
  async function keep() {
    if (writing || dead) return;
    writing = true;
    const since = jobs;
    try {
      for (const [name, bytes] of waiting) {
        if (jobs !== since) break;
        await write(name, bytes);
        waiting.delete(name);
        held -= bytes.length;
      }
    } catch {
      // Full, refused or taken by another tab.
      waiting.clear();
      held = 0;
    } finally {
      writing = false;
    }
  }
  return { read, offer, keep, get waiting() { return waiting.size; } };
}
