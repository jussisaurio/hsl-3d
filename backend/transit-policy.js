// One quota window across all operations, with capacity reserved for
// explicit route searches. Cache hits and duplicate lookups use no quota.
function upstreamWindow() {
  let recent = [],
    inflight = 0;
  return async function run(operation, request) {
    const now = Date.now();
    recent = recent.filter((t) => t <= now && now - t < 1000);
    const search = operation === "journey";
    if (recent.length >= (search ? 5 : 3) || inflight >= (search ? 6 : 4))
      return [429];
    recent.push(now);
    inflight++;
    try {
      return await request();
    } finally {
      inflight--;
    }
  };
}

// Share decoded data only. Coordinates never enter this cache.
function sharedResults(ttl, capacity) {
  const entries = new Map(),
    pending = new Map();
  return async function read(id, request) {
    const entry = entries.get(id),
      now = Date.now();
    if (entry && entry.time <= now && now - entry.time < ttl)
      return [200, entry];
    if (pending.has(id)) return pending.get(id);
    const job = request();
    pending.set(id, job);
    try {
      const result = await job;
      if (result[0] === 200) {
        entries.delete(id);
        if (entries.size >= capacity)
          entries.delete(entries.keys().next().value);
        entries.set(id, result[1]);
      }
      return result;
    } finally {
      pending.delete(id);
    }
  };
}

export function transitPolicy() {
  const run = upstreamWindow();
  const boards = sharedResults(25000, 512),
    notices = sharedResults(60000, 1);
  let retryAt = 0;
  return function schedule(name, input, request) {
    if (name === "alerts") {
      return notices(name, () => {
        if (Date.now() < retryAt) return [429];
        return run(name, async () => {
          const result = await request();
          if (result[0] !== 200)
            retryAt = Date.now() + (result[0] === 429 ? 60000 : 15000);
          return result;
        });
      });
    }
    const load = () => run(name, request);
    return name === "departures" ? boards(input.variables.id, load) : load();
  };
}
