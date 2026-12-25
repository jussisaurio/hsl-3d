import { maxPoseAge } from "./domain/observation.js";
import { carriesOn, stretch } from "./domain/motion-plan.js";
import { continuesService } from "./domain/service.js";
import { offset, part, rejoin } from "./simulation/rejoin.js";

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

// Vehicles on wheels follow a smooth way through their reports. Rail alignment
// modifies the same three fields afterwards. Ferries have a motion of their
// own, and the reports of the metro do not fit one.
export function interpolate(v, time, online) {
  const pose = sample(v, time, online, v.pose);
  if (!pose || v.mode === "ferry" || v.mode === "metro") return pose;
  const from = v.points[v.cursor], next = v.points[v.cursor + 1], before = v.way;
  const shown = v.shown ??= { time: -Infinity, x: 0, z: 0, angle: 0, pace: 0, ...offset };
  let step = time - shown.time;
  const steady = step >= 0 && step < 1;
  if (!steady) Object.assign(shown, offset);
  if (!before || before.from !== from || before.known !== next) {
    const way = stretch(v.mode, v.points, v.cursor);
    way.known = next;
    // A report came late, while the picture went on without it.
    if (steady && before && !before.next && way.from.time - before.from.time < maxPoseAge && (way.from === before.from || carriesOn(v.mode, before.from, way.from))) {
      part(shown, before.at(time, {}), way.at(time, {}));
      // Both ways were asked for this moment, so the gap is of now.
      step = 0;
    }
    v.way = way;
  }
  const { pace } = shown;
  v.way.at(time, shown);
  shown.time = time;
  rejoin(shown, Math.max(0, step), step > 0 ? (shown.pace - pace) / step : 0);
  pose.x = shown.x;
  pose.z = shown.z;
  pose.angle = shown.angle;
  return pose;
}
