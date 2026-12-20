import { central, atCentralPlatform } from "./domain/rail-network.js";
// HFP replay has speed and position, not door state. Require both a
// stationary report and a stop served by the vehicle's line.
export function servedStop(v, stops, route) {
  const { mode, x, z } = v;
  if (mode === "bus" || mode === "tram") {
    let name,
      best = mode === "bus" ? 27 : 32;
    for (const row of stops) {
      const { x: u, z: w, name: label, services } = row;
      if (row.mode !== mode) continue;
      const d = Math.hypot(u - x, w - z);
      if (d < best && services.includes(v.line)) {
        best = d;
        name = { label, row };
      }
    }
    if (name) return name;
  }
  // The GTFS point for Helsinki Central can be over a train length
  // from the actual buffers. Use the same platform limits as alignTrain.
  if (atCentralPlatform(v))
    return { label: central.label, central: true };
  let best =
    mode === "train" ? 90 : mode === "ferry" ? 50 : mode === "metro" ? 45 : 18;
  let name;
  for (const [u, w, label] of route(v)?.stops ?? []) {
    const d = Math.hypot(u - x, w - z);
    if (d < best) {
      best = d;
      name = { label, point: [u, w] };
    }
  }
  return name;
}

export function stationary(v, time) {
  return (
    Number.isFinite(v.speed) &&
    v.speed >= 0 &&
    v.speed <= 0.35 &&
    (v.reportedSpeed === undefined || v.reportedSpeed <= 0.35) &&
    time >= v.time &&
    (time - v.time <= 10 || (v.mode === "ferry" && time < v.mooredUntil))
  );
}

export function boardingOptions(
  vehicles,
  time,
  x,
  z,
  stops,
  dimensions,
  route,
  filter,
) {
  const options = [];
  for (const v of vehicles) {
    if ((filter && v.mode !== filter) || !stationary(v, time)) continue;
    const dx = x - v.x,
      dz = z - v.z;
    if (Math.abs(dx) > 55 || Math.abs(dz) > 55) continue;
    // Measure to the carriage, so either end of a long train is usable.
    const [length, width] = dimensions(v.mode);
    const angle = (v.angle * Math.PI) / 180,
      s = Math.sin(angle),
      c = Math.cos(angle);
    const along = Math.max(0, Math.abs(dx * s - dz * c) - length / 2);
    const side = Math.max(0, Math.abs(dx * c + dz * s) - width / 2);
    const distance = Math.hypot(along, side);
    if (!(distance <= (v.mode === "ferry" ? 15 : v.mode === "metro" ? 12 : 6)))
      continue;
    const stop = servedStop(v, stops, route);
    if (stop) options.push({ v, stop: stop.label, pole: stop.row, distance });
  }
  return options.sort(
    (a, b) => a.distance - b.distance || a.v.id.localeCompare(b.v.id),
  );
}
