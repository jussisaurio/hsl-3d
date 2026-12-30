import { workerErrors } from "./worker-errors.js";

// Allow another full fetch window for decode and geometry after network I/O.
const silenceMs = 30000;

// A slot owns one transferable height grid. A successful reply leases the
// grid to the renderer until staging, publication and cleanup have finished.
export function createTileSlot({ spawn, sample, opening, consume, failed, wake }) {
  let worker, entry, grid, generation = 0, staging = false, unwritten = 0;
  let deadline, eviction;

  function watch(source) {
    clearTimeout(deadline);
    deadline = setTimeout(() => retire(source, Error("Tile worker timed out")), silenceMs);
  }

  function reconcile(wanted, graceMs) {
    if (!entry || staging) return;
    if (wanted.has(entry.key)) {
      if (eviction !== undefined) clearTimeout(eviction);
      eviction = undefined;
    } else {
      eviction ??= setTimeout(() => retire(worker), graceMs);
    }
  }

  function stopWatching() {
    clearTimeout(deadline);
    clearTimeout(eviction);
    deadline = eviction = undefined;
  }

  function finish() {
    entry.grid = undefined;
    entry = undefined;
    staging = false;
    queueMicrotask(wake);
  }

  function retire(source, error) {
    if (source !== worker) return;
    if (source) {
      source.onmessage = null;
      workerErrors(source, null);
      source.terminate();
    }
    worker = undefined;
    unwritten = 0;
    // Once the message arrived, the main thread owns the entire packet.
    if (!entry || staging) return;
    const obsolete = eviction !== undefined;
    stopWatching();
    opening.release();
    try { if (!obsolete && error) failed(entry, error); }
    finally { finish(); }
  }

  async function receive(source, data) {
    if (!data || worker !== source || !entry || staging || data.generation !== generation) {
      closePacket(data);
      return;
    }
    if (data.key !== entry.key) {
      closePacket(data);
      return retire(source, Error("Mismatched tile response"));
    }
    if (data.openingProgress || data.openingDownloaded) {
      watch(source);
      return data.openingProgress ? opening.progress() : opening.downloaded();
    }
    stopWatching();
    staging = true;
    opening.release();
    entry.grid = data.grid;
    unwritten = data.unwritten ?? 0;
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
      watch(worker);
      worker.postMessage({ ...entry, grid: heights, generation: ++generation }, [heights.buffer]);
    } catch (error) {
      retire(worker, error);
    }
  }

  // A worker holds what it built until the page has nothing else to do.
  // One block at a time.
  const keep = () => {
    if (entry || !unwritten) return false;
    unwritten--;
    worker?.postMessage({ keep: true });
    return true;
  };

  return { dispatch, reconcile, keep, get entry() { return entry; } };
}

function closePacket(data) {
  if (!data) return;
  data.bitmap?.close?.();
  data.sun?.close?.();
  for (const part of data.parts || []) part.bitmap?.close?.();
}
