import { spring } from "../domain/spring.js";
import { carried, closing, offset, part, rejoin, wrap } from "./rejoin.js";

// A tram keeps to its track. Fixes wander by some metres, so the nearest rail
// is now this one and now the next. This keeps a path along the rails, goes on
// along it at the pace of the reports, takes the branch that they take, and
// changes tracks only if they clearly fit another one better.
const degrees = Math.PI / 180;
const worse = 3;
let kind;

export function createRide() {
  return { path: [], raw: { x: NaN, z: NaN, angle: NaN, pace: 0, speed: undefined }, at: 0, gain: 0, look: -Infinity, shown: { x: 0, z: 0, angle: 0, pace: 0, ...offset } };
}

// The way ahead as reported: where it is now, then the next fixes.
// Shared scratch for one synchronous ride() call. Most frames just follow
// an established track. Read future fixes only at a fork or a new match.
const ahead = Array.from({ length: 8 }, () => [0, 0]);
let aheadCount = 0, aheadDistance = 0;
function outlook(v, raw) {
  if (aheadCount) return;
  const { x, z, angle } = raw;
  let n = 0;
  aheadDistance = 0;
  const put = (a, b) => { ahead[n][0] = a; ahead[n++][1] = b; };
  put(x, z);
  const { points = [], cursor = 0 } = v;
  for (let i = cursor + 1; i < points.length && n < 7 && points[i].time - points[cursor].time < 25; i++) {
    const [a, b] = ahead[n - 1], d = Math.hypot(points[i].x - a, points[i].z - b);
    if (points[i].line !== points[cursor].line || d > 250) break;
    if (d > 4) {
      put(points[i].x, points[i].z);
      aheadDistance += d;
    }
  }
  // Beyond the last fix it is thought to go straight on.
  const [a, b] = ahead[n - 1], [c, e] = n > 1 ? ahead[n - 2] : [a - Math.sin(angle * degrees), b + Math.cos(angle * degrees)], d = Math.hypot(a - c, b - e) || 1;
  put(a + (a - c) / d * 40, b + (b - e) / d * 40);
  aheadCount = n;
}
function toOutlook(x, z) {
  let best = Infinity;
  for (let i = 1; i < aheadCount; i++) {
    const [a, b] = ahead[i - 1], [c, d] = ahead[i], u = c - a, w = d - b;
    const t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * w) / (u * u + w * w || 1)));
    best = Math.min(best, (a + u * t - x) ** 2 + (b + w * t - z) ** 2);
  }
  return Math.sqrt(best);
}

// The branch after an edge: where tracks part, the one along the reports.
function onward(rails, e, v, raw) {
  const { outs } = e;
  if (!outs?.length) return rails.across?.(e);
  if (outs.length === 1) return outs[0];
  // find() already built the outlook when matching candidate paths.
  // Only an extension of the existing path may need to build it here.
  if (!aheadCount) outlook(v, raw);
  let best = Infinity, chosen;
  for (let k = 0; k < outs.length; k++) {
    let cost = k * 0.3, edge = outs[k], from = 0;
    for (const s of kind.probes) {
      while (s > from + edge.length && edge.outs?.length) { from += edge.length; edge = edge.outs[0]; }
      const t = Math.min(s - from, edge.length + 5);
      cost += Math.min(8, toOutlook(edge.a + edge.dx * t, edge.b + edge.dz * t));
    }
    if (cost < best) { best = cost; chosen = outs[k]; }
  }
  return chosen;
}
// `at` counts metres from the start of the first edge of the path.
function lay(rails, path, at, before, after, v, raw) {
  while (path[0].from > at - before) {
    const back = path[0].edge.reverse, e = back.outs?.[0] ?? rails.across?.(back);
    if (!e) break;
    path.unshift({ edge: e.reverse, from: path[0].from - e.length });
  }
  for (let last = path.at(-1); last.from + last.edge.length < at + after; last = path.at(-1)) {
    const e = path.length < 200 && onward(rails, last.edge, v, raw);
    if (!e) break;
    path.push({ edge: e, from: last.from + last.edge.length });
  }
  while (path.length > 1 && path[1].from < at - before - 5) path.shift();
}
// The map draws a bend as straight pieces. The mean place over a few metres of
// them is a curve, a few centimetres inside the corners.
const round = 2;
export function spot(path, at, out) {
  const start = at - round, end = at + round;
  let x = 0, z = 0;
  for (let i = 0; i < path.length; i++) {
    const { edge, from } = path[i], a = i ? Math.max(start, from) : start, b = i + 1 < path.length ? Math.min(end, path[i + 1].from) : end;
    if (b <= a) continue;
    const middle = (a + b) / 2 - from;
    x += (b - a) * (edge.a + middle * edge.dx);
    z += (b - a) * (edge.b + middle * edge.dz);
  }
  out[0] = x / (end - start);
  out[1] = z / (end - start);
  return out;
}
// The place on the path closest to a fix, within some metres of `at`.
function closest(path, x, z, at, span, out) {
  let best = Infinity, place = at;
  for (const { edge, from } of path) {
    if (from > at + span || from + edge.length < at - span) continue;
    const t = Math.max(0, Math.min(edge.length, (x - edge.a) * edge.dx + (z - edge.b) * edge.dz));
    const d = (edge.a + t * edge.dx - x) ** 2 + (edge.b + t * edge.dz - z) ** 2;
    if (d < best) { best = d; place = from + t; out.dx = edge.dx; out.dz = edge.dz; }
  }
  out.at = place;
  out.d = Math.sqrt(best);
  return out;
}
// How badly a path fits the reports ahead, in square metres.
const fit = {};
function misfit(path, at) {
  let sum = 0, weight = 0, way = at;
  for (let i = 0; i < aheadCount - 1; i++) {
    const [x, z] = ahead[i];
    if (i) way += Math.hypot(x - ahead[i - 1][0], z - ahead[i - 1][1]);
    closest(path, x, z, way, 30, fit);
    const w = i ? 0.8 : 1;
    sum += w * Math.min(64, fit.d * fit.d);
    weight += w;
  }
  return sum / weight + (path[0].edge.drawn ? 0 : kind.againstDrawing);
}
const long = () => Math.min(260, aheadDistance) + 20;
function choose(rails, x, z, angle, any = 0.64) {
  const { reach } = kind, fx = Math.sin(angle * degrees), fz = -Math.cos(angle * degrees), tried = [];
  let best = Infinity, chosen;
  for (const e of rails.near(x, z) ?? []) {
    const dot = e.dx * fx + e.dz * fz;
    if (Math.abs(dot) < any) continue;
    const t = Math.max(0, Math.min(e.length, (x - e.a) * e.dx + (z - e.b) * e.dz)), d = Math.hypot(e.a + t * e.dx - x, e.b + t * e.dz - z);
    if (d > reach) continue;
    tried.push({ edge: dot > 0 ? e : e.reverse, at: dot > 0 ? t : e.length - t, rank: d + 6 * (1 - Math.abs(dot)) });
  }
  // One piece of each track is enough.
  tried.sort((a, b) => a.rank - b.rank);
  const seen = new Set();
  for (const { edge, at, rank } of tried) {
    if (seen.has(edge) || seen.size > 400) continue;
    const path = [{ edge, from: 0 }];
    lay(rails, path, at, 15, long());
    for (const p of path) seen.add(p.edge);
    const cost = misfit(path, at) + rank * 0.05;
    if (cost < best) { best = cost; chosen = { path, at, cost }; }
  }
  return chosen;
}
// The compass of a train at rest can point anywhere for minutes. Where all
// tracks around it agree, it stands along them.
function find(rails, v, raw, prior) {
  outlook(v, raw);
  const found = choose(rails, raw.x, raw.z, raw.angle);
  if (found || !kind.reverses || !(Number.isFinite(raw.speed) && raw.speed >= 0 && raw.speed < 0.6)) return found;
  let axis;
  for (const e of rails.near(raw.x, raw.z) ?? []) {
    const t = Math.max(0, Math.min(e.length, (raw.x - e.a) * e.dx + (raw.z - e.b) * e.dz));
    if (Math.hypot(e.a + t * e.dx - raw.x, e.b + t * e.dz - raw.z) > kind.reach) continue;
    if (axis && Math.abs(e.dx * axis.dx + e.dz * axis.dz) < 0.98) return;
    axis ??= e;
  }
  return axis && choose(rails, raw.x, raw.z, prior ?? raw.angle, 0);
}

// `raw` is the way of the reports: x, z, angle and pace. Writes a pose into
// ride.shown and returns whether it is on rails. `body` tells what kind of
// vehicle this is: the metres before and behind its middle, how far a rail may
// be, where it looks at a junction, and pose(), which places it on a path.
// `dock` may move it to a platform track and tells which.
const now = {}, was = {};
export function ride(state, rails, v, raw, dt, body, dock) {
  kind = body;
  const { shown } = state, steady = dt >= 0 && dt < 4 && state.live;
  aheadCount = 0;
  if (!steady) Object.assign(state, { path: [], gain: 0, look: -Infinity }, Object.assign(shown, offset));
  let changed = false, replaced = false;
  state.look += steady ? dt : Infinity;
  if (state.path.length) {
    const pace = steady && dt ? raw.pace : 0;
    lay(rails, state.path, state.at, body.behind + 4, body.before + 30, v, raw);
    closest(state.path, raw.x, raw.z, state.at, 30, now);
    // The reports are at the end of this step already. Go there from its start.
    if (steady) now.at -= pace * dt;
    for (let left = steady ? dt : 0; left > 1e-9; left -= 1 / 60) {
      const t = Math.min(left, 1 / 60);
      state.gain = closing(state.gain, state.at - now.at, pace, t);
      state.at += (pace + state.gain) * t;
      now.at += pace * t;
    }
    shown.pace = raw.pace + state.gain;
    // Judge the track now and then, and only while it moves.
    const agrees = now.dx * Math.sin(raw.angle * degrees) - now.dz * Math.cos(raw.angle * degrees), crosses = Math.abs(agrees) < 0.5 || body.reverses && agrees < 0;
    const strays = crosses || now.d > 2.4 || Math.abs(state.at - now.at) > 25 || state.revision !== rails.revision;
    if (strays && (state.look > 0.5 || agrees < 0) && (raw.pace > 1 || crosses || state.revision !== rails.revision)) {
      state.look = 0;
      const other = find(rails, v, raw, shown.angle);
      lay(rails, state.path, state.at, body.behind + 4, long() + 30);
      const cost = misfit(state.path, now.at);
      const gone = state.revision !== rails.revision && !rails.holds(state.path, state.at);
      replaced = gone && raw.pace < 0.3;
      if (other ? gone || crosses || other.cost < cost - worse || now.d > body.reach + 3 : gone || crosses || now.d > body.reach + 1) {
        state.path = other?.path ?? [];
        if (other) state.at = other.at;
        state.gain = 0;
        changed = true;
      }
      state.revision = rails.revision;
    }
  } else if (state.look > 0.25 || !steady) {
    state.look = 0;
    const found = find(rails, v, raw, steady ? shown.angle : undefined);
    if (found) {
      state.path = found.path;
      state.at = found.at;
      changed = true;
    }
    state.revision = rails.revision;
  }
  const on = state.path.length > 0;
  carried(shown, steady ? dt : 0, was);
  const bends = shown.bends?.slice();
  if (on) {
    lay(rails, state.path, state.at, body.behind + 4, body.before + 6, v, raw);
    body.pose(state.path, state.at, shown);
  } else {
    shown.x = raw.x;
    shown.z = raw.z;
    shown.angle = raw.angle;
    shown.bends?.fill(0);
  }
  const berth = dock?.(shown);
  if (berth !== state.berth) {
    changed = true;
    // The survey of the platforms has only just arrived.
    if (state.surveyed && raw.pace < 0.3) replaced = true;
  }
  state.berth = berth;
  shown.pace = raw.pace + state.gain;
  // Trains drive off backwards. They look the same from both ends.
  if (changed && body.reverses && Math.abs(wrap(shown.angle - was.angle)) > 120) {
    was.angle += 180;
    was.course += 180;
    bends?.reverse();
  }
  // A tram at rest cannot drive to rails that came with a new street.
  if (replaced) Object.assign(shown, offset);
  else if (changed && steady) {
    part(shown, was, shown);
    state.joints = shown.bends?.map((bend, i) => ({ value: (bends?.[i] ?? 0) - bend, speed: 0 }));
  }
  rejoin(shown, steady && !changed ? dt : 0, 0);
  if (!steady || replaced) state.joints = undefined;
  if (state.joints) straighten(state, changed ? 0 : raw.pace * dt);
  state.live = true;
  return on;
}
// The joints fold to a new track as the tram moves onto it.
function straighten({ shown, joints }, way) {
  for (let i = 0; i < joints.length; i++) {
    spring(joints[i], 0, 0.4, way);
    if (shown.bends) shown.bends[i] += joints[i].value;
  }
}
