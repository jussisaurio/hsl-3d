import { maxPoseAge } from "./domain/observation.js";
import { continuesService } from "./domain/service.js";

const angleDelta = (a, b) => ((b.angle - a.angle + 540) % 360) - 180;

// Streams are strictly ordered. Usually the last bracket still contains time.
// Recheck in both directions for live buffer eviction, clock jumps and loops.
export function sample(v, time, online, out = {}) {
  const p = v.points;
  let i = Math.min(v.cursor ?? 0, p.length - 1);
  while (i > 0 && p[i].time > time) i--;
  while (i + 1 < p.length && p[i + 1].time <= time) i++;
  v.cursor = i;
  const a = p[i],
    next = p[i + 1],
    b = next && continuesService(v.mode, a, next) ? next : a;
  if (time - a.time > maxPoseAge || a.time - time > 4) return null;
  const f = Math.max(0, Math.min(1, (time - a.time) / (b.time - a.time || 1)));
  // Alignment changes the returned pose. Never mutate a recorded point.
  out.id = v.id;
  out.mode = v.mode;
  out.line = a.line;
  out.to = a.to;
  out.x = a.x + (b.x - a.x) * f;
  out.z = a.z + (b.z - a.z) * f;
  out.time = a.time;
  out.angle = a.angle + angleDelta(a, b) * f;
  out.speed =
    v.mode === "ferry" && !online
      ? (a.speed ?? 0) * (1 - f) + (b.speed ?? 0) * f
      : a.speed;
  out.delay = a.delay;
  return out;
}

// Only the interpolated position and direction change inside a report
// interval. Rail alignment modifies those same three fields afterwards.
// Ferries interpolate speed too, so keep them on the general sampler.
export function interpolate(v, time, online) {
  const a = v.from,
    b = v.until,
    pose = v.pose;
  if (
    a &&
    time >= a.time &&
    time < b.time &&
    v.points[v.cursor] === a &&
    v.points[v.cursor + 1] === b
  ) {
    if (time - a.time > maxPoseAge) return null;
    const f = (time - a.time) / v.duration;
    pose.x = a.x + v.dx * f;
    pose.z = a.z + v.dz * f;
    pose.angle = a.angle + v.turn * f;
    return pose;
  }
  const result = sample(v, time, online, pose);
  v.from = null;
  if (result && v.mode !== "ferry" && v.cursor + 1 < v.points.length) {
    const from = v.points[v.cursor],
      until = v.points[v.cursor + 1];
    if (!continuesService(v.mode, from, until)) return result;
    v.from = from;
    v.until = until;
    v.duration = until.time - from.time;
    v.dx = until.x - from.x;
    v.dz = until.z - from.z;
    v.turn = angleDelta(from, until);
  }
  return result;
}
