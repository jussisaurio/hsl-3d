function yieldInput() {
  return globalThis.scheduler?.yield?.() ?? new Promise(resolve => setTimeout(resolve, 0));
}

// Keep the opening fleet available while the rest of the recording is
// decoded. Publish all points together without replacing live cursor state.
export async function extendReplay(recorded, head, tail, append, pause = yieldInput) {
  let start = performance.now(), peak = 0, slices = 1;
  const pending = new Map();
  for (const [id, stream] of recorded)
    pending.set(id, { id, mode: stream.mode, points: stream.points.slice() });
  const add = append.bind(null, pending);
  for (const reader of head ? [head, tail] : [tail]) {
    while (!reader.read(add, 256)) {
      const elapsed = performance.now() - start;
      if (elapsed < 2) continue;
      peak = Math.max(peak, elapsed);
      await pause();
      start = performance.now();
      slices++;
    }
  }
  for (const [id, stream] of pending) {
    const current = recorded.get(id);
    if (current) current.points = stream.points;
    else recorded.set(id, stream);
  }
  return { slices, peak: Math.max(peak, performance.now() - start), reports: tail.count };
}

// When the long recording arrives, retain the position in the short
// loop. The opening itself may also have loaded during suspension.
export function expandedOrigin(origin, period, activeUntil) {
  return origin + Math.floor(Math.max(0, activeUntil - origin) / period) * period;
}
