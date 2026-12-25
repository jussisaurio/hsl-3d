import { closing, offset, part, rejoin } from "./rejoin.js";

// A tram keeps to its track. Fixes wander by some metres, so the nearest rail
// is now this one and now the next. This keeps a path along the rails, goes on
// along it at the pace of the reports, takes the branch that they take, and
// changes tracks only if they clearly fit another one better.
const degrees = Math.PI / 180;
const reach = 6, worse = 3, againstDrawing = 5, probes = [4, 10, 18, 28];

export function createRide() {
  return { path: [], raw: { x: NaN, z: NaN, angle: NaN, pace: 0 }, at: 0, gain: 0, look: -Infinity, shown: { x: 0, z: 0, angle: 0, pace: 0, ...offset } };
}

// The way ahead as reported: where it is now, then the next fixes.
const ahead = [];
function outlook(v, x, z, angle) {
  let n = 0;
  const put = (a, b) => { (ahead[n] ??= [0, 0])[0] = a; ahead[n++][1] = b; };
  put(x, z);
  const { points = [], cursor = 0 } = v;
  for (let i = cursor + 1; i < points.length && n < 7 && points[i].time - points[cursor].time < 25; i++) {
    const [a, b] = ahead[n - 1], d = Math.hypot(points[i].x - a, points[i].z - b);
    if (points[i].line !== points[cursor].line || d > 250) break;
    if (d > 4) put(points[i].x, points[i].z);
  }
  // Beyond the last fix it is thought to go straight on.
  const [a, b] = ahead[n - 1], [c, e] = n > 1 ? ahead[n - 2] : [a - Math.sin(angle * degrees), b + Math.cos(angle * degrees)], d = Math.hypot(a - c, b - e) || 1;
  put(a + (a - c) / d * 40, b + (b - e) / d * 40);
  ahead.length = n;
}
function toOutlook(x, z) {
  let best = Infinity;
  for (let i = 1; i < ahead.length; i++) {
    const [a, b] = ahead[i - 1], [c, d] = ahead[i], u = c - a, w = d - b;
    const t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * w) / (u * u + w * w || 1)));
    best = Math.min(best, (a + u * t - x) ** 2 + (b + w * t - z) ** 2);
  }
  return Math.sqrt(best);
}

// The branch after an edge: where tracks part, the one along the reports.
function onward(rails, e) {
  const { outs } = e;
  if (!outs?.length) return rails.across?.(e);
  if (outs.length === 1 || !ahead.length) return outs[0];
  let best = Infinity, chosen;
  for (let k = 0; k < outs.length; k++) {
    let cost = k * 0.3, edge = outs[k], from = 0;
    for (const s of probes) {
      while (s > from + edge.length && edge.outs?.length) { from += edge.length; edge = edge.outs[0]; }
      const t = Math.min(s - from, edge.length + 5);
      cost += Math.min(8, toOutlook(edge.a + edge.dx * t, edge.b + edge.dz * t));
    }
    if (cost < best) { best = cost; chosen = outs[k]; }
  }
  return chosen;
}
// `at` counts metres from the start of the first edge of the path.
function lay(rails, path, at, before, after) {
  while (path[0].from > at - before) {
    const back = path[0].edge.reverse, e = back.outs?.[0] ?? rails.across?.(back);
    if (!e) break;
    path.unshift({ edge: e.reverse, from: path[0].from - e.length });
  }
  for (let last = path.at(-1); last.from + last.edge.length < at + after; last = path.at(-1)) {
    const e = path.length < 200 && onward(rails, last.edge);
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
  for (let i = 0; i < ahead.length - 1; i++) {
    const [x, z] = ahead[i];
    if (i) way += Math.hypot(x - ahead[i - 1][0], z - ahead[i - 1][1]);
    closest(path, x, z, way, 30, fit);
    const w = i ? 0.8 : 1;
    sum += w * Math.min(64, fit.d * fit.d);
    weight += w;
  }
  return sum / weight + (path[0].edge.drawn ? 0 : againstDrawing);
}
const long = () => { let d = 0; for (let i = 1; i < ahead.length - 1; i++) d += Math.hypot(ahead[i][0] - ahead[i - 1][0], ahead[i][1] - ahead[i - 1][1]); return Math.min(260, d) + 20; };
function choose(rails, x, z, angle) {
  const fx = Math.sin(angle * degrees), fz = -Math.cos(angle * degrees), tried = [];
  let best = Infinity, chosen;
  for (const e of rails.near(x, z) ?? []) {
    const dot = e.dx * fx + e.dz * fz;
    if (Math.abs(dot) < 0.64) continue;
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

// `raw` is the way of the reports: x, z, angle and pace. Writes a pose into
// ride.shown and returns whether it is on rails. `body` holds the metres that
// the vehicle reaches before and behind its middle, `middle` tells its pose.
const now = {}, was = {};
export function ride(state, rails, v, raw, dt, body, middle) {
  const { shown } = state, steady = dt >= 0 && dt < 4 && state.live;
  outlook(v, raw.x, raw.z, raw.angle);
  if (!steady) Object.assign(state, { path: [], gain: 0, look: -Infinity }, Object.assign(shown, offset));
  let changed = false, replaced = false;
  state.look += steady ? dt : Infinity;
  if (state.path.length) {
    const pace = steady && dt ? raw.pace : 0;
    lay(rails, state.path, state.at, body.behind + 4, body.before + 30);
    closest(state.path, raw.x, raw.z, state.at, 30, now);
    for (let left = steady ? dt : 0; left > 1e-9; left -= 1 / 60) {
      const t = Math.min(left, 1 / 60);
      state.gain = closing(state.gain, state.at - now.at, pace, t);
      state.at += (pace + state.gain) * t;
      now.at += pace * t;
    }
    shown.pace = raw.pace + state.gain;
    // Judge the track now and then, and only while it moves.
    const crosses = Math.abs(now.dx * Math.sin(raw.angle * degrees) - now.dz * Math.cos(raw.angle * degrees)) < 0.5;
    const strays = crosses || now.d > 2.4 || Math.abs(state.at - now.at) > 25 || state.revision !== rails.revision;
    if (strays && state.look > 0.5 && (raw.pace > 1 || crosses || state.revision !== rails.revision)) {
      state.look = 0;
      const other = choose(rails, raw.x, raw.z, raw.angle);
      lay(rails, state.path, state.at, body.behind + 4, long() + 30);
      const cost = misfit(state.path, now.at);
      const gone = state.revision !== rails.revision && !rails.holds(state.path, state.at);
      replaced = gone && raw.pace < 0.3;
      if (other ? gone || crosses || other.cost < cost - worse || now.d > reach + 3 : gone || crosses || now.d > reach + 1) {
        state.path = other?.path ?? [];
        if (other) state.at = other.at;
        state.gain = 0;
        changed = true;
      }
      state.revision = rails.revision;
    }
  } else if (state.look > 0.25 || !steady) {
    state.look = 0;
    const found = choose(rails, raw.x, raw.z, raw.angle);
    if (found) {
      state.path = found.path;
      state.at = found.at;
      changed = true;
    }
    state.revision = rails.revision;
  }
  const on = state.path.length > 0;
  Object.assign(was, { x: shown.x, z: shown.z, pace: state.speed ?? shown.pace, angle: shown.angle, front: shown.bends?.[0] ?? 0, rear: shown.bends?.[1] ?? 0 });
  if (on) {
    lay(rails, state.path, state.at, body.behind + 4, body.before + 6);
    middle(state.path, state.at, shown);
  } else {
    Object.assign(shown, { x: raw.x, z: raw.z, angle: raw.angle });
    shown.bends?.fill(0);
  }
  shown.pace = raw.pace + state.gain;
  // A tram at rest cannot drive to rails that came with a new street.
  if (replaced) Object.assign(shown, offset);
  else if (changed && steady) {
    // Go on from the last picture, a step further, in the same direction. The
    // nose and the joints turn to the new track as it moves.
    const s = Math.sin(was.angle * degrees), c = -Math.cos(was.angle * degrees), turned = wrap(shown.angle - was.angle);
    shown.dx = was.x + s * was.pace * dt - shown.x;
    shown.dz = was.z + c * was.pace * dt - shown.z;
    const bend = Math.max(-40, Math.min(40, turned)) * degrees;
    shown.lean = Math.tan(bend);
    shown.gain = was.pace * Math.cos(bend) - shown.pace;
    shown.angle = (shown.angle - bend / degrees + 360) % 360;
    state.twist = [wrap(was.angle - shown.angle), was.front - (shown.bends?.[0] ?? 0), was.rear - (shown.bends?.[1] ?? 0)];
    if (Math.hypot(shown.dx, shown.dz) > 60) Object.assign(shown, offset);
    shown.x += shown.dx;
    shown.z += shown.dz;
  } else rejoin(shown, steady ? dt : 0, 0);
  if (!steady) state.twist = undefined;
  if (state.twist) untwist(state, changed ? 0 : raw.pace * dt);
  // How fast the picture itself moves, over the ground.
  state.speed = (shown.pace + shown.gain) * Math.hypot(1, shown.lean);
  state.live = true;
  return on;
}
const wrap = (a) => ((a + 540) % 360 + 360) % 360 - 180;
function untwist(state, way) {
  const { shown, twist } = state, left = Math.exp(-way / 5);
  for (let i = 0; i < 3; i++) twist[i] *= left;
  shown.angle = (shown.angle + twist[0] + 360) % 360;
  if (shown.bends) for (let i = 0; i < 2; i++) shown.bends[i] += twist[i + 1];
  if (twist.every((a) => Math.abs(a) < 1e-4)) state.twist = undefined;
}
