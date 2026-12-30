import { continuesService } from "./service.js";
import { metroStretch } from "./metro-plan.js";

// The way of a vehicle between its reports. Each report says where it was and
// how fast it went, both with small errors. Straight lines between them change
// speed at every report, as no tram can. This finds the smooth way that agrees
// with both as well as gentle acceleration allows, and stands still at a stop.
const lookahead = 4;
// What is left to go after a stretch. Nobody drives after a leap beyond this.
// A train is let drive after it: it can only be further along its track.
const lost = { train: 300, other: 150 };
const share = (error) => 1 / (error * error);
const weigh = { place: share(1.2), speed: share(0.35), rest: share(0.03), gain: share(0.7) };
const resting = 0.1;
const degrees = Math.PI / 180;

// The speeds of the metro do not belong to its positions.
const sudden = 1.7;
// A report of standing still, followed by one at full speed, was late.
// So is one after which the vehicle stands somewhere else.
const stale = (p, next) => next && (next.speed - p.speed > sudden * (next.time - p.time) || p.speed <= resting && next.speed <= resting && Math.hypot(next.x - p.x, next.z - p.z) > 15);
// Some compasses turn by themselves. In a bend the heading lies between the
// way from the last report and the way to the next.
const loose = Math.sin(30 * degrees), least = 6;
const astray = (last, p, next) => {
  if (!last || !next) return false;
  const h = p.angle * degrees, s = Math.sin(h), c = -Math.cos(h);
  const u = p.x - last.x, w = p.z - last.z, a = Math.hypot(u, w), e = next.x - p.x, f = next.z - p.z, b = Math.hypot(e, f);
  if (a < least || b < least) return a + b > 2 * least && (u + e) * s + (w + f) * c < Math.hypot(u + e, w + f) / 2;
  // How far either way leads to the right of it.
  const before = (u * c - w * s) / -a, after = (e * c - f * s) / -b;
  return u * s + w * c < 0 && e * s + f * c < 0 || before > loose && after > loose || before < -loose && after < -loose;
};
const measured = (mode, p, next, last) => !astray(last, p, next) && mode !== "metro" && Number.isFinite(p.speed) && p.speed >= 0 && p.headingKnown !== false && Number.isFinite(p.angle) && !stale(p, next);
const rests = (mode, p, next) => mode !== "metro" && p.speed >= 0 && p.speed <= resting && !stale(p, next);
// A hull keeps moving when its line or destination changes, but a number can
// also turn up on another vehicle far away.
export function carriesOn(mode, a, b) {
  const h = b.time - a.time, way = Math.hypot(b.x - a.x, b.z - a.z);
  return h > 0 && (continuesService(mode, a, b) ? way < 70 * h + 50 : h < 20 && way < 25 * h + 10);
}
function course(p) {
  const h = p.angle * degrees;
  return [Math.sin(h) * p.speed, -Math.cos(h) * p.speed];
}

// What the reports from `j` on say of the knot there: y'Py - 2q'y with
// y = (place, speed), P shared by both axes.
function view(mode, points, j, last) {
  const p = points[j], still = rests(mode, p, points[j + 1]), known = still || measured(mode, p, points[j + 1], points[j - 1]);
  const w = still ? weigh.rest : known ? weigh.speed : 1e-6, [u, v] = known && !still ? course(p) : [0, 0];
  const out = { a: weigh.place, b: 0, c: w, x: p.x * weigh.place, vx: u * w, z: p.z * weigh.place, vz: v * w };
  // A stop hides what follows: it is left with a speed of nothing.
  if (still || j >= last || !carriesOn(mode, p, points[j + 1])) return out;
  const next = link(view(mode, points, j + 1, last), points[j + 1].time - p.time);
  const { bend, dd, dv, vw, vv } = next, [i00, i01, i11] = bend;
  // P = C - B'MB and q = -B'Mq with B = [[-dd, dv], [-dv, vw]].
  const m00 = -dd * i00 - dv * i01, m01 = -dd * i01 - dv * i11, m10 = dv * i00 + vw * i01, m11 = dv * i01 + vw * i11;
  out.a += dd - (-dd * m00 - dv * m01);
  out.b += -dv - (dv * m00 + vw * m01);
  out.c += vv - (dv * m10 + vw * m11);
  out.x -= m00 * next.after.x + m01 * next.after.vx;
  out.vx -= m10 * next.after.x + m11 * next.after.vx;
  out.z -= m00 * next.after.z + m01 * next.after.vz;
  out.vz -= m10 * next.after.z + m11 * next.after.vz;
  return out;
}
// The integral of the squared acceleration of a cubic over h seconds is
// 12dd/h3 - 12d(v+w)/h2 + 4(vv+vw+ww)/h for a way d and end speeds v and w.
function link(after, h) {
  const g = weigh.gain, dd = 12 * g / h ** 3, dv = -6 * g / h ** 2, vv = 4 * g / h, vw = 2 * g / h;
  const m00 = dd + after.a, m01 = dv + after.b, m11 = vv + after.c, det = m00 * m11 - m01 * m01;
  return { after, dd, dv, vv, vw, bend: [m11 / det, -m01 / det, m00 / det] };
}

const wrap = (a) => ((a + 540) % 360 + 360) % 360 - 180;
const round = (a) => (a % 360 + 360) % 360;
// What a driver does on a hard day: getting away, braking, and the tightest
// corner. A leap of the fixes is caught up a little faster than they report.
const most = { gain: 1.4, brake: 2.2, radius: { tram: 15, train: 150, other: 8 }, hurry: 1.25, extra: 1.5 };

// A recording can change hundreds of reports on the same second. Prepare
// the following stretch only when it needs a single new knot. Even the
// last fix in view() consults its neighbour, so a later extension of the
// recording must have nothing left to add to that calculation.
export function prepareRecordedStretch({ mode, points, cursor }, time) {
  if (cursor == null || mode === "metro" || mode === "ferry") return;
  const i = cursor + 2, next = points[i - 1];
  if (!next?.knot || next.time <= time || next.time > time + 1.5 ||
      !points[i + lookahead + 1] || points[i].knot) return;
  // Approaching buses look ahead to stationary fixes to find the kerb.
  // Leave their position untouched until the usual moment of interpolation.
  if (mode === "bus" && !(points[i].speed > resting)) return;
  if (carriesOn(mode, next, points[i])) settle(mode, points, i);
}

// The knot of report i: a place, a heading and a speed. It is settled when a
// picture first needs it, from what is known by then, and later reports do not
// move it any more.
export function settle(mode, points, i) {
  let j = i;
  while (j > 0 && !points[j].knot && carriesOn(mode, points[j - 1], points[j])) j--;
  for (; j <= i; j++) {
    const p = points[j];
    if (p.knot) continue;
    const before = points[j - 1], still = rests(mode, p, points[j + 1]);
    if (!before?.knot || !carriesOn(mode, before, p) || Math.hypot(p.x - before.knot.x, p.z - before.knot.z) - Math.max(p.speed ?? 0, before.knot.speed) * (p.time - before.time) > (lost[mode] ?? lost.other)) p.knot = begin(mode, points, j);
    // Fixes wander while a vehicle stands.
    else if (still && before.knot.speed === 0 && rests(mode, before, p) && Math.hypot(p.x - before.knot.x, p.z - before.knot.z) < 6)
      p.knot = { ...before.knot, way: undefined, still: true };
    else p.knot = reach(mode, points, j, before, still);
  }
  return points[i].knot;
}
// The first knot of a run agrees with the reports after it. A compass is no use
// at rest and some vehicles have none, so the way itself tells the heading.
function begin(mode, points, j) {
  const p = points[j];
  if (!points[j + 1] || !carriesOn(mode, p, points[j + 1])) return { x: p.x, z: p.z, angle: p.angle, speed: measured(mode, p) ? p.speed : 0 };
  const { a, b, c, x, vx, z, vz } = view(mode, points, j, Math.min(points.length - 1, j + lookahead)), det = a * c - b * b;
  const u = (a * vx - b * x) / det, w = (a * vz - b * z) / det, pace = Math.hypot(u, w);
  const speed = rests(mode, p, points[j + 1]) ? 0 : Math.min(pace, limit(p.speed ?? pace, 0));
  return { x: (c * x - b * vx) / det, z: (c * z - b * vz) / det, speed, angle: pace > 0.8 ? round(Math.atan2(u, -w) / degrees) : p.angle };
}
// How fast it may go to catch up, for a reported speed and a gap in metres.
const limit = (speed, gap) => speed * most.hurry + most.extra + Math.min(4, 0.08 * gap);
// Trains drive off either way.
const reversed = (mode, knot, p) => mode === "train" && knot.speed < 0.1 && p.speed > 0.5 && Math.hypot(p.x - knot.x, p.z - knot.z) > 1 &&
  Math.abs(wrap(p.angle - knot.angle)) > 120 ? { ...knot, angle: round(knot.angle + 180) } : knot;
function reach(mode, points, j, before, still) {
  const p = points[j], a = reversed(mode, before.knot, p), h = p.time - before.time, s = Math.sin(a.angle * degrees), c = -Math.cos(a.angle * degrees);
  const { after, dd, dv, vw, bend: [i00, i01, i11] } = link(view(mode, points, j, Math.min(points.length - 1, j + lookahead)), h);
  const axis = (place, speed, from, v) => {
    const e = place + dd * from - dv * v, f = speed + dv * from - vw * v;
    return [i00 * e + i01 * f, i01 * e + i11 * f];
  };
  const [x, vx] = axis(after.x, after.vx, a.x, a.speed * s), [z, vz] = axis(after.z, after.vz, a.z, a.speed * c);
  let speed = still ? 0 : Math.hypot(vx, vz);
  const reported = mode !== "metro" && p.speed >= 0 ? p.speed : Math.hypot(p.x - before.x, p.z - before.z) / h;
  const cap = limit(reported, Math.hypot(p.x - a.x, p.z - a.z) - reported * h);
  speed = Math.min(speed, cap);
  const heading = speed > 0.8 ? Math.atan2(vx, -vz) / degrees : p.headingKnown === false ? a.angle : p.angle;
  // Ahead and to the right of the last knot.
  let ahead = (x - a.x) * s + (z - a.z) * c, aside = (z - a.z) * s - (x - a.x) * c, turn = wrap(heading - a.angle);
  const radius = most.radius[mode] ?? most.radius.other, far = Math.hypot(ahead, aside), bearing = Math.atan2(aside, ahead);
  if (Math.abs(bearing) > 0.7) {
    // Fixes that fell behind are waited for. Towards others it has to turn.
    const waits = still || far < 1 || (Math.abs(bearing) > 1.6 && Math.abs(turn) < 90);
    const way = waits ? 0 : Math.min(far, Math.max(speed, a.speed) * h), tight = way / radius, bend = Math.max(-tight, Math.min(tight, 2 * bearing));
    ahead = way && way * Math.sin(bend) / bend;
    aside = way && way * (1 - Math.cos(bend)) / bend;
    turn = bend / degrees;
  } else {
    const corner = far / radius / degrees;
    turn = Math.max(-corner, Math.min(corner, turn));
    // Changing lanes takes two corners, so a short way leaves little room.
    const lane = Math.max(0, ahead) * Math.tan(turn * degrees / 2), room = far * far / 6 / radius;
    aside = lane + Math.max(-room, Math.min(room, aside - lane));
  }
  const curve = bow(a, { x: a.x + s * ahead - c * aside, z: a.z + c * ahead + s * aside, angle: a.angle + turn });
  const pace = drive(a.speed, curve.length, speed, h, cap), end = {};
  curve.at(pace.way, end);
  return { ...end, speed: pace.end, bend: curve.bend, way: { curve, pace, h } };
}
// The way and the speeds of a stretch follow from its first and last
// acceleration. Hold both to what a driver does, and never go backwards.
// at() returns metres travelled and writes speed into the pose being sampled.
function drive(v, way, w, h, cap) {
  const m = way / h, hold = (a) => Math.max(-most.brake, Math.min(most.gain, a));
  let first = hold((6 * m - 4 * v - 2 * w) / h), final = hold((-6 * m + 2 * v + 4 * w) / h);
  if (Math.abs(first - (6 * m - 4 * v - 2 * w) / h) + Math.abs(final - (-6 * m + 2 * v + 4 * w) / h) > 1e-9) {
    // It cannot be there in time. Take the speed that closes the gap next.
    const end = (speed) => hold(2 * (speed - v) / h - first), gap = way - v * h - h * h * (2 * first + end(w)) / 6;
    final = end(Math.max(0, Math.min(Math.max(w, cap), w + gap / h)));
  }
  if (v + h * (first + final) / 2 < 0) {
    // It stands before the time is up.
    if (v < 1e-6) return { way: 0, end: 0, at(t, out) { out.pace = 0; return 0; } };
    const stop = Math.max(v / most.brake, Math.min(h, way > 0 ? 2 * way / Math.max(v, 1e-9) : 0));
    const time = Math.min(h, stop);
    return {
      way: v * time / 2, end: v - v * h / time > 0 ? v - v * h / time : 0,
      at(t, out) {
        out.pace = t < time ? v - v * t / time : 0;
        return t < time ? v * t - v * t * t / time / 2 : v * time / 2;
      },
    };
  }
  // A dip below nothing on the way: brake less at first.
  if (first < 0 && final > 0) {
    const dip = first * first * h / 2 / (final - first);
    if (dip > v) first = -(v / h + Math.sqrt(v * v / h / h + 2 * v * final / h));
  }
  const rise = (final - first) / h;
  return {
    way: v * h + h * h * (2 * first + final) / 6, end: Math.max(0, v + h * (first + final) / 2),
    at(t, out) {
      out.pace = Math.max(0, v + first * t + rise * t * t / 2);
      return v * t + first * t * t / 2 + rise * t ** 3 / 6;
    },
  };
}
// A curve that leaves one place along its heading and arrives along the other,
// walked by its length. It also leaves as bent as the last one ended, or the
// front seats would be thrown sideways at every report.
const steps = 12, unbend = 20;
function bow(a, b) {
  const chord = Math.hypot(b.x - a.x, b.z - a.z);
  const s = Math.sin(a.angle * degrees), c = -Math.cos(a.angle * degrees), u = Math.sin(b.angle * degrees), w = -Math.cos(b.angle * degrees);
  const off = (b.x - a.x) * -c + (b.z - a.z) * s, over = (b.x - a.x) * -w + (b.z - a.z) * u, cross = s * w - c * u, square = chord * chord || 1;
  const reach = Math.min(chord, unbend), more = a.bend === undefined || chord < 0.5 ? 0 : (a.bend - (6 * off - 2 * chord * cross) / square) * reach * reach / 2;
  const along = new Float64Array(steps + 1), quick = new Float64Array(steps + 1);
  const spot = (f, out) => {
    const g = 1 - f, k = f * f * (3 - 2 * f), p = chord * f * g * g, q = -chord * f * f * g;
    out.x = a.x + (b.x - a.x) * k + s * p + u * q;
    out.z = a.z + (b.z - a.z) * k + c * p + w * q;
    const dk = 6 * f * g, dp = chord * g * (1 - 3 * f), dq = chord * f * (3 * f - 2);
    out.dx = (b.x - a.x) * dk + s * dp + u * dq;
    out.dz = (b.z - a.z) * dk + c * dp + w * dq;
    const e = f * chord / reach, r = 1 - e;
    if (!more || e >= 1) return;
    const side = more * e * e * r * r * r, turn = more * e * r * r * (2 - 5 * e) * chord / reach;
    out.x -= c * side;
    out.z += s * side;
    out.dx -= c * turn;
    out.dz += s * turn;
  };
  const o = {}, pace = (f) => { spot(f, o); return Math.hypot(o.dx, o.dz); };
  quick[0] = pace(0);
  for (let i = 1, last = quick[0]; i <= steps; i++) {
    const next = quick[i] = pace(i / steps);
    along[i] = along[i - 1] + (last + 4 * pace((i - 0.5) / steps) + next) / 6 / steps;
    last = next;
  }
  const length = along[steps];
  return {
    length, bend: Math.max(-0.12, Math.min(0.12, (-6 * over - 2 * chord * cross) / square)),
    at(way, out) {
      if (!(length > 1e-6) || way >= length) {
        const past = Math.max(0, way - length);
        out.x = b.x + u * past;
        out.z = b.z + w * past;
        out.angle = round(b.angle);
        return out;
      }
      let i = 0;
      while (along[i + 1] < way) i++;
      // The speed along the curve changes a little within a step.
      const long = along[i + 1] - along[i], from = quick[i], to = quick[i + 1], e = (way - along[i]) / long;
      const f = (i + e) / steps - long * (to - from) / (to + from || 1) * e * (e - 1) / Math.max(1e-6, from + (to - from) * e);
      spot(f, o);
      out.x = o.x;
      out.z = o.z;
      out.angle = round(Math.atan2(o.dx, -o.dz) / degrees);
      return out;
    },
  };
}

// One stretch of the way. at() writes x, z, angle and speed.
export function stretch(mode, points, i) {
  if (mode === "metro") return metroStretch(points, i, carriesOn, bow);
  const from = points[i], next = points[i + 1], a = settle(mode, points, i);
  // It waits here for an assignment that begins elsewhere.
  if (!next || !carriesOn(mode, from, next)) return coast(from, next ? { ...a, speed: 0 } : a);
  const { way } = settle(mode, points, i + 1);
  return {
    from, next,
    at(time, out) {
      if (time < from.time) return arrive(from, a, time, out);
      if (!way) {
        out.x = a.x;
        out.z = a.z;
        out.angle = a.angle;
        out.pace = 0;
        return out;
      }
      const gone = way.pace.at(Math.max(0, Math.min(way.h, time - from.time)), out);
      way.curve.at(gone, out);
      return out;
    },
  };
}
// It was on its way before the first report.
function arrive(from, { x, z, angle, speed }, time, out) {
  const way = speed * (from.time - time);
  out.x = x - Math.sin(angle * degrees) * way;
  out.z = z + Math.cos(angle * degrees) * way;
  out.angle = angle;
  out.pace = speed;
  return out;
}
// Without a next report it does for some seconds what it did before: going on,
// or braking for a stop. Then it waits.
function coast(from, { x, z, angle, speed, way: last }) {
  let trend = 0;
  if (last) {
    const reading = { pace: -0 };
    last.pace.at(last.h, reading);
    const end = reading.pace;
    last.pace.at(Math.max(0, last.h - 1), reading);
    trend = end - reading.pace;
  }
  const slows = trend < -0.3, onward = slows ? 0 : 5, brake = slows ? Math.min(2, -trend) : 1.1;
  const stop = speed / brake, s = Math.sin(angle * degrees), c = -Math.cos(angle * degrees);
  return {
    from, next: undefined,
    at(time, out) {
      if (time < from.time) return arrive(from, { x, z, angle, speed }, time, out);
      const t = time - from.time, late = Math.min(stop, Math.max(0, t - onward));
      const way = speed ? speed * (Math.min(t, onward) + late * (1 - late / stop / 2)) : 0;
      out.x = x + s * way;
      out.z = z + c * way;
      out.angle = angle;
      out.pace = speed ? speed * (1 - late / stop) : 0;
      return out;
    },
  };
}
