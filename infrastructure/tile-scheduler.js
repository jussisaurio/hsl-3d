import { createTileSlot } from "./tile-slot.js";

// The latest camera plan owns demand. Dispatch consumes a cursor into
// that plan, while staging and boarding can still ask about every key.
// A block that failed is a hole in the picture. Most often one file came late on
// a busy machine, so ask again soon, and leave a server in trouble alone after that.
const retryDelays = [2000, 8000, 30000];
const foreground = 1800;
// So long nothing has moved or been missing before a worker writes down a block, and so
// long until the next one.
const rest = 3000, breath = 500;

export function createTileScheduler({
  active,
  opening,
  settling,
  report,
  replaceable = () => true,
  now = () => performance.now(),
}) {
  const slots = [];
  const wanted = new Set();
  const retries = new Map(), failures = new Map();
  let requests = [],
    cursor = 0,
    first = true,
    resting;

  function start(count, adapters) {
    for (let i = 0; i < count; i++) {
      slots.push(
        createTileSlot({
          ...adapters,
          opening,
          wake: pump,
          failed(entry, error) {
            // A camera cut can retire demand after the worker hands its
            // packet to the renderer. Only penalize current requests.
            if (!wanted.has(entry.key)) return;
            const times = failures.get(entry.key) ?? 0;
            failures.set(entry.key, times + 1);
            retries.set(entry.key, now() + retryDelays[Math.min(times, retryDelays.length - 1)]);
            if (!entry.again) report(entry, error);
          },
        }),
      );
    }
    opening.ready.then(pump);
  }

  function plan(entries, graceMs) {
    requests = entries.sort((a, b) => a.range - b.range);
    cursor = 0;
    wanted.clear();
    for (const entry of requests) wanted.add(entry.key);
    opening.focus(requests[0]?.key);
    for (const slot of slots) slot.reconcile(wanted, graceMs);
  }

  function pump() {
    supply();
    if (settling() || opening.pending || slots.some((slot) => slot.entry)) resting = undefined;
    else if (now() - (resting ??= now()) > rest) {
      resting = now() - rest + breath;
      slots.some((slot) => slot.keep());
    }
  }
  function supply() {
    for (const slot of slots) {
      if (slot.entry) continue;
      while (cursor < requests.length) {
        const entry = requests[cursor++];
        const { key } = entry;
        if (active.has(key) && !active.get(key).lacking) failures.delete(key);
        if (active.has(key) || slots.some((s) => s.entry?.key === key))
          continue;
        if (retries.has(key)) {
          if (retries.get(key) > now()) continue;
          retries.delete(key);
        }
        // A pinch reversal often removes the horizon before decode finishes.
        if (entry.range > foreground && settling()) continue;
        if (!opening.allow(key)) {
          cursor--;
          return;
        }
        entry.opening = opening.pending;
        slot.dispatch(entry);
        entry.first = first && !entry.compact;
        first = false;
        break;
      }
      if (!slot.entry && !complete(slot)) return;
    }
  }

  // Blocks that stand without their trees or surveyed houses, because those came
  // too late. Only when no other block is wanted, one at a time, and not while the
  // map moves. The old one stands until the whole one takes its place.
  function complete(slot) {
    if (opening.pending || settling() || slots.some((s) => s.entry)) return false;
    for (const entry of requests) {
      const { key } = entry, standing = active.get(key);
      if (!standing?.lacking) continue;
      if (!retries.has(key)) retries.set(key, now() + retryDelays[0]);
      if (retries.get(key) > now() || !replaceable(standing)) continue;
      retries.delete(key);
      slot.dispatch({ ...entry, again: true });
      return true;
    }
    return false;
  }

  return {
    start,
    plan,
    pump,
    wants: (key) => wanted.has(key),
    // A failed street is still missing, but there is no upload to wait for.
    pending: (key) => wanted.has(key) && !active.has(key) && !retries.has(key),
    ready: (within = Infinity) => requests.every(({ key, range }) => range > within || active.has(key)),
  };
}
