import { streetMode } from "./domain/transit-modes.js";
import { servedStop, stationary } from "./domain/boarding.js";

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
  blocked = clear,
) {
  let target,
    score = Infinity;
  for (const v of fleet) {
    if (
      v.id === lastExit ||
      (filter && filter !== v.mode) ||
      !stationary(v, time) ||
      !streetMode(v.mode)
    )
      continue;
    const d = Math.hypot(v.x - x, v.z - z);
    if (!(d > 0 && d <= 85)) continue;
    const rank = d - (previous?.id === v.id ? 9 : 0) - (v.doors === 1 ? 12 : 0);
    if (rank >= score) continue;
    const stop = servedStop(v, poles, noRoute);
    if (!stop || blocked(v.x, v.z)) continue;
    score = rank;
    target = {
      id: v.id,
      mode: v.mode,
      x: v.x,
      z: v.z,
      line: v.line,
      to: v.to,
      doors: v.doors,
      time: v.time,
      row: stop.row,
    };
  }
  if (target) return target;
  // A direct view beats a slightly shorter bearing through a building.
  // Limit the detour, especially when the nearest stop is just round a corner.
  for (const row of poles) {
    const { x: a, z: b, mode, code } = row;
    if (filter && filter !== mode) continue;
    const d = Math.hypot(a - x, b - z);
    const rank = d - (previous?.row.code === code ? 5 : 0);
    if (!(d <= 180 && rank < score)) continue;
    const obscured = blocked(a, b);
    const cost = obscured ? rank * 1.35 + 20 : rank;
    if (cost >= score) continue;
    score = cost;
    target = { x: a, z: b, row, mode, obscured };
  }
  return target;
}
function noRoute() {}
function clear() {
  return false;
}

export function bearing(dx, dz, yaw) {
  const angle = Math.atan2(dx, -dz) + yaw;
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}
