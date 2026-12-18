import { servedStop, stationary } from "./boarding.js";

// The arrow gives a bearing, not a pedestrian route. Only match the street
// poles we can actually see in the register. A passing line alone is not
// evidence that an approaching vehicle is going to stop.
export function streetTarget(
  fleet,
  time,
  x,
  z,
  poles,
  filter,
  previous,
  lastExit,
) {
  let target,
    score = Infinity;
  for (const v of fleet) {
    if (
      v.id === lastExit ||
      (filter && filter !== v.mode) ||
      !stationary(v, time) ||
      (v.mode !== "tram" && v.mode !== "bus")
    )
      continue;
    const d = Math.hypot(v.x - x, v.z - z);
    if (!(d > 0 && d <= 85)) continue;
    const rank = d - (previous?.id === v.id ? 9 : 0) - (v.doors === 1 ? 12 : 0);
    if (rank >= score) continue;
    const stop = servedStop(v, poles, noRoute);
    if (!stop) continue;
    score = rank;
    target = {
      id: v.id,
      mode: v.mode,
      x: v.x,
      z: v.z,
      line: v.line,
      to: v.to,
      doors: v.doors,
      row: stop.row,
    };
  }
  if (target) return target;
  for (const row of poles) {
    const [a, b, , flags, code] = row;
    const mode = flags & 1 ? "tram" : "bus";
    if (filter && filter !== mode) continue;
    const d = Math.hypot(a - x, b - z);
    const rank = d - (previous?.row[4] === code ? 5 : 0);
    if (!(d <= 180 && rank < score)) continue;
    score = rank;
    target = { x: a, z: b, row, mode };
  }
  return target;
}
function noRoute() {}

export function bearing(dx, dz, yaw) {
  const angle = Math.atan2(dx, -dz) + yaw;
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}
