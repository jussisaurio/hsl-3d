import { regionalMap } from "./domain/map-frame.js";
import { terminus } from "./stop-search.js";
export const width = 600,
  height = 400;
export const views = {
  core: [0, 0, 8400],
  city: [1000, -2750, 20100],
  region: [regionalMap.x(0.5), regionalMap.z(0.5), regionalMap.width],
};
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
  const [x, z, span] = view;
  return (
    (!mode || v.mode === mode) &&
    Object.hasOwn(colours, v.mode) &&
    time >= v.time &&
    time - v.time <= 10 &&
    Math.abs(v.x - x) <= span * 0.5 &&
    Math.abs(v.z - z) <= span / 3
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
  return (
    !!pick &&
    v.id === pick.id &&
    v.line === pick.line &&
    v.to === pick.to &&
    v.mode === pick.mode
  );
}
export function nearest(rows, view, x, z, radius = 24) {
  const [cx, cz, span] = view;
  let choice;
  for (const v of rows) {
    const d = Math.hypot(
      ((v.x - cx) * width) / span + width / 2 - x,
      ((v.z - cz) * width) / span + height / 2 - z,
    );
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
export function headway(data, vehicle, now) {
  if (
    !data ||
    !Array.isArray(data.rows) ||
    !Number.isFinite(data.time) ||
    now - data.time >= 90000 ||
    data.time - now > 10000
  )
    return;
  const target = terminus(vehicle.to);
  if (!target) return;
  const rows = data.rows
    .filter(
      (r) =>
        !r.cancelled &&
        Number.isFinite(r.at) &&
        r.at * 1000 >= now &&
        String(r.line) === String(vehicle.line) &&
        terminus(r.to) === target,
    )
    .sort((a, b) => a.at - b.at);
  const [a, b] = rows;
  if (
    !b ||
    (a.routeId && b.routeId && a.routeId !== b.routeId) ||
    (a.tripId && a.tripId === b.tripId)
  )
    return;
  return {
    seconds: b.at - a.at,
    from: a.at,
    to: b.at,
    source:
      a.live && b.live
        ? "Predicted"
        : a.live || b.live
          ? "Mixed estimate & timetable"
          : "Scheduled",
  };
}
