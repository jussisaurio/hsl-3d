// Merge across UTC midnight, tolerating missing and out-of-order batches.
export function summarize(reports) {
  const sessions = new Map(),
    days = new Map();
  for (const r of reports) {
    if (!sessions.has(r.id)) sessions.set(r.id, new Map());
    sessions.get(r.id).set(r.seq, r);
  }
  for (const [id, parts] of sessions) {
    const rows = [...parts.values()].sort((a, b) => a.seq - b.seq);
    const date = rows.reduce(
      (day, r) => (day < r.date ? day : r.date),
      rows[0].date,
    );
    if (!days.has(date))
      days.set(date, {
        date,
        starts: 0,
        partial: 0,
        first: {},
        features: {},
        visible: {},
        fps: {},
        ends: {},
        transfers: 0,
        visits: [],
      });
    const day = days.get(date);
    const path = rows.flatMap((r) => r.path);
    const flags = [...new Set(rows.flatMap((r) => r.counts))];
    const { seconds, state, seq } = rows.at(-1);
    const increment = (map, key) => (map[key] = (map[key] || 0) + 1);
    const complete = seq + 1 === rows.length;
    day.visits.push({ id, seconds, state, path, flags });
    if (!complete) day.partial++;
    if (!flags.includes("loads")) continue;
    day.starts++;
    increment(day.first, path[0]?.[1] || "none");
    for (const key of new Set(path.map((step) => step[1])))
      increment(day.features, key);
    for (const s of [15, 60, 300, 600])
      if (seconds >= s) increment(day.visible, s);
    if (state === "exit") increment(day.ends, path.at(-1)?.[1] || "none");
    const rate = flags.find((key) => key.startsWith("active_"));
    if (rate) {
      const group = (day.fps[rate] ??= { sampled: 0, minute: 0 });
      group.sampled++;
      if (seconds >= 60) group.minute++;
    }
    const off = path.findIndex((step) => step[1] === "alight");
    if (off >= 0 && path.slice(off + 1).some((step) => step[1] === "board"))
      day.transfers++;
  }
  return [...days.values()].sort((a, b) => b.date.localeCompare(a.date));
}
