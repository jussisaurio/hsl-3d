import { maxPoseAge } from "./domain/observation.js";
import { carriesOn, stretch } from "./domain/motion-plan.js";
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

// Vehicles on wheels follow a smooth way through their reports. Rail alignment
// modifies the same three fields afterwards. Ferries have a motion of their
// own, and the reports of the metro do not fit one.
export function interpolate(v, time, online) {
  const pose = sample(v, time, online, v.pose);
  if (!pose || v.mode === "ferry" || v.mode === "metro") return pose;
  const from = v.points[v.cursor], next = v.points[v.cursor + 1], before = v.way;
  const shown = v.shown ??= { time: -Infinity, x: 0, z: 0, angle: 0, pace: 0, dx: 0, dz: 0, gain: 0, lean: 0 };
  let step = time - shown.time;
  const steady = step >= 0 && step < 1;
  if (!steady) shown.dx = shown.dz = shown.gain = shown.lean = 0;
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
  if (shown.dx || shown.dz || shown.gain || shown.lean) rejoin(shown, Math.max(0, step), step > 0 ? (shown.pace - pace) / step : 0);
  pose.x = shown.x;
  pose.z = shown.z;
  pose.angle = shown.angle;
  return pose;
}
const degrees = Math.PI / 180;
function part(shown, was, now) {
  shown.dx += was.x - now.x;
  shown.dz += was.z - now.z;
  shown.gain += was.pace - now.pace;
  // Nobody drives after a leap like this.
  if (Math.hypot(shown.dx, shown.dz) > 150) shown.dx = shown.dz = shown.gain = shown.lean = 0;
}
// Closes the gap to the reports as a driver would: no harder than in service,
// never backwards, and to the side only as far as it moves ahead.
const patience = 1.6, effort = 1.2, hardest = 2.7, swerve = 0.12;
function rejoin(shown, dt, planned) {
  // The way may brake by itself just now.
  const least = Math.max(-effort, Math.min(0, -hardest - planned)), most = Math.min(effort, Math.max(0, hardest - planned));
  const s = Math.sin(shown.angle * degrees), c = -Math.cos(shown.angle * degrees);
  let ahead = shown.dx * s + shown.dz * c, aside = shown.dz * s - shown.dx * c;
  for (let left = dt; left > 1e-9; left -= 1 / 60) {
    // As fast as it can still brake away within the gap.
    const t = Math.min(left, 1 / 60), gap = Math.abs(ahead);
    const wanted = -Math.sign(ahead) * Math.min(gap / patience, Math.sqrt(1.4 * effort * gap), 3 + shown.pace / 4);
    shown.gain = Math.max(-shown.pace, shown.gain + Math.max(least, Math.min(most, (wanted - shown.gain) * 2.5)) * t);
    ahead += shown.gain * t;
    // The wheel turns in and back again. `lean` is the way aside for each metre.
    const pace = shown.pace + shown.gain, steer = Math.max(-swerve, Math.min(swerve, 0.375 * aside / Math.max(1, pace)));
    shown.lean += (steer - shown.lean) * 1.5 * t * Math.min(1, pace);
    aside -= shown.lean * pace * t;
  }
  shown.angle = (shown.angle - Math.atan(shown.lean) / degrees + 360) % 360;
  if (Math.abs(ahead) + Math.abs(aside) + Math.abs(shown.gain) + Math.abs(shown.lean) < 0.0002) ahead = aside = shown.gain = shown.lean = 0;
  shown.dx = ahead * s - aside * c;
  shown.dz = ahead * c + aside * s;
  shown.x += shown.dx;
  shown.z += shown.dz;
}
