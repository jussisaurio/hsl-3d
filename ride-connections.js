import { reportedStop } from "./stop-search.js";

// Keep one row per line and direction even if a vehicle matches more than
// one pole, or multiple vehicles are running together.
export function connections(
  poles,
  { v: current, vehicles, time, online, history },
  ids,
) {
  if (!current) return [];
  const matches = [];
  for (const v of vehicles) {
    if (
      v.id === current.id ||
      (v.mode === current.mode && v.line === current.line)
    )
      continue;
    if (v.mode !== "bus" && v.mode !== "tram") continue;
    const age = Math.floor(time) - v.time;
    if (!(age >= 0 && age <= 9)) continue;
    let best, next;
    for (const [x, z, , flags, code, , lines] of poles) {
      if ((flags & 1 ? "tram" : "bus") !== v.mode) continue;
      const distance = Math.hypot(x - v.x, z - v.z);
      if (!(distance <= 1000)) continue;
      if (online && ids && next === undefined)
        next = reportedStop(v, history) || 0;
      const exact = !!next && ids.get(code) === next;
      if (
        !exact &&
        (distance > 500 || !lines.split(" ").includes(String(v.line)))
      )
        continue;
      if (
        !best ||
        (exact && !best.exact) ||
        (best.exact === exact && distance < best.distance)
      )
        best = { v, code, distance, exact };
    }
    if (best) matches.push(best);
  }
  matches.sort(
    (a, b) => Number(b.exact) - Number(a.exact) || a.distance - b.distance,
  );
  const seen = new Set(),
    results = [];
  for (const match of matches) {
    const { mode, line, to } = match.v;
    const key = mode + "/" + line + "/" + to;
    if (seen.has(key)) continue;
    seen.add(key);
    results.push(match);
    if (results.length === 3) break;
  }
  return results;
}
