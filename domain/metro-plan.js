import { locate, trackPoint } from "./metro-line.js";

// The metro reports where it passes fixed points of its line, some fifty metres
// apart, and nothing while it stands. The place and the speed there are right.
// When it passed is only known to lie between two samples of the feed. So its
// way goes from point to point at the reported speeds, the time follows from
// that, and a long silence between two points is a stop at a platform.
const degrees = Math.PI / 180;
const most = { gain: 1.2, brake: 1.4 }, slowest = 1;
// How long a train may seem to need for a stretch before it must have stood.
const patience = 4;
// The first report after a stop still tells the speed of the start, although the
// train is well past the platform.
const crawl = 4, crawls = (p) => p.speed > 0.5 && p.speed < crawl;
const round = (a) => (a % 360 + 360) % 360;
const same = (a, b) => Math.hypot(a.x - b.x, a.z - b.z) < 0.5;
const course = (a, b) => round(Math.atan2(b.x - a.x, a.z - b.z) / degrees);

// A place that the train passed, on its track as far as that is laid.
function passed(p, before, after, held) {
  const known = before && !same(before, p) ? (after ? course(before, after) : course(before, p)) : after ? course(p, after) : p.angle;
  const knot = { x: p.x, z: p.z, angle: known, speed: Math.max(slowest, p.speed >= 0 ? p.speed : 10), time: p.time, to: p.to, track: null, s: 0 };
  const spot = locate(knot, held);
  if (spot) {
    knot.track = spot.track;
    knot.s = spot.s;
    along(spot.track, spot.s, knot);
  }
  return knot;
}
const ahead = [0, 0], behind = [0, 0];
function along(track, s, out) {
  trackPoint(track, s + 1, ahead);
  trackPoint(track, s - 1, behind);
  out.x = (ahead[0] + behind[0]) / 2;
  out.z = (ahead[1] + behind[1]) / 2;
  out.angle = round(Math.atan2(ahead[0] - behind[0], behind[1] - ahead[1]) / degrees);
  return out;
}
// The line between two places, walked by its length.
function line(a, b, bow) {
  if (a.track && a.track === b.track && b.s > a.s) return { length: b.s - a.s, at: (way, out) => along(a.track, Math.min(a.track.length, a.s + way), out) };
  return bow(a, b);
}

// The place of report i. Repeated reports are the same place. It is settled
// once, together with the way there from the place before.
export function settleMetro(points, i, carriesOn, bow) {
  let j = i;
  while (j > 0 && !points[j].knot && carriesOn("metro", points[j - 1], points[j])) j--;
  for (; j <= i; j++) {
    const p = points[j], last = points[j - 1];
    if (p.knot) continue;
    if (!last?.knot || !carriesOn("metro", last, p)) p.knot = begin(points, j, carriesOn);
    else if (same(last, p)) p.knot = last.knot;
    else p.knot = reach(last, p, following(points, j, carriesOn), bow);
  }
  return points[i].knot;
}
// The next place after report i, if it is known yet.
function following(points, i, carriesOn) {
  for (let j = i + 1; j < points.length && carriesOn("metro", points[j - 1], points[j]); j++)
    if (!same(points[j], points[i])) return points[j];
}
function begin(points, i, carriesOn) {
  const p = points[i], next = following(points, i, carriesOn), knot = passed(p, undefined, next);
  // Silent from the start: it stands already, or has just left.
  if (next && (crawls(next) || next.time - p.time > 2 * Math.hypot(next.x - p.x, next.z - p.z) / (knot.speed + next.speed) + patience + 3)) knot.time -= 40;
  return knot;
}
function reach(last, p, next, bow) {
  const a = last.knot, b = passed(p, a, next, a.track), way = line(a, b, bow), d = way.length, v = a.speed;
  // Now and then a report says that it stands while it runs.
  if (!(p.speed > 0.5) && next?.speed > 0.5) {
    const n = Math.hypot(next.x - p.x, next.z - p.z);
    b.speed = Math.max(slowest, Math.sqrt(v * v + (next.speed ** 2 - v * v) * d / (d + n)));
  }
  const from = last.time, to = p.time, time = a.time + 2 * d / (v + b.speed);
  b.way = way;
  b.from = a;
  const standing = v <= slowest;
  if (standing || from - time > patience || crawls(p) && v > 6 && d > 40) {
    // It stood between the two, at a known platform if one is there.
    const platform = a.track && a.track === b.track ? a.track.stops.find((s) => s > a.s + 5 && s < b.s - 5) : undefined;
    const stop = standing ? 0 : platform ? platform - a.s : Math.max(0.3 * d, Math.min(0.75 * d, v * v / 2));
    // The longer it was silent, the surer it has stood.
    if (standing || v * v / 2 / stop < (from - time > 12 ? 2.8 : 2)) {
      const n = next?.speed > crawl ? next.speed ** 2 / 2 / (d - stop + Math.hypot(next.x - p.x, next.z - p.z)) : 0.9;
      b.speed = Math.max(slowest, Math.sqrt(2 * Math.max(0.8, Math.min(most.gain, n)) * (d - stop)));
      const leaving = 2 * (d - stop) / b.speed;
      b.time = Math.max(a.time + 2 * stop / v + leaving, to - Math.min(1.5, (to - from) / 2));
      b.stand = { stop, arrives: 2 * stop / v, leaves: b.time - a.time - leaving };
      return b;
    }
  }
  // Nobody saw when the first place of a run was passed, or left.
  if (!a.from && (time > to || time < from)) {
    a.time = to - Math.min(0.5, (to - from) / 2) - 2 * d / (v + b.speed);
    b.time = a.time + 2 * d / (v + b.speed);
    return b;
  }
  // Early or late: it makes up for it by and by.
  const share = time > to ? Math.min(0.2, (time - to) / 8) : time < from ? -Math.min(0.2, (from - time) / 10) : 0;
  b.speed = Math.max(slowest, Math.sqrt(Math.max(0, v * v - 2 * most.brake * d)), Math.min(b.speed * (1 + share), Math.sqrt(v * v + 2 * most.gain * d)));
  b.time = a.time + 2 * d / (v + b.speed);
  return b;
}
// Metres and speed on the way to a place, some seconds after the one before. While
// it stands also for how long it has stood, and how long it still will.
function progress(a, b, t) {
  const { stand, way } = b, v = a.speed, w = b.speed;
  if (stand) {
    if (t < stand.arrives) return [v * t - v * t * t / stand.arrives / 2, v * (1 - t / stand.arrives)];
    if (t < stand.leaves) return [stand.stop, 0, t - stand.arrives, stand.leaves - t];
    const go = t - stand.leaves, gain = w / Math.max(1e-6, b.time - a.time - stand.leaves);
    return [stand.stop + gain * go * go / 2, gain * go];
  }
  const gain = (w * w - v * v) / 2 / Math.max(1e-6, way.length);
  return [v * t + gain * t * t / 2, v + gain * t];
}
// No further place is known: it brakes for the platform that it approaches, or
// goes on to where the next report is due and then slows down.
function open(a, t, out) {
  if (a.speed <= slowest) return Object.assign(out, { x: a.x, z: a.z, angle: a.angle, pace: 0, stood: t, goes: undefined });
  const v = a.speed, platform = a.track?.stops.find((s) => s > a.s + 5 && s < a.s + 130);
  const slows = platform ? platform - a.s : v < 12.6 ? Math.max(35, v * v / 2 / 0.95) : 0;
  const free = slows ? Math.max(0, slows - v * v / 2 / 0.95) : 60 + 3 * v, brake = slows ? v * v / 2 / (slows - free) : 0.95;
  const before = free / v, late = Math.max(0, Math.min(v / brake, t - before)), way = v * Math.min(t, before) + v * late - brake * late * late / 2;
  // Straight on where the surveyed track ends, or where there is none.
  const surveyed = a.track ? Math.max(0, Math.min(way, a.track.length - 12 - a.s)) : 0, beyond = way - surveyed;
  if (a.track) along(a.track, a.s + surveyed, out);
  else Object.assign(out, { x: a.x, z: a.z, angle: a.angle });
  out.x += Math.sin(out.angle * degrees) * beyond;
  out.z -= Math.cos(out.angle * degrees) * beyond;
  out.pace = v - brake * late;
  out.stood = late < v / brake ? undefined : t - before - late;
  out.goes = undefined;
  return out;
}

// The way between report i and the next. Places ahead may be passed before
// their report, those behind a little after it.
export function metroStretch(points, i, carriesOn, bow) {
  const from = points[i], next = points[i + 1], knots = [settleMetro(points, i, carriesOn, bow)];
  const until = next ? next.time : Infinity;
  for (let k = knots[0]; k.from && k.time > from.time - 0.001; k = k.from) knots.unshift(k.from);
  for (let j = i + 1; j < points.length && knots.at(-1).time <= until && carriesOn("metro", points[j - 1], points[j]); j++) {
    const knot = settleMetro(points, j, carriesOn, bow);
    if (knot !== knots.at(-1)) knots.push(knot);
  }
  // Older places are not needed any more.
  let old = knots[0];
  for (let k = 0; k < 8 && old; k++) old = old.from;
  if (old) old.from = undefined;
  return {
    from, next,
    at(time, out) {
      let k = 0;
      while (k + 1 < knots.length && knots[k + 1].time <= time) k++;
      const a = knots[k], b = knots[k + 1], t = Math.max(0, time - a.time);
      // After a jump in time the next place may not know the way from here.
      if (!b?.way) return open(a, t, out);
      const [way, pace, stood, goes] = progress(a, b, t);
      b.way.at(way, out);
      Object.assign(out, { pace, stood, goes });
      return out;
    },
  };
}
