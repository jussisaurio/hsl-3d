import { sameInstrumentRun } from "./vehicle-instruments.js";

// Take a snapshot before the live queue evicts its oldest samples. Positions
// are the measured fixes, never the interpolated or rail-snapped model pose.
export const reportSeconds = 40;
export function reports(stream, now) {
  if (!stream?.points?.[stream.cursor]) return [];
  const { points, cursor } = stream;
  const end = points[cursor],
    rows = [];
  for (let i = cursor; i >= 0; i--) {
    const p = points[i];
    if (p.time < now - reportSeconds || !sameInstrumentRun(p, end)) break;
    if (p.time <= now && Number.isFinite(p.x) && Number.isFinite(p.z))
      rows.push(p);
  }
  return rows.reverse();
}
export function linked(a, b) {
  if (!a || !b || !sameInstrumentRun(a, b)) return false;
  const dt = b.time - a.time;
  return dt > 0 && dt <= 5 && Math.hypot(a.x - b.x, a.z - b.z) <= 25 + dt * 65;
}

// A vehicle ID can be reused and several services can report in the
// same second. Only the sampled cursor of the displayed run is evidence.
export function displayedReport(vehicle, stream) {
  const point = stream?.points?.[stream.cursor];
  if (
    point &&
    stream.id === vehicle.id &&
    stream.mode === vehicle.mode &&
    point.time === vehicle.time &&
    point.line === vehicle.line &&
    point.to === vehicle.to &&
    (vehicle.routeId === undefined ||
      (point.routeId ?? null) === vehicle.routeId)
  )
    return point;
}
