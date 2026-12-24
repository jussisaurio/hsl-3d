import { props } from "./domain/street-life.js";
import { attendance } from "./domain/attendance.js";
import { isCoach } from "./domain/fleet-assets.js";
import { footprintBlocked } from "./domain/footprints.js";
import { shelterLayout } from "./domain/shelter.js";
import { insideShelter } from "./domain/street-stop.js";
import { signalPlan } from "./domain/signal-plan.js";
import { laneSeed, stream } from "./simulation/street-random.js";
import { pedestrian } from "./simulation/pedestrian-state.js";
import { observeArrival } from "./simulation/bench.js";
import { benchesNear } from "./simulation/pavement.js";
import { phase } from "./simulation/signal-cycle.js";
import { eased, ramp, stride } from "./simulation/walk-cycle.js";
import { sites } from "./signal-sites.js";

// People who belong to a place rather than to a lane: waiting at a stop,
// sitting on a bench or crossing at the lights. Loaded after the street.
const tau = 2 * Math.PI;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const smooth = (t) => {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
};
const near = (p, x, z, radius) => (p.ax - x) ** 2 + (p.az - z) ** 2 <= radius * radius;
function person(random, coats, rest) {
  return pedestrian({
    size: 0.872 + random() * 0.17,
    skin: Math.sqrt(random()),
    hair: random(),
    coat: coats[Math.floor(random() * coats.length)],
    phase: random(),
    ...rest,
  });
}
const stand = (p, x, z) => {
  p.ax = p.px = x;
  p.az = p.pz = z;
};

// A stop with more lines has more people. Some stops have nobody.
function waiters(row, coats) {
  const seed = laneSeed([row.x * 1000, row.z * 1000].map(Math.round));
  const random = stream(seed);
  const count = Math.floor(random() * random() * 3 + Math.min(1.1, (row.services?.length ?? 0) * 0.16) * random() * 1.5);
  const c = Math.cos(row.angle), s = Math.sin(row.angle);
  const people = [];
  for (let i = 0, side = random() < 0.5 ? -1 : 1; i < count; i++, side = -side) {
    const along = side * (0.95 + 0.62 * i + 0.4 * random()), back = 0.12 + 0.75 * random();
    const x = row.x + along * c - back * s, z = row.z + along * s + back * c;
    if (insideShelter(row, x, z, shelterLayout.transfer)) continue;
    const turn = (random() - 0.5) * 0.9;
    const p = person(random, coats, {
      attendance: attendance(seed + i),
      prop: random() < 0.42 ? props.phone : props.waiting,
      locked: true,
      dir: Math.PI - row.angle + turn,
    });
    stand(p, x, z);
    p.watch = { row, c, s, turn, lines: row.services ?? [], last: -Infinity, pose: { turn: 0, focus: 0, open: 0 } };
    people.push(p);
  }
  return people;
}
// Traffic on the near side comes from the left of someone facing the street.
function lookOut(p, platform, time) {
  const { watch } = p, { pose } = watch;
  observeArrival(watch, p, platform, time);
  const often = p.prop === props.phone ? 0.86 : 0.35;
  const glance = smooth((Math.sin(time * (0.31 + 0.1 * p.hair) + p.phase * tau) - often) / 0.12);
  const idle = -1.02 * glance * (1 - pose.focus);
  p.gaze = idle + pose.turn * pose.focus + watch.turn * Math.max(glance * (1 - pose.focus), pose.focus);
}

// Someone already walking towards a stop breaks into a run when a tram or a
// bus is there or pulling in. One at a time, and not for every departure.
const reach = 46;
function hurry(actors, platform, time, last) {
  for (const v of platform.vehicles ?? []) {
    if (!isCoach(v.mode) || !(v.speed >= 0 && v.speed < 9)) continue;
    const angle = (v.angle * Math.PI) / 180;
    for (const row of platform.stops ?? []) {
      const dx = row.x - v.x, dz = row.z - v.z, d = Math.hypot(dx, dz);
      if (d > reach || row.mode !== v.mode || !row.services?.includes(String(v.line))) continue;
      const stopped = v.speed < 0.6 && d < 16;
      if (!stopped && dx * Math.sin(angle) - dz * Math.cos(angle) < 0.8 * d) continue;
      const before = last.get(row.code);
      if (before && time - before < 70 && time >= before) continue;
      let best, least = 32;
      for (const p of actors) {
        if (!p.length || p.party || p.prop || p.locked || p.market || p.chase || p.rest || !p.dt || p.raise > 0.3 || p.size < 0.8) continue;
        const u = row.x - p.px, w = row.z - p.pz, far = Math.hypot(u, w), pace = Math.hypot(p.vx, p.vz);
        if (far < 9 || far > least || pace < 0.6) continue;
        const ahead = (u * p.vx + w * p.vz) / pace;
        const side = Math.abs(u * p.vz - w * p.vx) / pace;
        // The lane has to lead there.
        const along = (p.ax - p.x) * p.dx + (p.az - p.z) * p.dz;
        const room = p.vx * p.dx + p.vz * p.dz > 0 ? p.length - along : along;
        if (ahead < 8 || side > 4 || room < ahead + 1) continue;
        least = far;
        best = p;
      }
      if (!best) continue;
      last.set(row.code, time);
      best.chase = { x: row.x, z: row.z, until: time + 14 };
    }
  }
}
export function releaseRunner(p, time) {
  const { x, z, until } = p.chase;
  if (time > until || time < until - 20 || (x - p.px) * p.vx + (z - p.pz) * p.vz < 1.8 * Math.hypot(p.vx, p.vz)) p.chase = undefined;
}

// Two facing lamps for pedestrians that agree on the phase mark a crossing. Its people come along
// the pavement, wait for green, cross and walk on, then return one or more
// cycles later. Everything follows from the clock that drives the lamps.
const lamps = sites.filter((s) => s[5] != null)
  .map(([, x, z, offset, , yaw]) => ({ x, z, offset, u: Math.sin((yaw * Math.PI) / 180), v: Math.cos((yaw * Math.PI) / 180) }));
export const crossings = lamps.flatMap((a, i) => lamps.slice(i + 1).flatMap((b) => {
  const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
  return d > 5 && d < 24 && a.offset === b.offset &&
    a.u * b.u + a.v * b.v < -0.8 && (dx * b.u + dz * b.v) / d < -0.85 ? [{ a, b, d, dx: dx / d, dz: dz / d }] : [];
}));
// Walking is allowed in this part of the cycle, in seconds.
export const walkWindow = (offset) => [
  (offset < 0 ? signalPlan.sideGreen : signalPlan.mainGreen) + signalPlan.pedestrianDelay,
  signalPlan.period - signalPlan.pedestrianClearance,
];
export const mayWalk = (time, offset) => {
  const t = phase(time, offset), [from, to] = walkWindow(offset);
  return t >= from && t < to;
};
// Where someone leaves the kerb for the pavement: onto the nearest lane that
// lies beyond it, and along that lane for as far as it is free.
function pavement([x, z], outX, outZ, lanes, blocked, random) {
  let best, least = 7;
  for (const lane of lanes(x, z, 12)) {
    if (lane.raise > 0.3 || lane.length < 9) continue;
    const t = Math.max(0, Math.min(lane.length, (x - lane.x) * lane.dx + (z - lane.z) * lane.dz));
    const u = lane.x + t * lane.dx - x, v = lane.z + t * lane.dz - z, d = Math.hypot(u, v);
    if (d >= least || u * outX + v * outZ < 0) continue;
    least = d;
    best = { lane, t };
  }
  if (!best) return null;
  const { lane, t } = best;
  const at = (k) => [lane.x + k * lane.dx, lane.z + k * lane.dz];
  for (const way of random() < 0.5 ? [-1, 1] : [1, -1])
    for (const length of [16, 11, 7]) {
      const end = t + way * length;
      let free = end >= 0 && end <= lane.length;
      for (let k = 0; k <= length && free; k++) free = !blocked(...at(t + way * k));
      if (free) return [at(t), at(end)];
    }
  return null;
}
function crossers(crossing, coats, lanes, blocked) {
  const { a, b, d, dx, dz } = crossing;
  const seed = laneSeed([a.x, a.z, b.x, b.z].map((n) => Math.round(n * 1000)));
  const random = stream(seed);
  const people = [];
  const [open, shut] = walkWindow(a.offset), { period } = signalPlan;
  for (let i = 0; i < 3; i++) {
    const speed = 1.25 + 0.3 * random(), side = (i - 1) * 0.85 + 0.2 * random() + 1.5 * (random() < 0.5 ? -1 : 1);
    const late = 0.5 + 0.9 * random();
    const at = (t) => [a.x + dx * t + dz * side, a.z + dz * t - dx * side];
    const kerb = 0.7, near = at(-kerb), far = at(d + kerb);
    const from = pavement(near, -dx, -dz, lanes, blocked, random), to = pavement(far, dx, dz, lanes, blocked, random);
    if (!from || !to) continue;
    const took = (p, q) => {
      const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
      return length < 0.4 ? 0 : (length + ramp) / speed;
    };
    if (took(near, far) > shut - open - late) continue;
    // Leave the first kerb at zero. The way back starts on a later green.
    const steps = [];
    let t = 0;
    const walk = (...route) => {
      for (let k = 1; k < route.length; k++) {
        const time = took(route[k - 1], route[k]);
        if (!time) continue;
        steps.push([t, route[k - 1], route[k], time]);
        t += time;
      }
    };
    walk(near, far, ...to);
    t += 2;
    walk(to[1], to[0], far);
    t = Math.ceil((t + 1) / period) * period;
    walk(far, near, ...from);
    t += 2;
    walk(from[1], from[0], near);
    const lap = Math.ceil((t + 1) / period) * period;
    const p = person(random, coats, { attendance: attendance(seed + i), prop: random() < 0.25 ? props.phone : props.none, speed });
    p.crossing = { offset: a.offset, green: open + late, shift: Math.floor((random() * lap) / period) * period, lap, steps };
    people.push(p);
  }
  return people;
}
const cycleStart = (offset) => Math.abs(offset) + (offset < 0 ? signalPlan.sideStart : 0);
export function followCrossing(p, time) {
  const { offset, green, shift, lap, steps } = p.crossing;
  const t = (((time - cycleStart(offset) - green + shift) % lap) + lap) % lap;
  let i = steps.length - 1;
  while (steps[i][0] > t) i--;
  const [from, a, b, duration] = steps[i];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const u = (t - from) * p.speed, whole = length + ramp, rest = whole - u;
  const d = u < whole / 2 ? eased(u) : length - eased(Math.max(0, rest));
  const gait = t - from < duration ? Math.min(1, Math.min(u, rest) / ramp) : 0;
  const dt = time - p.time;
  p.dt = dt > 0 && dt < 0.2 ? dt : 0;
  p.time = time;
  p.dx = (b[0] - a[0]) / length;
  p.dz = (b[1] - a[1]) / length;
  p.vx = p.dx * p.speed * gait;
  p.vz = p.dz * p.speed * gait;
  p.ax = a[0] + p.dx * d;
  p.az = a[1] + p.dz * d;
  // Face the road while waiting, and turn before setting off.
  const next = steps[(i + 1) % steps.length];
  const waiting = gait === 0 || rest < 0.35;
  const heading = waiting ? Math.atan2(next[2][0] - next[1][0], next[2][1] - next[1][1]) : Math.atan2(p.dx, p.dz);
  const turn = p.dt ? wrap(heading - p.dir) : 0;
  const step = turn * (1 - Math.exp(-p.dt * 4.5));
  p.dir = p.dt ? p.dir + Math.max(-2.6 * p.dt, Math.min(2.6 * p.dt, step)) : heading;
  p.shuffle = Math.min(1, Math.abs(turn) * 1.4) * (gait < 0.4 ? 1 : 0);
  p.walk = Math.max(Math.sqrt(gait * Math.min(1, p.speed / 1.3)), 0.26 * p.shuffle);
  p.avoidX = p.avoidZ = 0;
  if (!p.dt) {
    p.px = p.ax;
    p.pz = p.az;
    p.phase = ((time * p.speed) / (stride * p.size)) % 1;
  }
}

// One or two on a bench, now and then. Hardly anyone sits out in the cold.
function sitters(bench, coats) {
  const seed = laneSeed([Math.round(bench.x * 1000), Math.round(bench.z * 1000)]);
  const random = stream(seed);
  if (random() > bench.share) return [];
  const pair = random() < 0.3;
  const c = Math.cos(bench.yaw), s = Math.sin(bench.yaw);
  return (pair ? [-0.36, 0.36] : [(random() - 0.5) * 0.9]).map((u, i) => {
    const p = person(random, coats, {
      attendance: attendance(seed), seated: true, seat: 0.462, locked: true, prop: props.bench,
      ground: 0, y: bench.y, dir: -bench.yaw,
    });
    stand(p, bench.x + u * c + 0.03 * s, bench.z + u * s - 0.03 * c);
    p.gaze = pair ? (i ? 0.5 : -0.5) : 0;
    return p;
  });
}

export function createCompany({ warmth = () => 1 } = {}) {
  const stops = new Map(), benches = new Map(), last = new Map(), crossing = new Map(), pedestrians = [];
  let lanesAt = -Infinity, asked = 0, rows, listed = [], next = 0, seats = [], seatX = Infinity, seatZ = Infinity, seatsUntil = -Infinity;
  // Furniture and roofs arrive after the street. Ask again now and then.
  function clear(p, platform, time) {
    if (!(time < p.checked && time > p.checked - 4)) {
      p.checked = time + 1.5 + p.phase;
      p.blocked = footprintBlocked(p.ax, p.az, 0.24) || Number.isFinite(platform.roof?.(p.ax, p.az));
      // A platform between the tracks stands above the terrain.
      const floor = platform.height(p.ax, p.az), lift = (platform.shelterHeight?.(p.ax, p.az) ?? floor) - floor;
      p.ground = lift > 0.001 ? 0 : 1;
      p.y = floor + lift + shelterLayout.slab.top;
    }
    return !p.blocked;
  }
  function collect(actors, coats, x, z, radius, time, level, platform, lanes = () => []) {
    if (rows !== platform.stops) {
      rows = platform.stops;
      const current = new Set();
      listed = [];
      for (const row of rows ?? []) {
        current.add(row.code);
        if (!stops.has(row.code)) stops.set(row.code, waiters(row, coats));
        for (const p of stops.get(row.code)) {
          p.watch.row = row;
          listed.push(p);
        }
      }
      for (const code of stops.keys()) if (!current.has(code)) stops.delete(code);
    }
    for (const p of listed) {
      if (p.attendance >= level || !near(p, x, z, radius) || !clear(p, platform, time)) continue;
      lookOut(p, platform, time);
      p.phase = p.hair;
      actors.push(p);
    }
    // The lights of Kaivokatu are the only ones with surveyed lamps.
    // They wait until the pavement on both sides is there to walk on.
    if (crossing.size < crossings.length && !(time < lanesAt && time > lanesAt - 4)) {
      // One crossing at a time: a search for free pavement takes a while.
      while (asked < crossings.length) {
        const c = crossings[asked++];
        if (crossing.has(c) || (c.a.x - x) ** 2 + (c.a.z - z) ** 2 > radius * radius) continue;
        const people = crossers(c, coats, lanes, (u, v) => Number.isFinite(platform.roof?.(u, v)) || footprintBlocked(u, v, 0.3));
        if (people.length) {
          crossing.set(c, people);
          pedestrians.push(...people);
        }
        break;
      }
      if (asked === crossings.length) {
        asked = 0;
        lanesAt = time + 3;
      }
    }
    for (const p of pedestrians) {
      if (p.attendance >= level) continue;
      followCrossing(p, time);
      if (near(p, x, z, radius)) actors.push(p);
      else p.time = undefined;
    }
    // Look again after a walk, or for furniture that has arrived since.
    if ((x - seatX) ** 2 + (z - seatZ) ** 2 > 20 ** 2 || !(time < seatsUntil && time > seatsUntil - 6)) {
      seatsUntil = time + 5;
      seatX = x;
      seatZ = z;
      const found = [];
      const all = benchesNear(x, z, radius, (bench) => {
        if (!benches.has(bench)) benches.set(bench, sitters(bench, coats));
        found.push(...benches.get(bench));
      });
      if (all) seats = found;
      else seatX = Infinity;
    }
    const outside = level * warmth();
    for (const p of seats) if (p.attendance < outside && near(p, x, z, radius)) actors.push(p);
    for (const p of actors) if (p.chase) releaseRunner(p, time);
    if (time >= next || time < next - 1) {
      next = time + 0.4;
      hurry(actors, platform, time, last);
    }
  }
  return { collect };
}
