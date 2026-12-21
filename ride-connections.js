import { isCoach } from "./domain/fleet-assets.js";
import { recentRide } from "./domain/ride-candidates.js";
import { connectionRadius } from "./domain/street.js";
import { reportedStop } from "./stop-search.js";

// Keep one row per line and direction even if a vehicle matches more than
// one pole, or multiple vehicles are running together.
export function connections(
  poles,
  { v: current, vehicles, time, online, history },
  ids,
) {
  if (!current) return [];
  const second = Math.floor(time);
  const matches = [];
  for (const v of vehicles) {
    if (
      v.id === current.id ||
      (v.mode === current.mode && v.line === current.line)
    )
      continue;
    if (!isCoach(v.mode)) continue;
    if (!recentRide(v, second)) continue;
    let best, next;
    for (const { x, z, mode, code, services } of poles) {
      if (mode !== v.mode) continue;
      const distance = Math.hypot(x - v.x, z - v.z);
      if (!(distance <= 1000)) continue;
      if (online && ids && next === undefined)
        next = reportedStop(v, history) || 0;
      const exact = !!next && ids.get(code) === next;
      if (!exact && (distance > 500 || !services.includes(String(v.line))))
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

// Same-name stops on different sides of a street can have different services.
// The local register only covers road modes. Don't infer timetabled connections.
export function connectingPoles([x, z, name], rows) {
  return rows.filter(
    ({ x: a, z: b, name: label }) =>
      label === name && (a - x) ** 2 + (b - z) ** 2 <= connectionRadius ** 2,
  );
}

export function connectingLines(stop, rows, v) {
  const bus = new Set(),
    tram = new Set();
  for (const { mode, services } of connectingPoles(stop, rows)) {
    for (const line of services)
      if (line && !(mode === v.mode && line === v.line))
        (mode === "bus" ? bus : tram).add(line);
  }
  const ordered = (lines) =>
    [...lines].sort(
      (a, b) =>
        (parseInt(a) || Infinity) - (parseInt(b) || Infinity) ||
        a.localeCompare(b),
    );
  return { bus: ordered(bus), tram: ordered(tram) };
}
