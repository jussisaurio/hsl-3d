import { maxPoseAge } from "./domain/observation.js";
import { carriesOn, stretch } from "./domain/motion-plan.js";
import { continuesService } from "./domain/service.js";
import { carried, catchUp, hasten, offset, part, rejoin } from "./simulation/rejoin.js";

const angleDelta = (a, b) => ((b.angle - a.angle + 540) % 360) - 180;

// Streams are strictly ordered. Usually the last bracket still contains time.
// Recheck in both directions for live buffer eviction, clock jumps and loops.
function reportAt(v, time) {
  const p = v.points;
  let i = Math.min(v.cursor ?? 0, p.length - 1);
  while (i > 0 && p[i].time > time) i--;
  while (i + 1 < p.length && p[i + 1].time <= time) i++;
  v.cursor = i;
  const a = p[i];
  return time - a.time > maxPoseAge || a.time - time > 4 ? null : a;
}

function copyReport(v, a, out) {
  out.id = v.id;
  out.mode = v.mode;
  out.line = a.line;
  out.to = a.to;
  out.time = a.time;
  out.speed = a.speed;
  out.delay = a.delay;
}

// Ferries and first sightings follow the straight line between reports.
export function sample(v, time, online, out = {}) {
  const a = reportAt(v, time);
  if (!a) return null;
  const next = v.points[v.cursor + 1],
    b = next && continuesService(v.mode, a, next) ? next : a;
  const f = Math.max(0, Math.min(1, (time - a.time) / (b.time - a.time || 1)));
  copyReport(v, a, out);
  out.x = a.x + (b.x - a.x) * f;
  out.z = a.z + (b.z - a.z) * f;
  out.angle = a.angle + angleDelta(a, b) * f;
  if (v.mode === "ferry" && !online)
    out.speed = (a.speed ?? 0) * (1 - f) + (b.speed ?? 0) * f;
  return out;
}

const was = {}, now = {}, longest = 60;
// How far behind the reports a vehicle is that stands or drives at `was`: the
// seconds since its way led past there. Only what lies after `since` counts.
function behind(v, was, time, since) {
  const { points, mode } = v;
  let best = Infinity, late = 0;
  for (let i = v.cursor; i >= 0; i--) {
    const from = points[i], way = stretch(mode, points, i), end = Math.min(time, points[i + 1]?.time ?? time);
    const first = Math.max(from.time, since, time - longest);
    for (let t = end; t >= first; t -= 0.1) {
      way.at(t, now);
      const d = Math.hypot(now.x - was.x, now.z - was.z);
      // At a stop it is as late as when the vehicle left it.
      if (d < best - 0.05) { best = d; late = time - t; }
    }
    if (first > from.time || from.time <= since || !i || !carriesOn(mode, points[i - 1], from)) break;
  }
  return late;
}
// A driver brakes when the picture slows down, and holds the brake at a halt
// for a while. At walking pace it stays on until the vehicle picks up speed.
// The feed only sometimes says so, and the recording never does.
const firm = 0.5, light = 0.2, patience = 45;
function brakes(shown) {
  if (shown.pace > 0.05) {
    shown.halted = undefined;
    return (shown.braking = shown.planned < (!shown.braking ? -firm : shown.pace < 2 ? light : -light));
  }
  shown.halted ??= shown.braking ? shown.time : -Infinity;
  return (shown.braking = shown.time - shown.halted < patience);
}
// On land the motion plan supplies x, z and angle, so skip straight-line
// interpolation. Copy the report fields once we know how late the vehicle is.
export function interpolate(v, time, online) {
  if (v.mode === "ferry") return sample(v, time, online, v.pose);
  let report = reportAt(v, time);
  if (!report) return null;
  const shown = v.shown ??= {
    time: -Infinity, x: 0, z: 0, angle: 0, pace: 0, speed: 0,
    late: 0, haste: 0, own: 0, planned: 0, stood: undefined, goes: undefined,
    braking: undefined, halted: undefined, aside: undefined, ...offset,
  };
  let step = time - shown.time;
  const steady = step >= 0 && step < 1;
  if (!steady) Object.assign(shown, offset, { late: 0, haste: 0 });
  // Whoever is late drives the same way after its reports and catches up.
  if (shown.late) {
    hasten(shown, step);
    report = reportAt(v, time - shown.late) ?? report;
  }
  const before = v.way, from = v.points[v.cursor], next = v.points[v.cursor + 1];
  if (!before || before.from !== from || before.known !== next) {
    let way = stretch(v.mode, v.points, v.cursor);
    way.known = next;
    // A report came late, while the picture went on without it.
    const follows = steady && before && way.from.time - before.from.time < maxPoseAge && (way.from === before.from || carriesOn(v.mode, before.from, way.from));
    if (follows && v.mode === "metro") {
      // Each place that becomes known can change the way there.
      carried(shown, step, was);
      way.at(time, now);
      if (Math.hypot(was.x - now.x, was.z - now.z) > 0.02 || Math.abs(was.speed - now.pace) > 0.1) {
        part(shown, was, now, 500);
        step = 0;
      }
    } else if (follows && !before.next) {
      carried(shown, step, was);
      const late = behind(v, was, time - shown.late, before.from.time);
      if (late) {
        shown.late += late;
        report = reportAt(v, time - shown.late) ?? report;
        way = stretch(v.mode, v.points, v.cursor);
        way.known = v.points[v.cursor + 1];
      }
      way.at(time - shown.late, now).pace *= 1 + shown.haste;
      part(shown, was, now, v.mode === "train" ? 300 : 150);
      if (shown.dx === 0 && shown.dz === 0 && shown.gain === 0) shown.late = shown.haste = 0;
      // The gap is of this moment already.
      step = 0;
    } else if (!steady || !before || way.from !== before.from && (way.from !== before.next || !way.from.knot.way && !way.from.knot.still)) {
      // Placed anew: what it did before says nothing about it.
      Object.assign(shown, offset, { late: 0, haste: 0 });
      step = 0;
    }
    v.way = way;
  }
  const { pace } = shown;
  v.way.at(time - shown.late, shown);
  // How hard the way itself speeds up or brakes, apart from any catching up.
  shown.planned = step > 0 ? (shown.pace - shown.own) / step / (1 + shown.haste) : 0;
  shown.own = shown.pace;
  if (shown.own > 0.005) shown.haste = Math.min(catchUp, shown.haste);
  shown.pace *= 1 + shown.haste;
  shown.time = time;
  rejoin(shown, Math.max(0, step), step > 0 ? (shown.pace - pace) / step : 0);
  const pose = v.pose ?? {};
  copyReport(v, report, pose);
  pose.x = shown.x;
  pose.z = shown.z;
  pose.angle = shown.angle;
  pose.clock = time;
  pose.pace = shown.pace;
  // Only the metro knows these, see metro-plan.js.
  pose.stood = shown.stood;
  pose.goes = shown.goes;
  pose.brakes = brakes(shown);
  // Placed anew, so pass-by.js has not moved it yet.
  pose.aside = false;
  return pose;
}
