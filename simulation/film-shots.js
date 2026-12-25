import { fleetBodies } from "../domain/fleet.js";
import { cover } from "../domain/paving-layers.js";
import { clamp, compose, follower, lensFor, mix, travel } from "./film-path.js";
import { barred, bars, cluttered, crowded, freedom, meets, parked, screened, sheltered, sight, split, thicket } from "./film-clearance.js";
import { glideAt, expected, locate, measure, pointAt, stopsBetween } from "./film-route.js";

// Shots of a vehicle that runs right now. Each kind first proposes itself
// cheaply, then `build` looks for a camera position where nothing is in the
// way. It is a generator, so the search spreads over many frames. A shot knows
// when its subject is on the mark (`ready`), when that chance is gone (`lost`)
// and when there is nothing more to see (`done`).
const find = (feed, id) => { for (const v of feed.vehicles) if (v.id === id) return v; };
const caption = (v) => ({ mode: v.mode, line: v.line, to: v.to });
const sides = [1, -1];

// How far a subject still is from the mark at `goal` metres of its route.
function runner(v, path, at) {
  const m = measure(path.line);
  let hint = at, seen = 0, still = 0, lastX = v.x, lastZ = v.z, left = 0;
  return {
    line: path.line, m, id: v.id,
    get at() { return hint; },
    get still() { return still; },
    get gone() { return left > 0.25; },
    follow(feed, now) {
      const one = find(feed, v.id), dt = seen ? (now - seen) / 1000 : 0;
      seen = now;
      const where = one && one.line === v.line && locate(path.line, m, one, hint);
      if (!where) { left += dt; return; }
      left = 0;
      still = Math.hypot(one.x - lastX, one.z - lastZ) < 0.25 * dt ? still + dt : Math.max(0, still - 2 * dt);
      lastX = one.x;
      lastZ = one.z;
      hint = where.at;
      return one;
    },
  };
}
// Metres that a vehicle still covers before the present shot is over. A mark
// that it passes earlier is of no use.
const until = (v, left) => 0.85 * expected(v) * left;
// Turn of the route between two of its metres, in radians.
function bend(line, m, from, to) {
  const a = pointAt(line, m, from), b = pointAt(line, m, to);
  let most = 0;
  for (let s = from; s <= to; s += 8) {
    const p = pointAt(line, m, s);
    most = Math.max(most, Math.abs(Math.atan2(a.dx * p.dz - a.dz * p.dx, a.dx * p.dx + a.dz * p.dz)));
  }
  return Math.max(most, Math.abs(Math.atan2(a.dx * b.dz - a.dz * b.dx, a.dx * b.dx + a.dz * b.dz)));
}
const beside = (world, p, side, off, height) => {
  const x = p.x - p.dz * off * side, z = p.z + p.dx * off * side;
  return { x, y: world.ground(x, z) + height, z };
};
// On its left the other track is three to five metres away.
const oncoming = (side, off) => side < 0 && off < 6;
// Asphalt and the setts between rails belong to traffic.
const pavement = (world, { x, z }) => ![cover.yard, cover.rows, cover.ballast].includes(world.underfoot(x, z));
const set = (to, from) => { to.x = from.x; to.y = from.y; to.z = from.z; };

// A long lens at the end of a street. The subject comes out of the haze,
// grows and passes.
export const long = {
  kind: "long", height: "low", lens: "long", pace: "slow", modes: ["tram", "train"], weight: 1.25,
  *build({ world, left }, v, path, at) {
    const gone = until(v, left), run = runner(v, path, at), { line, m } = run, total = m.at(-1), body = fleetBodies[v.mode], halts = stopsBetween(path, m, at, at + 470 + gone);
    const reach = v.mode === "train" ? 330 : 190, trees = thicket(world, ...middle(line, m, at + 240 + gone / 2), 480 + gone / 2);
    let best;
    for (let end = at + 110 + gone; end < Math.min(at + 460 + gone, total - 5); end += 18) {
      // A tram that waits at a stop does not grow.
      if (bend(line, m, end - 70, end) > 0.3 || halts.some((s) => s > end - 165 && s < end - 25)) continue;
      const p = pointAt(line, m, end);
      for (const side of sides) for (const off of v.mode === "train" ? [7, 11] : [4.4, 6.2, 8.4]) for (const height of [2.7, 3.5]) {
        if (oncoming(side, off)) continue;
        const eye = beside(world, p, side, off, height);
        if (freedom(world, trees, eye) < 0.7) continue;
        let far = 0, open = 0;
        for (let d = 28; d <= reach; d += 12) {
          const q = pointAt(line, m, end - d), seen = sight(world, trees, eye, q.x, world.ground(q.x, q.z) + 2.2, q.z, 5);
          if (seen < 0.35) break;
          far = d;
          open += seen;
        }
        yield;
        if (far < (v.mode === "bus" ? 95 : 105)) continue;
        // Later is better than a subject that has to be caught half way.
        // On the pavement no van drives up to the lens.
        // Rails of another line may curve through anything else.
        if (v.mode === "tram" && !pavement(world, eye)) continue;
        const score = far - 45 * bars(world, eye, pointAt(line, m, end - 60)) + 40 * open / (far / 12) - (at + gone > end - far ? 60 : 0) - (height > 3 ? 8 : 0);
        if (!(score <= best?.score) && !crowded(world, eye) && !sheltered(world, eye, pointAt(line, m, end - 60)) && ![35, 60, 95].some((d) => screened(eye, pointAt(line, m, end - d))) &&
          !barred(world, eye, [45, 60, 80, 105, far].map((d) => pointAt(line, m, end - d)))) best = { score, eye, end, far, side };
      }
    }
    if (!best) return;
    const { eye, end, far, side } = best;
    // The camera sits still. Only the head turns.
    const x = follower(0.7), z = follower(0.7), swing = follower(1.2);
    let aim;
    const close = v.mode === "train" ? 60 : 34, fov = clamp(1500 / far, 7.5, 13);
    return {
      kind: "long", name: `long ${v.line} ${Math.round(end / 90)}`, subject: v.id, x: eye.x, z: eye.z, eye, seconds: 13, min: 5, caption: caption(v),
      first: { ...spot(line, m, end - far), distance: far },
      ready(feed, now) { const one = run.follow(feed, now), left = end - run.at; return left < far && left > 86 && run.still < 1 && one?.speed > 2 && !parked(feed, v.id, eye, spot(line, m, end - 60)); },
      lost(feed, now) { run.follow(feed, now); return run.gone || end - run.at < 84; },
      wait: () => (end - far - run.at) / expected(v),
      gone: () => run.gone,
      done: (age) => end - run.at < close || (run.still > 3 && age > 7),
      pose(out, t, dt, feed, aspect, now) {
        run.follow(feed, now);
        const q = pointAt(line, m, Math.min(run.at + body.length * 0.3, end - close * 0.7)), wide = lensFor(fov, aspect);
        const near = clamp(1 - (end - run.at) / far, 0, 1);
        aim = { x: x(q.x, dt), y: world.ground(q.x, q.z) + 2.4, z: z(q.z, dt) };
        set(out.eye, eye);
        out.fov = wide;
        compose(out.aim, eye, aim, wide, aspect, side * swing(mix(-0.34, -0.12, near), dt), -0.16);
      },
      focus: () => aim,
    };
  },
};

// At kerb height while it goes by, looking up the road or after it.
export const kerb = {
  kind: "kerb", height: "low", lens: "wide", pace: "fast", modes: ["tram", "bus"], weight: 1.1, steady: true,
  *build({ world, random, left }, v, path, at) {
    const gone = until(v, left), run = runner(v, path, at), { line, m } = run, total = m.at(-1), trees = thicket(world, ...middle(line, m, at + 170 + gone / 2), 300 + gone / 2);
    const away = random() < 0.4 ? 1 : -1, aside = locate(line, m, v, at)?.off ?? 0; // beside its published line
    const halts = stopsBetween(path, m, at, at + 390 + gone);
    let best;
    for (let end = at + 60 + gone; end < Math.min(at + 330 + gone, total - 50); end += 9) {
      if (bend(line, m, end - 45, end + 40) > 0.35 || halts.some((s) => s > end - 75 && s < end + 28)) continue;
      const p = pointAt(line, m, end);
      for (const side of sides) for (const off of [4.8, 6.4, 8.4]) {
        if (oncoming(side, off) || off - aside < 3.9) continue;
        const eye = beside(world, p, side, off, 0.85);
        const to = pointAt(line, m, end + away * 24);
        // The slide along the kerb needs room at both ends.
        if ([-0.6, 0.6].some((k) => freedom(world, trees, { x: eye.x + p.dx * k, y: eye.y, z: eye.z + p.dz * k }) < 0.8) || crowded(world, eye, 1.6) || split(world, eye, to, 4.5, 0.5) || cluttered(eye, to) || screened(eye, to) || !pavement(world, eye)) continue;
        let open = 0;
        for (const d of [-60, -40, -25, -12, 12, 25, 40]) {
          const q = pointAt(line, m, end + d);
          open += sight(world, trees, eye, q.x, world.ground(q.x, q.z) + 1.8, q.z, 3) * (d * away > 0 ? 1 : 0.7);
        }
        yield;
        // Something to look at behind it, instead of a wall right there.
        const back = beside(world, p, -side, 14, 2), deep = sight(world, trees, eye, back.x, back.y, back.z, 1);
        // The pavement is the place to stand, not a lane.
        const kerbside = world.underfoot(eye.x, eye.z) === cover.slabs ? 1.6 : 0;
        const score = open + deep + kerbside + random() * 0.8;
        if (open > 4.3 && !(score <= best?.score)) best = { score, eye, end, side, p };
      }
    }
    if (!best) return;
    const { eye, end, side, p } = best, half = fleetBodies[v.mode].length / 2;
    const to = pointAt(line, m, end + away * 24), look = { x: to.x, y: world.ground(to.x, to.z) + 2.3, z: to.z };
    return {
      kind: "kerb", name: `kerb ${v.line} ${Math.round(end / 60)}`, subject: v.id, x: eye.x, z: eye.z, eye, seconds: away < 0 ? 13 : 9, min: 3.5, caption: caption(v),
      first: { x: look.x, z: look.z, distance: 24 },
      ready(feed, now) { const one = run.follow(feed, now), left = end - run.at; return left < (away < 0 ? 52 : 22) + half && left > (away < 0 ? 22 : 5) + half && run.still < 0.3 && one?.speed > 4 && !parked(feed, v.id, eye, look); },
      lost(feed, now) { run.follow(feed, now); return run.gone || end - run.at < (away < 0 ? 20 : 4) + half; },
      wait: () => (end - (away < 0 ? 48 : 20) - half - run.at) / expected(v),
      gone: () => run.gone,
      done: (age) => run.at - end > (away < 0 ? half + 4 : 42) || (run.still > 2.5 && age > 5),
      pose(out, t, dt, feed, aspect, now) {
        run.follow(feed, now);
        // A short slide along the kerb gives the foreground depth.
        const slide = mix(-0.55, 0.55, travel(t, 9, 1.5)), wide = lensFor(44, aspect);
        out.eye.x = eye.x + p.dx * slide * away;
        out.eye.y = eye.y;
        out.eye.z = eye.z + p.dz * slide * away;
        out.fov = wide;
        compose(out.aim, out.eye, look, wide, aspect, side * away * 0.3, -0.12);
      },
      focus: () => look,
    };
  },
};

// Beside it, at its own speed.
export const track = {
  kind: "track", height: "mid", lens: "normal", pace: "fast", modes: ["tram", "train", "bus"], weight: 1.35,
  *build({ world, random, left }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, total = m.at(-1), long = v.mode === "train", span = long ? 230 : 130;
    at += until(v, left);
    if (at + span + 20 > total || run.still > 1 || !(v.speed > 2.5)) return;
    const trees = thicket(world, ...middle(line, m, at + span / 2), span), halts = stopsBetween(path, m, at, at + span + 160), lean = long ? 34 : 17;
    let best;
    // It keeps rolling while the camera is being prepared.
    for (const lead of [15, 45, 80, 120]) {
      const from = at + lead;
      if (from + span > total || bend(line, m, from, from + span) > 0.42 || halts.some((s) => s > from - 10 && s < from + 85)) continue;
      for (const side of sides) for (const off of long ? [26, 40] : [19, 24, 30]) for (const height of long ? [5, 11] : [3.3, 5.5, 9]) {
        let free = 3, open = 0, n = 0, least = 1;
        for (let s = from - 12; s <= from + span; s += 9) {
          const p = pointAt(line, m, s), eye = beside(world, pointAt(line, m, s + lean * mix(1.2, 0.72, clamp((s - from) / span, 0, 1))), side, off, height);
          free = Math.min(free, freedom(world, trees, eye, 3));
          // It falls back with time, not with the way: a slow tram has it here
          // earlier or later.
          for (const k of [1.2, 0.72]) if (free >= 2.4) free = Math.min(free, freedom(world, trees, beside(world, pointAt(line, m, s + lean * k), side, off, height), 3));
          if (free < 2.4) break;
          // Its middle and both ends, or a tree stands before half of it.
          const y = world.ground(p.x, p.z) + 2, half = 0.4 * fleetBodies[v.mode].length;
          const seen = Math.min(...[-half, 0, half].map((k) => sight(world, trees, eye, p.x + p.dx * k, y, p.z + p.dz * k, 3)));
          open += seen;
          n++;
          least = Math.min(least, seen);
          if (height < 6 && screened(eye, { x: p.x + p.dx * half, z: p.z + p.dz * half }, 40)) least = 0;
          if (least < 0.62) break;
        }
        yield;
        if (free < 2.4 || least < 0.62 || open / n < 0.75) continue;
        // Water, a square or a park beyond it is worth more than a wall.
        const p = pointAt(line, m, from + span / 2), behind = beside(world, p, -side, 45, 3), deep = sight(world, trees, beside(world, p, side, off, height), behind.x, behind.y, behind.z, 1);
        const score = open / n + 0.5 * deep - height * 0.03 - lead * 0.002 + random() * 0.2;
        if (!(score <= best?.score)) best = { score, side, off, height, from };
      }
    }
    if (!best) return;
    const { side, off, height, from } = best;
    const x = follower(0.8), z = follower(0.8), dx = follower(1.1), dz = follower(1.1), level = follower(1.6);
    let at3, dir, start;
    return {
      kind: "track", name: `track ${v.line} ${Math.round(from / 140)}`, subject: v.id, x: v.x, z: v.z, seconds: long ? 11 : 12, min: 5, caption: caption(v),
      first: { ...spot(line, m, from), distance: off },
      ready(feed, now) {
        const one = run.follow(feed, now);
        return !!one && run.at >= from - 8 && run.at < from + 45 && one.speed > 2.5 && run.still < 0.3 &&
          (height > 5 || !meets(feed, v.id, (t) => beside(world, pointAt(line, m, Math.min(total, run.at + lean + one.speed * t)), side, off, height)));
      },
      lost(feed, now) { run.follow(feed, now); return run.gone || run.at > from + 48 || run.still > 6; },
      wait: () => (from - 5 - run.at) / expected(v),
      gone: () => run.gone,
      done: (age) => run.at > from + span - 8 || (run.still > 1.6 && age > 5) || run.gone,
      pose(out, t, dt, feed, aspect, now) {
        const one = run.follow(feed, now) ?? at3;
        const p = glideAt(line, m, run.at), pull = pace(one);
        start ??= run.at;
        dir = { dx: dx(p.dx, dt), dz: dz(p.dz, dt) };
        at3 = { x: x(one.x ?? p.x, dt, p.dx * pull), z: z(one.z ?? p.z, dt, p.dz * pull), speed: one.speed };
        const share = travel(t, 12, 2.5), along = lean * mix(1.2, 0.72, share), wide = lensFor(long ? 30 : 33, aspect);
        const ex = at3.x - dir.dz * off * side + dir.dx * along, ez = at3.z + dir.dx * off * side + dir.dz * along;
        out.eye.x = ex;
        out.eye.z = ez;
        out.eye.y = level(Math.max(world.ground(ex, ez), world.ground(at3.x, at3.z)) + height, dt);
        out.fov = wide;
        // Room in the direction it travels.
        const ahead = long ? 6 : 4;
        compose(out.aim, out.eye, { x: at3.x + dir.dx * ahead, y: world.ground(at3.x, at3.z) + 2.6, z: at3.z + dir.dz * ahead }, wide, aspect, -0.12 * side, -0.14);
      },
      focus: () => at3,
    };
  },
};
const pace = (v) => Math.max(0, v?.speed || 0);
const middle = (line, m, s) => { const p = pointAt(line, m, s); return [p.x, p.z]; };
const spot = (line, m, s) => { const p = pointAt(line, m, s); return { x: p.x, z: p.z }; };

// Close along its side, as if leaning out of the last window. The street comes
// towards the lens and the windows run away from it.
export const flank = {
  kind: "flank", height: "low", lens: "wide", pace: "fast", modes: ["tram"], weight: 1.15,
  *build({ world, left }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, total = m.at(-1), length = fleetBodies[v.mode].length, span = 110;
    at += until(v, left);
    if (at + span + 60 > total || at < 60 || !(v.speed > 3)) return;
    const trees = thicket(world, ...middle(line, m, at + 60), 220), halts = stopsBetween(path, m, at - 30, at + span + 130);
    const back = -0.3 * length, off = 2.75, height = 2.5;
    let from;
    // The right side is the kerb. On the left another tram may come.
    for (const lead of [12, 45, 80, 120]) {
      const begin = at + lead;
      if (begin + span + 30 > total || bend(line, m, begin - 45, begin + span + 10) > 0.16 || halts.some((s) => s > begin - 22 && s < begin + span + 12)) continue;
      let fine = true;
      for (let s = begin; s <= begin + span && fine; s += 2.5) {
        const eye = beside(world, pointAt(line, m, s + back), 1, off, height), near = world.posts(eye.x, eye.z, 4, true);
        fine = freedom(world, trees, eye, 3) >= 1.9;
        for (let i = 0; i < near.length; i += 3) if (near[i + 2] < 0.15 && Math.hypot(near[i], near[i + 1]) < 0.9) fine = false;
        yield;
      }
      if (!fine) continue;
      from = begin;
      break;
    }
    if (from === undefined) return;
    const dx = follower(0.5), dz = follower(0.5), level = follower(1.2), along = follower(0.35), sx = follower(0.35), sz = follower(0.35), look = {};
    return {
      kind: "flank", name: `flank ${v.line} ${Math.round(from / 140)}`, subject: v.id, x: v.x, z: v.z, seconds: 11, min: 5, caption: caption(v),
      first: { ...spot(line, m, from), distance: 12 },
      ready(feed, now) { const one = run.follow(feed, now); return !!one && run.at >= from - 6 && run.at < from + 35 && one.speed > 3 && run.still < 0.2; },
      lost(feed, now) { run.follow(feed, now); return run.gone || run.at > from + 38 || run.still > 6; },
      wait: () => (from - run.at) / expected(v),
      gone: () => run.gone,
      done: (age) => run.at > from + span - 6 || (run.still > 1.2 && age > 5) || run.gone,
      pose(out, t, dt, feed, aspect, now) {
        const one = run.follow(feed, now), at = along(run.at, dt, pace(one)), p = pointAt(line, m, at), q = glideAt(line, m, at + back), far = glideAt(line, m, at + 26);
        const wx = dx(q.dx, dt), wz = dz(q.dz, dt), n = Math.hypot(wx, wz) || 1, out1 = off + 0.35 * travel(t, 11, 3);
        // Rigid to the body that is drawn, which may stand beside its route.
        const ox = sx((one?.x ?? p.x) - p.x, dt), oz = sz((one?.z ?? p.z) - p.z, dt);
        out.eye.x = q.x + ox - wz / n * out1;
        out.eye.z = q.z + oz + wx / n * out1;
        out.eye.y = level(world.ground(q.x, q.z) + height, dt);
        out.fov = lensFor(48, aspect);
        look.x = far.x + ox;
        look.z = far.z + oz;
        look.y = world.ground(far.x, far.z) + 2.6;
        compose(out.aim, out.eye, look, out.fov, aspect, -0.3, 0.04);
      },
      focus: () => look,
    };
  },
};

// Over the roadway, behind it or ahead of it, between the houses.
export const glide = {
  kind: "glide", height: "mid", lens: "normal", pace: "fast", modes: ["tram", "bus", "train"], weight: 0.95,
  *build({ world, random, left }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, total = m.at(-1), span = v.mode === "train" ? 210 : 120, half = fleetBodies[v.mode].length / 2;
    at += until(v, left);
    if (at + span + 90 > total || at < 80 || !(v.speed > 2.5)) return;
    const trees = thicket(world, ...middle(line, m, at + 60), 300);
    if (stopsBetween(path, m, at, at + 85).length) return;
    let best;
    for (const facing of sides) for (const away of [30, 44]) for (const height of [7.6, 11, 17]) {
      const gap = half + away;
      let free = 6, open = 0, n = 0, hidden = 0;
      if (bend(line, m, at - (facing > 0 ? gap : 0), at + span + (facing < 0 ? gap : 0)) > 0.5) continue;
      for (let s = at; s <= at + span + 10; s += 10) {
        const p = pointAt(line, m, s), q = pointAt(line, m, s - facing * gap), eye = { x: q.x, y: world.ground(q.x, q.z) + height, z: q.z };
        free = Math.min(free, freedom(world, trees, eye, 6));
        if (free < 3.9) break;
        const seen = sight(world, trees, eye, p.x, world.ground(p.x, p.z) + 2.5, p.z, 4);
        open += seen;
        n++;
        // Behind a crown for a moment is depth, for longer it is a fault.
        if (seen < 0.5 && (s === at || ++hidden > 2)) break;
      }
      yield;
      if (free < 3.9 || n < span / 10 + 2 || open / n < 0.7) continue;
      const score = open / n + (facing < 0 ? 0.15 : 0) + random() * 0.4 - height * 0.012;
      if (!(score <= best?.score)) best = { score, gap, height, facing };
    }
    if (!best) return;
    const { gap, height, facing } = best, s = follower(1.1), level = follower(2);
    let at3 = { x: v.x, z: v.z };
    return {
      kind: "glide", name: `glide ${v.line} ${Math.round(at / 150)}`, subject: v.id, x: v.x, z: v.z, seconds: 11, min: 5, caption: caption(v),
      first: { x: v.x, z: v.z, distance: gap },
      ready(feed, now) { const one = run.follow(feed, now); return !!one && run.at > at - 12 && run.at < at + 60 && one.speed > 2.5 && run.still < 0.3; },
      lost(feed, now) { run.follow(feed, now); return run.gone || run.at > at + 62 || run.still > 5; },
      wait: () => Math.max(0, at - 10 - run.at) / expected(v),
      gone: () => run.gone,
      done: (age) => run.at > at + span || (run.still > 1.6 && age > 5) || run.gone,
      pose(out, t, dt, feed, aspect, now) {
        const one = run.follow(feed, now), here = s(run.at, dt, pace(one)), wide = lensFor(34, aspect), share = travel(t, 12, 3);
        const p = pointAt(line, m, here), way = here - facing * (gap - 9 * share), q = pointAt(line, m, way - 6), r = pointAt(line, m, way + 6);
        // Cuts the corners of a route made of straight pieces.
        q.x = (q.x + r.x) / 2;
        q.z = (q.z + r.z) / 2;
        // The front is what the picture is about, on whichever side it is.
        const nose = pointAt(line, m, here + (facing < 0 ? 0.7 : 0.2) * half);
        at3 = p;
        out.eye.x = q.x;
        out.eye.z = q.z;
        out.eye.y = level(world.ground(q.x, q.z) + height, dt) + 1.5 * share;
        out.fov = wide;
        compose(out.aim, out.eye, { x: nose.x, y: world.ground(nose.x, nose.z) + 2, z: nose.z }, wide, aspect, 0.2, -0.36);
      },
      focus: () => at3,
    };
  },
};

// People at a stop, and then what they wait for.
export const hold = {
  kind: "hold", height: "low", lens: "long", pace: "still", modes: ["tram", "bus"], weight: 0.85, steady: true,
  *build({ world, random, left }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, half = fleetBodies[v.mode].length / 2;
    at += until(v, left);
    const trees = thicket(world, ...middle(line, m, at + 150), 260);
    let best;
    for (const stop of world.stops.nearest(...middle(line, m, at + 150))) {
      if (!stop.shelter || stop.mode !== v.mode || !stop.services.includes(v.line)) continue;
      const [there] = stopsBetween({ line, stops: [[stop.x, stop.z]] }, m, at + 45, at + 330), near = { at: there };
      if (there === undefined) continue;
      const p = pointAt(line, m, near.at), side = Math.sign(-(stop.x - p.x) * p.dz + (stop.z - p.z) * p.dx) || 1;
      const { x, z } = stop.shelter;
      // From the pavement beside it, looking towards where it comes from.
      for (const along of [9, 12, 15]) for (const out of [-1.4, 0.6, 2.4]) {
        const eye = { x: x + p.dx * along - p.dz * side * out, z: z + p.dz * along + p.dx * side * out };
        eye.y = world.ground(eye.x, eye.z) + 1.5;
        if (freedom(world, trees, eye) < 0.8 || crowded(world, eye, 1) || split(world, eye, { x, z }) || !pavement(world, eye)) continue;
        const open = sight(world, trees, eye, x, world.ground(x, z) + 1.4, z, 2), q = pointAt(line, m, near.at - 30), road = sight(world, trees, eye, q.x, world.ground(q.x, q.z) + 2, q.z, 4);
        yield;
        const score = open + road + 0.06 * Math.min(8, stop.services.length) + random() * 0.4;
        if (open > 0.7 && road > 0.5 && !screened(eye, { x, z }) && !screened(eye, q) && !(score <= best?.score)) best = { score, eye, stop, side, end: near.at, p };
      }
    }
    if (!best) return;
    const { eye, stop, side, end, p } = best, look = { x: stop.shelter.x, y: world.ground(stop.shelter.x, stop.shelter.z) + 1.7, z: stop.shelter.z };
    return {
      kind: "hold", name: `hold ${stop.name}`, subject: v.id, x: eye.x, z: eye.z, eye, seconds: 11, min: 6, caption: { place: stop.name },
      first: { x: look.x, z: look.z, distance: 12 },
      ready(feed, now) { run.follow(feed, now); const left = end - run.at; return left < 75 && left > 28 && !parked(feed, v.id, eye, look); },
      lost(feed, now) { run.follow(feed, now); return run.gone || end - run.at < 26; },
      wait: () => (end - 75 - run.at) / expected(v),
      gone: () => run.gone,
      done: (age) => (age > 8 && run.at > end - half && run.still > 0.8) || run.at > end + half + 6,
      pose(out, t, dt, feed, aspect, now) {
        run.follow(feed, now);
        const push = 1.1 * travel(t, 13, 3);
        out.eye.x = eye.x - p.dx * push;
        out.eye.y = eye.y;
        out.eye.z = eye.z - p.dz * push;
        out.fov = lensFor(30, aspect);
        compose(out.aim, out.eye, look, out.fov, aspect, side * 0.3, -0.08);
      },
      focus: () => look,
    };
  },
};

// A ferry on open water, from low beside its course. The camera rises until it
// looks over the rail, at the people on the upper deck.
export const ferry = {
  kind: "ferry", height: "low", lens: "normal", pace: "slow", modes: ["ferry"], weight: 2.2, fits: (v) => v.speed > 1.2,
  *build({ world, random }, v) {
    if (!(v.speed > 1.2)) return;
    const a = v.angle * Math.PI / 180, dx = Math.sin(a), dz = -Math.cos(a), trees = [];
    let best;
    for (const side of sides) for (const off of [42, 60, 85]) for (const ahead of [70, 40, -30]) {
      let free = 3, wet = true;
      for (let t = 0; t <= 16 && free > 1; t += 2) {
        const go = v.speed * t * 0.35, eye = { x: v.x + dx * (go + ahead) - dz * side * off, z: v.z + dz * (go + ahead) + dx * side * off };
        eye.y = world.ground(eye.x, eye.z) + 2.6;
        if (world.ground(eye.x, eye.z) > 0.9) wet = false;
        free = Math.min(free, freedom(world, trees, eye));
        const x = v.x + dx * v.speed * t, z = v.z + dz * v.speed * t;
        if (sight(world, trees, eye, x, 3, z, 18) < 0.5) free = 0;
      }
      yield;
      const score = (wet ? 0.5 : 0) + random() - off * 0.012;
      if (free > 1 && !(score <= best?.score)) best = { score, side, off, ahead };
    }
    if (!best) return;
    const { side, off, ahead } = best, from = { x: v.x, z: v.z }, x = follower(1.5), z = follower(1.5);
    let one = v, at3 = from, gone = 0;
    const speed = v.speed;
    return {
      kind: "ferry", name: `ferry ${side} ${ahead} ${Math.round(v.x / 500)}`, subject: v.id, x: v.x, z: v.z, seconds: 14, min: 7, caption: caption(v),
      first: { ...from, distance: off },
      ready: (feed) => !!find(feed, v.id),
      lost: (feed) => { const now = find(feed, v.id); return !now || Math.hypot(now.x - from.x, now.z - from.z) > 45; },
      wait: () => 0,
      done: () => gone > 1,
      pose(out, t, dt, feed, aspect) {
        const now = find(feed, v.id);
        gone = now ? 0 : gone + dt;
        one = now ?? one;
        at3 = { x: x(one.x, dt, dx * speed), z: z(one.z, dt, dz * speed) };
        const go = speed * 0.35 * t;
        out.eye.x = from.x + dx * (go + ahead) - dz * side * off;
        out.eye.z = from.z + dz * (go + ahead) + dx * side * off;
        out.eye.y = world.ground(out.eye.x, out.eye.z) + 2.6 + 6 * travel(t, 14, 4);
        out.fov = lensFor(30, aspect);
        compose(out.aim, out.eye, { x: at3.x, y: 5, z: at3.z }, out.fov, aspect, 0.18, -0.22);
      },
      focus: () => at3,
    };
  },
};

// A ferry at its quay. The camera rises beside it until the people on the upper
// deck are in the picture.
export const berth = {
  kind: "berth", height: "mid", lens: "normal", pace: "slow", modes: ["ferry"], weight: 0.9, steady: true, rare: true, fits: (v) => !(v.speed > 0.4),
  *build({ world, random }, v) {
    const a = v.angle * Math.PI / 180, dx = Math.sin(a), dz = -Math.cos(a), trees = thicket(world, v.x, v.z, 70), look = { x: v.x, y: 5, z: v.z };
    let best;
    for (const side of sides) for (const off of [30, 38, 48]) for (const ahead of [26, 12, -12, -26]) {
      const x = v.x + dx * ahead - dz * side * off, z = v.z + dz * ahead + dx * side * off, low = { x, y: world.ground(x, z) + 2.6, z }, top = { x, y: low.y + 6, z };
      const free = Math.min(freedom(world, trees, low), freedom(world, trees, top));
      yield;
      if (free < 1.5 || [-12, 0, 12].some((k) => sight(world, trees, low, v.x + dx * k, 5, v.z + dz * k, 9) < 0.6 || sight(world, trees, top, v.x + dx * k, 5, v.z + dz * k, 9) < 0.6)) continue;
      const score = (world.ground(x, z) < 0.3 ? 0.5 : 0) + random() - off * 0.012;
      if (!(score <= best?.score)) best = { score, side, off, low };
    }
    if (!best) return;
    const { low, side } = best, there = (feed) => { const now = find(feed, v.id); return now && Math.hypot(now.x - v.x, now.z - v.z) < 12; };
    return {
      kind: "berth", name: `berth ${v.line} ${side}`, subject: v.id, x: low.x, z: low.z, eye: low, seconds: 13, min: 6, caption: caption(v),
      first: { x: v.x, z: v.z, distance: best.off },
      ready: (feed) => !!there(feed),
      lost: (feed) => !there(feed),
      wait: () => 0,
      // It may cast off meanwhile. Then it leaves the picture.
      done: (age) => age > 13,
      pose(out, t, dt, feed, aspect) {
        const go = 5 * travel(t, 13, 3) - 2.5;
        out.eye.x = low.x + dx * go;
        out.eye.y = low.y + 6 * travel(t, 13, 4);
        out.eye.z = low.z + dz * go;
        out.fov = lensFor(30, aspect);
        compose(out.aim, out.eye, look, out.fov, aspect, side * 0.12, -0.16);
      },
      focus: () => look,
    };
  },
};

// Positions of two trams in a row can run into each other.
const close = (feed, v) => {
  const a = v.angle * Math.PI / 180, dx = Math.sin(a), dz = -Math.cos(a);
  return feed.vehicles.some((o) => o.id !== v.id && Math.abs((o.x - v.x) * dx + (o.z - v.z) * dz) < 45 && Math.abs((o.z - v.z) * dx - (o.x - v.x) * dz) < 2.2);
};

// From a passenger's seat, through the glass. The city goes by, near and far.
export const seat = {
  kind: "window", height: "low", lens: "wide", pace: "fast", modes: ["tram", "bus"], weight: 0.7,
  // Rain and the lamps of a night are at home on a pane.
  best: ({ rain, night }) => (rain ? 1.9 : 1) * (night ? 1.3 : 1),
  *build({ world, left }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, total = m.at(-1), span = 14 * expected(v), mount = world.seat(v);
    at += until(v, left);
    if (!mount || !(v.speed > 3)) return;
    // Where the passenger sits and looks, as metres and an angle of the vehicle.
    const a = v.angle * Math.PI / 180, fx = Math.sin(a), fz = -Math.cos(a), { eye, aim } = mount;
    const ahead = (eye.x - v.x) * fx + (eye.z - v.z) * fz, out = (eye.z - v.z) * fx - (eye.x - v.x) * fz, high = eye.y - world.ground(v.x, v.z);
    const turn = Math.atan2((aim.z - eye.z) * fx - (aim.x - eye.x) * fz, (aim.x - eye.x) * fx + (aim.z - eye.z) * fz);
    const halts = stopsBetween(path, m, at, at + span + 260), trees = thicket(world, ...middle(line, m, at + 120 + span / 2), 160 + span / 2);
    let best;
    for (let from = at + 8; from < Math.min(at + 230, total - span - 20); from += 24) {
      if (halts.some((s) => s > from - 12 && s < from + span + 15) || bend(line, m, from, from + span) > 0.9) continue;
      let sum = 0, n = 0, near = Infinity;
      for (let s = from; s <= from + span; s += 9) {
        const p = pointAt(line, m, s), x = p.x + p.dx * ahead - p.dz * out, z = p.z + p.dz * ahead + p.dx * out, y = world.ground(p.x, p.z) + high;
        if (freedom(world, trees, { x, y, z }, 1) < 0.4) near = 0; // twigs in the window
        for (const more of [-0.25, 0.25]) {
          const c = Math.cos(turn + more), q = Math.sin(turn + more), dx = p.dx * c - p.dz * q, dz = p.dz * c + p.dx * q;
          // From nought: some lines pass below a house.
          let free = 0;
          while (free < 140 && !(world.roof(x + dx * free, z + dz * free) > y + 0.02 * free)) free += 5;
          sum += free;
          n++;
          near = Math.min(near, free);
        }
      }
      yield;
      const score = sum / n;
      if (score > 30 && near > 6 && !(score <= best?.score)) best = { score, from };
    }
    if (!best) return;
    const { from } = best, look = {};
    return {
      kind: "window", name: `window ${v.line} ${Math.round(from / 200)}`, subject: v.id, aboard: v.id, near: 0.169, x: v.x, z: v.z, seconds: 13, min: 6, caption: caption(v),
      first: { ...spot(line, m, from), distance: 30 },
      ready(feed, now) { const one = run.follow(feed, now); return !!one && world.cabin(v.mode) && !close(feed, one) && run.at >= from - 6 && run.at < from + 40 && one.speed > 2.5 && run.still < 0.3; },
      lost(feed, now) { run.follow(feed, now); return run.gone || run.at > from + 42 || run.still > 6; },
      wait: () => (from - run.at) / expected(v),
      gone: () => run.gone,
      done: (age) => run.at > from + span || (run.still > 2.5 && age > 6) || run.gone,
      // Rigid to the vehicle, like everything around the seat. Only the head turns.
      pose(out, t, dt, feed, aspect, now) {
        const one = run.follow(feed, now), there = one && world.seat(one);
        if (!there) return;
        const { eye, aim } = there, way = (0.5 - travel(t, 13, 4)) * 0.3 * Math.sign(turn), c = Math.cos(way), q = Math.sin(way), dx = aim.x - eye.x, dz = aim.z - eye.z;
        set(out.eye, eye);
        out.aim.x = eye.x + dx * c + dz * q;
        out.aim.z = eye.z + dz * c - dx * q;
        out.aim.y = aim.y;
        out.fov = lensFor(56, aspect);
        look.x = eye.x + 2 * dx;
        look.z = eye.z + 2 * dz;
      },
      focus: () => look,
    };
  },
};

export const live = [long, kerb, track, flank, glide, hold, ferry, berth, seat];
