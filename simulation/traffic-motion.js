import { roadClearance } from "../domain/street.js";
import { coachDesigns } from "../domain/coach-designs.js";
import { signalLimit, laneCentre } from "./signal-cycle.js";
// Sparse simulated road users. Transit always has priority, including when
// the radio feed jumps or a tram is stopped across a road junction.
export function makeCars(routes, retainPaths = true) {
  let seed = 38127;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cars = [];
  for (const [grade, xy] of routes) {
    const n = xy.length / 2,
      dist = new Float32Array(n);
    for (let i = 1; i < n; i++)
      dist[i] =
        dist[i - 1] +
        Math.hypot(xy[i * 2] - xy[i * 2 - 2], xy[i * 2 + 1] - xy[i * 2 - 1]) *
          0.1;
    const length = dist[n - 1];
    function point(t) {
      t = Math.max(0, Math.min(length, t));
      let a = 0,
        b = n - 1;
      while (b - a > 1) {
        const j = (a + b) >> 1;
        if (dist[j] > t) b = j;
        else a = j;
      }
      const f = (t - dist[a]) / (dist[b] - dist[a] || 1);
      const x = (xy[a * 2] * (1 - f) + xy[b * 2] * f) * 0.1;
      const z = (xy[a * 2 + 1] * (1 - f) + xy[b * 2 + 1] * f) * 0.1;
      return [x, laneCentre(x, z, xy[b * 2] - xy[a * 2])];
    }
    // Sample a wheelbase across each change of direction, slowing on bends.
    const path = [];
    for (let t = 0; t <= length + 2; t += 2) {
      const [a, b] = point(t - 2.2),
        [c, d] = point(t + 2.2);
      const len = Math.hypot(c - a, d - b);
      const [x, z] = point(t);
      path.push({
        x: (2 * x + a + c) / 4,
        z: (2 * z + b + d) / 4,
        dx: (c - a) / len,
        dz: (d - b) / len,
      });
    }
    const pace = 5.7 + grade * 1.04 + rand() * 0.45;
    for (let i = 0; i < path.length; i++) {
      const a = path[Math.max(0, i - 2)],
        b = path[Math.min(path.length - 1, i + 5)];
      path[i].speed =
        pace * Math.max(0.47, 1 - 1.6 * (1 - a.dx * b.dx - a.dz * b.dz));
    }
    const samples = new Float64Array(path.length * 5);
    for (let i = 0; i < path.length; i++) {
      const p = path[i];
      samples[i * 5] = p.x;
      samples[i * 5 + 1] = p.z;
      samples[i * 5 + 2] = p.speed;
      samples[i * 5 + 3] = p.dx;
      samples[i * 5 + 4] = p.dz;
    }
    const count = Math.max(1, Math.floor(length / (grade >= 3 ? 128 : 172)));
    const gap = length / count,
      phase = rand();
    for (let i = 0; i < count; i++) {
      cars.push({
        path: retainPaths ? path : null,
        samples,
        grade,
        length,
        t: (gap * (i + phase + rand() * 0.35)) % length,
        speed: pace,
        paint: rand(),
        shape: rand(),
        alpha: 0,
        waiting: 0,
        half: 2.45,
        // Establish one layout for active and distant cars. Start pose
        // fields as doubles before the first sub-metre interpolation.
        x: -0, z: -0, desired: -0, dx: -0, dz: -0,
        next: null, shown: false, braking: false,
      });
    }
  }
  return cars;
}

// Keep adjacent samples in one cache line where possible. Speed is needed
// for distant cars too, but headings are only read in the active radius.
function compactPose(c, x, z, r2) {
  const i = (c.t * 0.5) | 0,
    k = i * 5,
    f = c.t * 0.5 - i,
    p = c.samples;
  c.x = p[k] + (p[k + 5] - p[k]) * f;
  c.z = p[k + 1] + (p[k + 6] - p[k + 1]) * f;
  c.desired = p[k + 2] + (p[k + 7] - p[k + 2]) * f;
  if ((x - c.x) ** 2 + (z - c.z) ** 2 > r2) return false;
  const dx = p[k + 3] + (p[k + 8] - p[k + 3]) * f,
    dz = p[k + 4] + (p[k + 9] - p[k + 4]) * f;
  const d = Math.hypot(dx, dz) || 1;
  c.dx = dx / d;
  c.dz = dz / d;
  return true;
}
function pose(c, x, z, r2) {
  if (c.samples) return compactPose(c, x, z, r2);
  const i = Math.floor(c.t / 2),
    a = c.path[i],
    b = c.path[i + 1],
    f = c.t / 2 - i;
  c.x = a.x + (b.x - a.x) * f;
  c.z = a.z + (b.z - a.z) * f;
  c.desired = a.speed + (b.speed - a.speed) * f;
  if ((x - c.x) ** 2 + (z - c.z) ** 2 > r2) return false;
  const dx = a.dx + (b.dx - a.dx) * f,
    dz = a.dz + (b.dz - a.dz) * f;
  const d = Math.hypot(dx, dz) || 1;
  c.dx = dx / d;
  c.dz = dz / d;
  return true;
}

// Separating axes for two oriented vehicles, expanded by a safety margin.
export function clearance(a, b, x, z) {
  const cos = Math.abs(a.dx * b.dx + a.dz * b.dz),
    sin = Math.abs(a.dx * b.dz - a.dz * b.dx);
  const side = b.hsl ? 1.57 : 1.04;
  return Math.max(
    Math.abs(x * a.dx + z * a.dz) - a.half - cos * b.half - sin * side,
    Math.abs(x * a.dz - z * a.dx) - 1.04 - sin * b.half - cos * side,
    Math.abs(x * b.dx + z * b.dz) - b.half - cos * a.half - sin * 1.04,
    Math.abs(x * b.dz - z * b.dx) - side - sin * a.half - cos * 1.04,
  );
}
function yieldTo(a, b) {
  const x = b.x - a.x,
    z = b.z - a.z;
  if (Math.abs(x) > 46 || Math.abs(z) > 46) return;
  const front = x * a.dx + z * a.dz;
  if (front < 0 || front > 24 + b.half) return;
  const vx = b.dx * b.speed - a.dx * Math.max(3, a.speed),
    vz = b.dz * b.speed - a.dz * Math.max(3, a.speed);
  const time = Math.max(
    0,
    Math.min(1.95, -(x * vx + z * vz) / (vx * vx + vz * vz + 0.01)),
  );
  const along = a.dx * b.dx + a.dz * b.dz;
  if (
    !b.hsl &&
    along < 0.8 &&
    (a.grade > b.grade || (a.grade === b.grade && a.paint > b.paint))
  )
    return;
  const gap = clearance(a, b, x, z);
  if (gap < 1.6 || clearance(a, b, x + time * vx, z + time * vz) < 0.85) {
    const limit =
      along > 0.85
        ? Math.max(0, (gap - 2) * 0.75 + 0.6 * b.speed)
        : Math.max(0, (gap - 2) * 0.41);
    a.desired = Math.min(a.desired, limit);
  }
}

// Both the 46 m lookahead and the 24 m overlap test fit inside
// one cell in each direction. Wrap indices only, never coordinates.
// Farther vehicles hashing to the same bucket fail the distance tests.
const cells = new Array(4096);
const occupied = new Uint16Array(cells.length),
  transit = [],
  nearbyCars = [];
let occupiedCount = 0;
const key = (x, z) => (x & 63) | ((z & 63) << 6);
function insert(c) {
  const k = key(Math.floor(c.x / 48), Math.floor(c.z / 48));
  if (!cells[k]) occupied[occupiedCount++] = k;
  c.next = cells[k];
  cells[k] = c;
}
function scan(c, overlaps) {
  const x = Math.floor(c.x / 48),
    z = Math.floor(c.z / 48);
  let gap = 20;
  for (let j = z - 1; j <= z + 1; j++)
    for (let i = x - 1; i <= x + 1; i++) {
      for (let b = cells[key(i, j)]; b; b = b.next) {
        if (overlaps) {
          if (!b.hsl && !b.shown) continue;
          const u = b.x - c.x,
            v = b.z - c.z;
          if (Math.abs(u) < 24 && Math.abs(v) < 24)
            gap = Math.min(gap, clearance(c, b, u, v));
        } else if (c !== b && (b.hsl || b.alpha > 0.25)) yieldTo(c, b);
      }
    }
  return gap;
}
// Use the same 48 m grid as the traffic pass. Index the actual steered
// positions, without taking ownership of the crowd solver's linked lists.
const walkers = new Int32Array(4096);
let links = new Int32Array(512);
function indexPeople(people) {
  let player = null;
  walkers.fill(-1);
  if (links.length < people.length) links = new Int32Array(people.length);
  for (let i = 0; i < people.length; i++) {
    const p = people[i];
    if (p.player) player = p;
    if (p.riding || p.ground === 0 || p.raise > 0.6) continue;
    const k = key(Math.floor(p.px / 48), Math.floor(p.pz / 48));
    links[i] = walkers[k];
    walkers[k] = i;
  }
  return player;
}
function yieldToPeople(c, people) {
  const x = Math.floor(c.x / 48),
    z = Math.floor(c.z / 48);
  let nearest = Infinity;
  for (let j = z - 1; j <= z + 1; j++)
    for (let i = x - 1; i <= x + 1; i++)
      for (let n = walkers[key(i, j)]; n >= 0; n = links[n]) {
        const p = people[n],
          u = p.px - c.x,
          v = p.pz - c.z;
        const forward = u * c.dx + v * c.dz;
        if (forward < -c.half - 1 || forward > 32) continue;
        const side = v * c.dx - u * c.dz;
        if (Math.abs(side) > 7) continue;
        nearest = Math.min(
          nearest,
          Math.max(Math.abs(forward) - c.half - 0.32, Math.abs(side) - 1.29),
        );
        if (forward < 0) continue;
        const vx = p.vx || 0,
          vz = p.vz || 0;
        const lateral = vz * c.dx - vx * c.dz;
        const approach = Math.max(2, c.speed - vx * c.dx - vz * c.dz);
        const t = Math.min(2.5, (forward + c.half) / approach);
        // Keep clear of the lane until the pedestrian has passed the bumper.
        if (
          Math.abs(side) > 1.48 &&
          Math.sign(side) * (side + t * lateral) > 1.48
        )
          continue;
        const gap = Math.max(0, forward - c.half - 1.35);
        c.desired = Math.min(c.desired, Math.sqrt(7 * gap), gap * 1.8);
      }
  return nearest;
}
// The prediction worker and street solver share the same half-metre
// buffer around the nominal coach body.
export function transitObstacle(out, v, designs = coachDesigns) {
  const angle = (v.angle * Math.PI) / 180;
  out.x = v.x;
  out.z = v.z;
  out.dx = Math.sin(angle);
  out.dz = -Math.cos(angle);
  out.angle = v.angle;
  out.speed = v.speed || 0;
  out.mode = v.mode;
  out.half = designs[v.mode].length / 2 + 0.5;
}

export function advanceTraffic(
  cars,
  x,
  z,
  radius,
  seconds,
  vehicles,
  now,
  people,
  shown = [],
) {
  const dt = Math.max(0, Math.min(0.1, seconds)),
    near = nearbyCars;
  let used = 0, count = 0, visible = 0;
  while (occupiedCount) cells[occupied[--occupiedCount]] = null;
  const player = people?.length ? indexPeople(people) : null;
  for (const v of vehicles) {
    if (v.mode !== "bus" && v.mode !== "tram") continue;
    if ((x - v.x) ** 2 + (z - v.z) ** 2 > (radius + 55) ** 2) continue;
    const obstacle = (transit[used++] ??= { hsl: true });
    transitObstacle(obstacle, v);
    insert(obstacle);
  }
  // Walk can step into a lane later than a normal braking distance.
  // Limit travel before advancing the path so an oncoming car stays solid.
  for (const c of cars) {
    if (player && dt > 0 && c.alpha >= roadClearance.solidAlpha) {
      const dx = player.px - c.x, dz = player.pz - c.z;
      const along = dx*c.dx + dz*c.dz;
      if (along > 0 && along < 10 && Math.abs(dx*c.dz - dz*c.dx) < roadClearance.side) {
        const step = Math.max(0, along - c.half - roadClearance.bumper);
        if (c.speed * dt > step) c.speed = step / dt;
      }
    }
    c.t += c.speed * dt;
    if (c.t >= c.length) c.t %= c.length;
    if (!pose(c, x, z, (radius + 30) ** 2)) {
      c.alpha = 0;
      c.speed = c.desired;
      c.waiting = 0;
      continue;
    }
    c.shown = false;
    insert(c);
    near[count++] = c;
  }
  near.length = count;
  for (const a of near) scan(a, false);
  for (const c of near) {
    const clearance = people?.length ? yieldToPeople(c, people) : Infinity;
    const held =
      signalLimit(c, now) ||
      (c.desired < 1.1 && people?.length && clearance < 3);
    const braking = c.speed - c.desired > 1;
    c.speed += Math.max(-5 * dt, Math.min(2.1 * dt, c.desired - c.speed));
    c.waiting = !held && c.speed < 1.1 ? c.waiting + dt : 0;
    if (c.waiting > 5) c.speed = 5;
    c.braking = braking || c.speed < 1.2;
    // Hide only the simulated car if live GPS places transit inside its envelope.
    const gap = Math.min(scan(c, true), clearance * 3);
    const target = Math.min(
      1,
      c.t / 15,
      (c.length - c.t) / 15,
      (radius - Math.hypot(x - c.x, z - c.z)) / 64,
      gap / 1.35,
      c.waiting > 4 ? 0 : 1,
    );
    c.alpha = Math.max(0, Math.min(c.alpha + dt * 2, target));
    if (c.alpha > 0.01) {
      c.shown = true;
      shown[visible++] = c;
    }
  }
  for (const c of near) c.next = null;
  shown.length = visible;
  return shown;
}
