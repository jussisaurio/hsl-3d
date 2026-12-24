import { fleetBodies } from "../domain/fleet.js";
import { cover } from "../domain/paving-layers.js";
import { clamp, compose, follower, lensFor, mix, smooth, travel } from "./film-path.js";
import { cluttered, crowded, freedom, sight, thicket, topAt } from "./film-clearance.js";
import { expected, locate, measure, pointAt, stopsBetween } from "./film-route.js";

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
    get gone() { return left > 0.7; },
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
const set = (to, from) => { to.x = from.x; to.y = from.y; to.z = from.z; };

// A long lens at the end of a street. The subject comes out of the haze,
// grows and passes.
export const long = {
  kind: "long", height: "low", lens: "long", pace: "slow", modes: ["tram", "bus", "train"], weight: 1.25,
  *build({ world, feed, now }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, total = m.at(-1), body = fleetBodies[v.mode];
    const reach = v.mode === "train" ? 330 : 190, trees = thicket(world, ...middle(line, m, at + 240), 480);
    let best;
    for (let end = at + 110; end < Math.min(at + 460, total - 5); end += 18) {
      if (bend(line, m, end - 70, end) > 0.3) continue;
      const p = pointAt(line, m, end);
      for (const side of sides) for (const off of v.mode === "train" ? [7, 11] : [4.4, 6.2]) for (const height of [2.7, 3.5]) {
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
        const score = far + 40 * open / (far / 12) - (at > end - far ? 60 : 0) - (height > 3 ? 8 : 0);
        if (!(score <= best?.score) && !crowded(world, eye)) best = { score, eye, end, far, side };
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
      ready(feed, now) { const one = run.follow(feed, now), left = end - run.at; return left < far && left > 86 && run.still < 1 && one?.speed > 2; },
      lost(feed, now) { run.follow(feed, now); return run.gone || end - run.at < 84; },
      wait: () => (end - far - run.at) / expected(v),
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
  *build({ world, random }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, total = m.at(-1), trees = thicket(world, ...middle(line, m, at + 170), 300);
    const away = random() < 0.4 ? 1 : -1;
    const halts = stopsBetween(path, m, at, at + 390);
    let best;
    for (let end = at + 60; end < Math.min(at + 330, total - 50); end += 9) {
      if (bend(line, m, end - 45, end + 40) > 0.35 || halts.some((s) => s > end - 75 && s < end + 28)) continue;
      const p = pointAt(line, m, end);
      for (const side of sides) for (const off of [4.8, 6.4, 8.4]) {
        const eye = beside(world, p, side, off, 0.85);
        const to = pointAt(line, m, end + away * 24);
        if (freedom(world, trees, eye) < 0.8 || crowded(world, eye, 1.6) || cluttered(eye, to)) continue;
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
      ready(feed, now) { const one = run.follow(feed, now), left = end - run.at; return left < (away < 0 ? 52 : 34) + half && left > 22 + half && run.still < 0.3 && one?.speed > 4; },
      lost(feed, now) { run.follow(feed, now); return run.gone || end - run.at < 20 + half; },
      wait: () => (end - 48 - half - run.at) / expected(v),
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
  *build({ world, random }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, total = m.at(-1), long = v.mode === "train", span = long ? 230 : 130;
    if (at + span + 20 > total || run.still > 1 || !(v.speed > 2.5)) return;
    const trees = thicket(world, ...middle(line, m, at + span / 2), span), halts = stopsBetween(path, m, at, at + span + 160), lean = long ? 34 : 17;
    let best;
    // It keeps rolling while the camera is being prepared.
    for (const lead of [15, 60, 110]) {
      const from = at + lead;
      if (from + span > total || bend(line, m, from, from + span) > 0.42 || halts.some((s) => s > from - 10 && s < from + 85)) continue;
      for (const side of sides) for (const off of long ? [26, 40] : [15, 20, 27]) for (const height of long ? [5, 11] : [3.3, 5.5, 9]) for (const slip of sides) {
        let free = 3, open = 0, n = 0, least = 1;
        for (let s = from - 12; s <= from + span; s += 9) {
          const p = pointAt(line, m, s), eye = beside(world, pointAt(line, m, s + slip * lean), side, off, height);
          free = Math.min(free, freedom(world, trees, eye, 3));
          if (free < 1.8) break;
          const seen = sight(world, trees, eye, p.x, world.ground(p.x, p.z) + 2, p.z, 3);
          open += seen;
          n++;
          least = Math.min(least, seen);
          if (least < 0.42) break;
        }
        yield;
        if (free < 1.8 || least < 0.42 || open / n < 0.7) continue;
        // Water, a square or a park beyond it is worth more than a wall.
        const p = pointAt(line, m, from + span / 2), behind = beside(world, p, -side, 45, 3), deep = sight(world, trees, beside(world, p, side, off, height), behind.x, behind.y, behind.z, 1);
        const score = open / n + 0.5 * deep - height * 0.03 - lead * 0.002 + random() * 0.2;
        if (!(score <= best?.score)) best = { score, side, off, height, from, slip };
      }
    }
    if (!best) return;
    const { side, off, height, from, slip } = best;
    const x = follower(0.8), z = follower(0.8), dx = follower(1.1), dz = follower(1.1), level = follower(1.6);
    let at3, dir, start;
    return {
      kind: "track", name: `track ${v.line} ${Math.round(from / 140)}`, subject: v.id, x: v.x, z: v.z, seconds: long ? 11 : 12, min: 5, caption: caption(v),
      first: { ...spot(line, m, from), distance: off },
      ready(feed, now) { const one = run.follow(feed, now); return !!one && run.at >= from - 8 && run.at < from + 45 && one.speed > 2.5 && run.still < 0.3; },
      lost(feed, now) { run.follow(feed, now); return run.gone || run.at > from + 48 || run.still > 6; },
      wait: () => (from - 5 - run.at) / expected(v),
      done: (age) => run.at > from + span - 8 || (run.still > 1.6 && age > 5) || run.gone,
      pose(out, t, dt, feed, aspect, now) {
        const one = run.follow(feed, now) ?? at3;
        const p = pointAt(line, m, run.at), pull = pace(one);
        start ??= run.at;
        dir = { dx: dx(p.dx, dt), dz: dz(p.dz, dt) };
        at3 = { x: x(one.x ?? p.x, dt, p.dx * pull), z: z(one.z ?? p.z, dt, p.dz * pull), speed: one.speed };
        const share = travel(t, 12, 2.5), along = slip * lean * mix(1.2, 0.72, share), wide = lensFor(long ? 30 : 33, aspect);
        const ex = at3.x - dir.dz * off * side + dir.dx * along, ez = at3.z + dir.dx * off * side + dir.dz * along;
        out.eye.x = ex;
        out.eye.z = ez;
        out.eye.y = level(Math.max(world.ground(ex, ez), world.ground(at3.x, at3.z)) + height, dt);
        out.fov = wide;
        // Room in the direction it travels.
        const ahead = long ? 6 : 2.5;
        compose(out.aim, out.eye, { x: at3.x + dir.dx * ahead, y: world.ground(at3.x, at3.z) + 2.6, z: at3.z + dir.dz * ahead }, wide, aspect, -0.12 * side * slip, -0.14);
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
  *build({ world }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, total = m.at(-1), length = fleetBodies[v.mode].length, span = 110;
    if (at + span + 60 > total || at < 40 || !(v.speed > 3)) return;
    const trees = thicket(world, ...middle(line, m, at + 60), 220), halts = stopsBetween(path, m, at - 30, at + span + 70);
    const back = -0.3 * length, off = 2.75, height = 2.5;
    let from;
    // The right side is the kerb. On the left another tram may come.
    for (const lead of [10, 40, 70]) {
      const begin = at + lead;
      if (begin + span + 30 > total || bend(line, m, begin - 20, begin + span) > 0.7 || halts.some((s) => s > begin - 22 && s < begin + 80)) continue;
      let fine = true;
      for (let s = begin; s <= begin + span && fine; s += 2.5) {
        const eye = beside(world, pointAt(line, m, s + back), 1, off, height), near = world.posts(eye.x, eye.z, 4, true);
        fine = freedom(world, trees, eye, 2) >= 0.9;
        for (let i = 0; i < near.length; i += 3) if (near[i + 2] < 0.15 && Math.hypot(near[i], near[i + 1]) < 0.9) fine = false;
        yield;
      }
      if (!fine) continue;
      from = begin;
      break;
    }
    if (from === undefined) return;
    const dx = follower(0.5), dz = follower(0.5), level = follower(1.2), look = {};
    return {
      kind: "flank", name: `flank ${v.line} ${Math.round(from / 140)}`, subject: v.id, x: v.x, z: v.z, seconds: 11, min: 5, caption: caption(v),
      first: { ...spot(line, m, from), distance: 12 },
      ready(feed, now) { const one = run.follow(feed, now); return !!one && run.at >= from - 6 && run.at < from + 35 && one.speed > 3 && run.still < 0.2; },
      lost(feed, now) { run.follow(feed, now); return run.gone || run.at > from + 38 || run.still > 6; },
      wait: () => (from - run.at) / expected(v),
      done: (age) => run.at > from + span - 6 || (run.still > 1.2 && age > 5) || run.gone,
      pose(out, t, dt, feed, aspect, now) {
        const one = run.follow(feed, now), p = pointAt(line, m, run.at), q = pointAt(line, m, run.at + back), far = pointAt(line, m, run.at + 26);
        const wx = dx(q.dx, dt), wz = dz(q.dz, dt), n = Math.hypot(wx, wz) || 1, out1 = off + 0.35 * travel(t, 11, 3);
        // Rigid to the body that is drawn, which may stand beside its route.
        const ox = (one?.x ?? p.x) - p.x, oz = (one?.z ?? p.z) - p.z;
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
  *build({ world, random }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, total = m.at(-1), span = v.mode === "train" ? 210 : 120, half = fleetBodies[v.mode].length / 2;
    if (at + span + 90 > total || at < 80 || !(v.speed > 2.5)) return;
    const trees = thicket(world, ...middle(line, m, at + 60), 300);
    if (stopsBetween(path, m, at, at + 85).length) return;
    let best;
    for (const facing of sides) for (const away of [30, 44]) for (const height of [7.6, 11, 17]) {
      const gap = half + away;
      let free = 4, open = 0, n = 0;
      if (bend(line, m, at - (facing > 0 ? gap : 0), at + span + (facing < 0 ? gap : 0)) > 0.5) continue;
      for (let s = at; s <= at + span + 10; s += 10) {
        const p = pointAt(line, m, s), q = pointAt(line, m, s - facing * gap), eye = { x: q.x, y: world.ground(q.x, q.z) + height, z: q.z };
        free = Math.min(free, freedom(world, trees, eye, 4));
        if (free < 2.8) break;
        open += sight(world, trees, eye, p.x, world.ground(p.x, p.z) + 2.5, p.z, 4);
        n++;
      }
      yield;
      if (free < 2.8 || open / n < 0.7) continue;
      const score = open / n + (facing < 0 ? 0.15 : 0) + random() * 0.4 - height * 0.012;
      if (!(score <= best?.score)) best = { score, gap, height, facing };
    }
    if (!best) return;
    const { gap, height, facing } = best, s = follower(1.1), level = follower(2);
    let at3 = { x: v.x, z: v.z };
    return {
      kind: "glide", name: `glide ${v.line} ${Math.round(at / 150)}`, subject: v.id, x: v.x, z: v.z, seconds: 11, min: 5, caption: caption(v),
      first: { x: v.x, z: v.z, distance: gap },
      ready(feed, now) { const one = run.follow(feed, now); return !!one && run.at < at + 60 && one.speed > 2.5 && run.still < 0.3; },
      lost(feed, now) { run.follow(feed, now); return run.gone || run.at > at + 62 || run.still > 5; },
      wait: () => 0,
      done: (age) => run.at > at + span || (run.still > 1.6 && age > 5) || run.gone,
      pose(out, t, dt, feed, aspect, now) {
        const one = run.follow(feed, now), here = s(run.at, dt, pace(one)), wide = lensFor(34, aspect), share = travel(t, 12, 3);
        const p = pointAt(line, m, here), q = pointAt(line, m, here - facing * (gap - 9 * share));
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

// Straight down on the crossing of the streets, slowly turning.
export const above = {
  kind: "above", height: "high", lens: "normal", pace: "slow", modes: ["tram", "bus", "train"], weight: 0.6,
  *build({ world, random }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, total = m.at(-1);
    if (at + 120 > total || !(v.speed > 3)) return;
    const centre = pointAt(line, m, at + 55), top = topAt(world, centre.x, centre.z, 8), base = world.ground(centre.x, centre.z);
    if (top > base + 60) return;
    const height = 74 + 26 * random(), way = Math.atan2(centre.dx, -centre.dz) + (random() < 0.5 ? 1 : -1) * (0.6 + 0.5 * random()), spin = random() < 0.5 ? 0.16 : -0.16;
    yield;
    const look = { x: centre.x, z: centre.z };
    return {
      kind: "above", name: `above ${v.line} ${Math.round(at / 150)}`, subject: v.id, x: centre.x, z: centre.z, seconds: 11, min: 5, caption: caption(v),
      first: { ...look, distance: height },
      ready(feed, now) { const one = run.follow(feed, now); return !!one && run.at < at + 45 && one.speed > 2; },
      lost(feed, now) { run.follow(feed, now); return run.gone || run.at > at + 48; },
      wait: () => 0,
      done: (age) => run.at > at + 105 || (run.still > 3 && age > 6),
      pose(out, t, dt, feed, aspect, now) {
        run.follow(feed, now);
        const share = travel(t, 12, 3), yaw = way + spin * (share - 0.5) * 2, slide = mix(-9, 9, share);
        out.eye.x = look.x + centre.dx * slide;
        out.eye.z = look.z + centre.dz * slide;
        out.eye.y = base + height + 7 * share;
        out.fov = lensFor(30, aspect);
        const r = 0.055 * height;
        out.aim.x = out.eye.x + r * Math.sin(yaw);
        out.aim.z = out.eye.z - r * Math.cos(yaw);
        out.aim.y = base;
      },
      focus: () => look,
    };
  },
};

// People at a stop, and then what they wait for.
export const hold = {
  kind: "hold", height: "low", lens: "long", pace: "still", modes: ["tram", "bus"], weight: 1.1, steady: true,
  *build({ world, random }, v, path, at) {
    const run = runner(v, path, at), { line, m } = run, half = fleetBodies[v.mode].length / 2;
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
        if (freedom(world, trees, eye) < 0.8 || crowded(world, eye, 1)) continue;
        const open = sight(world, trees, eye, x, world.ground(x, z) + 1.4, z, 2), q = pointAt(line, m, near.at - 30), road = sight(world, trees, eye, q.x, world.ground(q.x, q.z) + 2, q.z, 4);
        yield;
        const score = open + road + random() * 0.4;
        if (open > 0.7 && road > 0.5 && !(score <= best?.score)) best = { score, eye, stop, side, end: near.at, p };
      }
    }
    if (!best) return;
    const { eye, stop, side, end, p } = best, look = { x: stop.shelter.x, y: world.ground(stop.shelter.x, stop.shelter.z) + 1.7, z: stop.shelter.z };
    return {
      kind: "hold", name: `hold ${stop.name}`, subject: v.id, x: eye.x, z: eye.z, eye, seconds: 11, min: 6, caption: { place: stop.name },
      first: { x: look.x, z: look.z, distance: 12 },
      ready(feed, now) { run.follow(feed, now); const left = end - run.at; return left < 75 && left > 28; },
      lost(feed, now) { run.follow(feed, now); return run.gone || end - run.at < 26; },
      wait: () => (end - 75 - run.at) / expected(v),
      done: (age) => age > 8 && run.at > end - half && run.still > 0.8,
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

// A ferry on open water, from low beside its course.
export const ferry = {
  kind: "ferry", height: "low", lens: "normal", pace: "slow", modes: ["ferry"], weight: 2.2,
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
      const score = (wet ? 0.5 : 0) + random() - off * 0.004;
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
        out.eye.y = world.ground(out.eye.x, out.eye.z) + 2.6 + 1.2 * smooth(t / 14);
        out.fov = lensFor(30, aspect);
        compose(out.aim, out.eye, { x: at3.x, y: 5, z: at3.z }, out.fov, aspect, 0.18, -0.22);
      },
      focus: () => at3,
    };
  },
};

export const live = [long, kerb, track, flank, glide, above, hold, ferry];
