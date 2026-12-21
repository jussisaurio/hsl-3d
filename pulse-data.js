import { sameService } from "./domain/service.js";
export const colours = {
  bus: "#66c5ff",
  tram: "#34efae",
  train: "#c7a2ff",
  metro: "#ff994c",
  ferry: "#f3d577",
};
export function timing(v) {
  if (!Number.isFinite(v.delay)) return "unknown";
  return v.delay <= -120 ? "late" : v.delay >= 120 ? "early" : "near";
}
export const heat = {
  late: "#ff786a",
  near: "#54ded4",
  early: "#ffc95a",
  unknown: "#93a1bd",
};
export function active(v, time, view, mode) {
  return (
    (!mode || v.mode === mode) &&
    Object.hasOwn(colours, v.mode) &&
    time >= v.time &&
    time - v.time <= 10 &&
    view.contains(v.x, v.z)
  );
}
export function summary(state, view, mode) {
  const rows = [];
  let late = 0,
    moving = 0,
    timed = 0;
  for (const v of state.vehicles)
    if (active(v, state.time, view, mode)) {
      rows.push(v);
      if (v.speed >= 1 && Number.isFinite(v.speed)) moving++;
      if (Number.isFinite(v.delay)) timed++;
      if (timing(v) === "late") late++;
    }
  rows.sort(
    (a, b) =>
      a.mode.localeCompare(b.mode) ||
      String(a.line).localeCompare(String(b.line)) ||
      a.id.localeCompare(b.id),
  );
  return { rows, late, moving, timed };
}
export function match(v, pick) {
  return !!pick && sameService(v, pick);
}
export function nearest(rows, view, x, z, radius = 24) {
  let choice;
  for (const v of rows) {
    const d = Math.hypot(view.screenX(v.x) - x, view.screenY(v.z) - z);
    if (d < radius) {
      radius = d;
      choice = v;
    }
  }
  return choice;
}
// Never connect different destinations, teleportation gaps or future replay samples.
// Append straight segments in projected metres to the appropriate colour batch.
export function trace(path, stream, v, time) {
  if (!stream) return;
  let last;
  for (let i = stream.cursor; i >= 0; i--) {
    const p = stream.points[i];
    if (p.time > time) continue;
    if (time - p.time > 36 || p.line !== v.line || p.to !== v.to) break;
    if (last) {
      const dt = last.time - p.time;
      if (
        dt <= 0 ||
        dt > 10 ||
        (last.x - p.x) ** 2 + (last.z - p.z) ** 2 > (25 + dt * 56) ** 2
      )
        break;
      path.lineTo(p.x, p.z);
    } else path.moveTo(p.x, p.z);
    last = p;
  }
}
