import { workerErrors } from "./worker-errors.js";
// A slot owns one transferable height grid. A successful reply leases the
// grid to the renderer until staging, publication and cleanup have finished.
export function createTileSlot({ spawn, sample, opening, consume, failed, wake }) {
  let worker, entry, grid, generation = 0, staging = false;

  function finish() {
    entry.grid = undefined;
    entry = undefined;
    staging = false;
    queueMicrotask(wake);
  }

  function retire(source, error) {
    if (source !== worker) return;
    worker?.terminate();
    worker = undefined;
    // Once the message arrived, the main thread owns the entire packet.
    if (!entry || staging) return;
    opening.release();
    try { failed(entry, error); }
    finally { finish(); }
  }

  async function receive(source, data) {
    if (worker !== source || !entry || staging || data.generation !== generation) {
      closePacket(data);
      return;
    }
    if (data.key !== entry.key) {
      closePacket(data);
      return retire(source, Error("Mismatched tile response"));
    }
    if (data.openingProgress) return opening.progress();
    if (data.openingDownloaded) return opening.downloaded();
    staging = true;
    opening.release();
    entry.grid = data.grid;
    try {
      await consume(entry, data);
    } catch (error) {
      failed(entry, error);
    } finally {
      grid = data.grid;
      finish();
    }
  }

  function connect() {
    const source = spawn();
    source.onmessage = event => receive(source, event.data);
    workerErrors(source, event => retire(source, Error(event.type === "messageerror"
      ? "Unreadable tile response" : event.message || "Tile worker failed")));
    return source;
  }

  function dispatch(next) {
    if (entry) throw Error("Tile slot already busy");
    entry = next;
    try {
      worker ??= connect();
      const heights = sample(next, grid);
      grid = undefined;
      worker.postMessage({ ...entry, grid: heights, generation: ++generation }, [heights.buffer]);
    } catch (error) {
      retire(worker, error);
    }
  }

  return { dispatch, get entry() { return entry; } };
}

function closePacket(data) {
  data.bitmap?.close();
  data.sun?.close();
  for (const part of data.parts || []) part.bitmap.close();
}
