// One entry per public collection. Refreshes are independent so a slow
// permit request cannot delay traffic notices or extend their lifetime.
export function createStreetFeed({ sources, request, now = Date.now }) {
  const entries = new Map(sources.map((source) => [source.id, { source }]));
  if (entries.size !== sources.length) throw Error("Duplicate street source");
  function current(entry, time) {
    return entry.value && time >= entry.received && time < entry.value.expires;
  }
  async function load(entry, job, refresh) {
    const { source } = entry;
    try {
      const result = await request(source, job.signal, now);
      if (job.signal.aborted || entry.job !== job) return;
      const time = now();
      if (result.retryMs) {
        entry.next = time + result.retryMs;
        return;
      }
      if (
        !(result.expires > time) ||
        (current(entry, time) && result.published < entry.value.published)
      )
        return;
      entry.value = result;
      entry.received = time;
      entry.next = time + source.refreshMs;
    } catch {
      // Preserve the last successful snapshot only until its own expiry.
    } finally {
      job.signal.removeEventListener("abort", job.abort);
      if (entry.job === job) {
        entry.job = undefined;
        if (!job.signal.aborted) refresh();
      }
    }
  }
  function update(signal, refresh) {
    if (signal.aborted) return;
    const time = now();
    for (const entry of entries.values()) {
      if (entry.job && !entry.job.signal.aborted) continue;
      if (!entry.job && time >= entry.started && time < entry.next) continue;
      const job = {
        signal,
        abort() {
          if (entry.job !== job) return;
          entry.job = undefined;
          entry.next = 0;
        },
      };
      entry.job = job;
      entry.started = time;
      entry.next = time + 120000;
      signal.addEventListener("abort", job.abort, { once: true });
      void load(entry, job, refresh);
    }
  }
  function snapshot(time) {
    const rows = [],
      missing = [],
      partial = [];
    let pending = false;
    for (const entry of entries.values()) {
      pending ||= !!entry.job;
      if (!current(entry, time)) missing.push(entry.source.id);
      else {
        rows.push(...entry.value.rows);
        if (entry.value.partial) partial.push(entry.source.id);
      }
    }
    return { rows, missing, partial, pending };
  }
  return { update, snapshot };
}
