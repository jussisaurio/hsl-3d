import { coachDesigns, roadModes } from "../domain/coach-designs.js";
import { neighbours } from "./neighbours.js";
import { laneSeed, stream } from "./street-random.js";

// Simulated cyclists on the mapped cycle tracks and on quiet streets. They
// keep off the car lanes, so the two only meet where a track crosses a road.
const spacing = 105; // metres of path per rider on a dry day
const snowShare = 0.3, scooterShare = 0.13;
const gravity = 9.81;
export const cycling = Object.freeze({
  crank: 0.17, // metres
  development: 5.2, // metres travelled per turn of the pedals
  wheel: 0.355, // tyre radius in metres
  braking: 2.8,
  pickUp: 1.1,
});

export function cyclePath(steps) {
  const n = steps.length / 2, points = new Float32Array(n * 3);
  let x = 0, z = 0, length = 0;
  let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
  for (let i = 0; i < n; i++) {
    const u = steps[i * 2] / 10, v = steps[i * 2 + 1] / 10;
    x += u;
    z += v;
    if (i) length += Math.hypot(u, v);
    points.set([x, z, length], i * 3);
    minX = Math.min(minX, x), maxX = Math.max(maxX, x);
    minZ = Math.min(minZ, z), maxZ = Math.max(maxZ, z);
  }
  return { points, length, minX, minZ, maxX, maxZ, riders: [], near: false };
}
function at({ points, length }, t, out) {
  t = Math.max(0, Math.min(length, t));
  let a = 0, b = points.length / 3 - 1;
  while (b - a > 1) {
    const j = (a + b) >> 1;
    if (points[j * 3 + 2] > t) b = j;
    else a = j;
  }
  a *= 3;
  b *= 3;
  const f = (t - points[a + 2]) / (points[b + 2] - points[a + 2] || 1);
  out.x = points[a] + (points[b] - points[a]) * f;
  out.z = points[a + 1] + (points[b + 1] - points[a + 1]) * f;
  return out;
}
const before = {}, middle = {}, after = {};
// Round the corners of the surveyed line over a bicycle's length and a half.
export function onPath(path, t, out) {
  at(path, t - 1.6, before);
  at(path, t, middle);
  at(path, t + 1.6, after);
  const x = after.x - before.x, z = after.z - before.z, n = 1 / (Math.sqrt(x * x + z * z) || 1);
  out.dx = x * n;
  out.dz = z * n;
  out.x = (before.x + 2 * middle.x + after.x) / 4;
  out.z = (before.z + 2 * middle.z + after.z) / 4;
  return out;
}

export function makeCyclists(paths) {
  return paths.map((steps) => {
    const path = cyclePath(steps), random = stream(laneSeed(steps));
    random();
    const count = Math.max(1, Math.round(path.length / spacing));
    for (let i = 0; i < count; i++)
      path.riders.push({
        path, start: ((i + random() * 0.8) / count) * path.length,
        pace: 4.1 + 2.3 * random(), hardy: random() < snowShare, scooter: random() < scooterShare, look: random(),
        // As for cars, establish floating point fields before the first
        // visible step instead of changing each rider's layout on entry.
        t: -0, speed: -0, desired: -0, phase: random(), spin: -0, effort: 1, shift: -0, lean: -0, steer: -0, alpha: -0, stuck: -0, live: false,
        x: -0, z: -0, dx: -0, dz: 1, px: -0, pz: -0, vx: -0, vz: -0, raise: 0, matrix: null, body: null,
      });
    return path;
  });
}

// How far ahead riders look for whatever drives, from its middle and beside its length.
const sight = 24;
// Would a body stand where the rider arrives after `ahead` metres?
function meets(r, ahead, b, half, width, speed) {
  const way = (speed * ahead) / Math.max(2.2, r.speed);
  const x = r.px + r.dx * ahead - b.x - b.dx * way, z = r.pz + r.dz * ahead - b.z - b.dz * way;
  return Math.abs(x * b.dx + z * b.dz) < half && Math.abs(x * b.dz - z * b.dx) < width;
}
function brakeFor(r, b, half, width) {
  const x = b.x - r.px, z = b.z - r.pz, far = half + sight;
  if (Math.abs(x) > far || Math.abs(z) > far) return;
  for (let ahead = 1; ahead < 9; ahead += 1.3)
    // A slow one in a queue can stop at once, so its present place counts too.
    if (meets(r, ahead, b, half, width, b.speed) || (b.speed < 4 && meets(r, ahead, b, half, width, 0))) {
      r.desired = Math.min(r.desired, Math.sqrt(2 * 2.2 * Math.max(0, ahead - 1.6)));
      return;
    }
}

const ahead = {};
// A rider keeps clear of a walker up to this far away, along both axes.
const manners = 9;
export function createCyclists(paths, around = neighbours) {
  const near = [], shown = [];
  // Everything that rolls and may come near a rider in this picture. A rider never
  // looks at the whole city, and nothing is worked out for each of them again.
  const rolling = [], roads = around(), walks = around();
  let rolls = 0;
  function roll(o, dx, dz, speed, half, width) {
    // Both stopped cars and moving ones use the same floating-point slots.
    const r = (rolling[rolls++] ??= { x: -0, z: -0, dx: -0, dz: -0, speed: -0, half: -0, width: -0 });
    r.x = o.x; r.z = o.z; r.dx = dx; r.dz = dz; r.speed = speed; r.half = half; r.width = width;
    return half;
  }
  function look(x, z, radius, cars, vehicles, people) {
    // Longer than any of them, so that all it could brake for lies in the next cell.
    const far = radius + 80;
    let longest = 0;
    rolls = 0;
    if (cars) for (const c of cars)
      if (c.alpha > 0.3 && Math.abs(c.x - x) < far && Math.abs(c.z - z) < far) longest = Math.max(longest, roll(c, c.dx, c.dz, c.speed, c.half + 0.6, 1.6));
    if (vehicles) for (const o of vehicles) {
      if (!(Math.abs(o.x - x) < far && Math.abs(o.z - z) < far) || !roadModes.includes(o.mode)) continue;
      const angle = (o.angle * Math.PI) / 180;
      longest = Math.max(longest, roll(o, Math.sin(angle), -Math.cos(angle), o.speed || 0, coachDesigns[o.mode].length / 2 + 0.9, 2.1));
    }
    roads.lay(x, z, radius + 1, sight + longest);
    for (let i = 0; i < rolls; i++) roads.add(i, rolling[i].x, rolling[i].z);
    walks.lay(x, z, radius, manners);
    if (people) for (let i = 0; i < people.length; i++) if (!(people[i].raise > 0.6)) walks.add(i, people[i].px, people[i].pz);
  }
  let atX = Infinity, atZ = 0, reach = 0, started = false;
  function inside(path, x, z, r) {
    return path.minX < x + r && path.maxX > x - r && path.minZ < z + r && path.maxZ > z - r;
  }
  function gather(x, z, radius) {
    atX = x;
    atZ = z;
    reach = radius;
    const r = radius + 40;
    // Only the previous neighbourhood can have live riders. Keep those
    // who remain nearby, even across a camera cut.
    if (started) for (const path of near)
      if (!inside(path, x, z, r)) for (const rider of path.riders) rider.live = false;
    near.length = 0;
    for (const path of paths) if (inside(path, x, z, r)) near.push(path);
  }
  // Split first entry across two approach frames. No rider moves until
  // the first real step. Its centre must match exactly, even though later
  // steps can reuse the path list for thirty metres.
  let reserved = false;
  return function step({ x, z, radius, dt, now, cars, vehicles, people, snow, preparing }) {
    if (preparing) {
      if (started || reserved) return;
      if (!reach) return gather(x, z, radius);
      // Size the scratch grids. The real step always refills both from
      // its own traffic, even when the camera hasn't moved.
      if (near.length) look(x, z, radius, cars, vehicles, people);
      reserved = true;
      return;
    }
    let count = 0;
    const moved = started ? (x - atX) ** 2 + (z - atZ) ** 2 >= 30 ** 2 : x !== atX || z !== atZ;
    if (moved || radius !== reach) gather(x, z, radius);
    started = true;
    dt = Math.max(0, Math.min(0.1, dt));
    if (near.length) look(x, z, radius, cars, vehicles, people);
    for (const path of near)
      for (const r of path.riders) {
        // Few people cycle in snow, and nobody rents a scooter.
        if (snow && (!r.hardy || r.scooter)) {
          r.live = false;
          continue;
        }
        if (!r.live) {
          // The clock alone decides who is where when a street comes up.
          r.live = true;
          r.speed = r.pace;
          r.t = (r.start + r.pace * now) % path.length;
          r.shift = 0;
        }
        r.t += r.speed * dt;
        if (r.t >= path.length) r.t %= path.length;
        onPath(path, r.t, r);
        const u = r.x - x, v = r.z - z;
        r.px = r.x - r.dz * r.shift;
        r.pz = r.z + r.dx * r.shift;
        r.vx = r.dx * r.speed;
        r.vz = r.dz * r.speed;
        if (u * u + v * v > radius * radius) continue;
        onPath(path, r.t + 5, ahead);
        const bend = r.dz * ahead.dx - r.dx * ahead.dz, turn = bend / 5;
        r.desired = r.pace * (snow ? 0.72 : 1) * Math.max(0.4, 1 - 1.1 * Math.abs(bend));
        for (const o of path.riders) {
          const gap = o.t - r.t;
          if (o !== r && o.live && gap > 0 && gap < 7) r.desired = Math.min(r.desired, Math.max(0, o.speed + (gap - 3) * 0.6));
        }
        for (const i of roads.near(r.px, r.pz)) brakeFor(r, rolling[i], rolling[i].half, rolling[i].width);
        // Whoever sets out waits, still unseen, until nothing stands in the way,
        // and starts from rest where the pace of the last round is too fast.
        if (r.t < 1.5 && (r.desired < 1 || r.speed > r.desired + 1)) {
          r.t = r.speed = r.alpha = r.stuck = 0;
          continue;
        }
        let aside = 0, last = -1;
        for (const i of walks.near(r.x, r.z)) {
          const p = people[i], a = p.px - r.x, b = p.pz - r.z;
          if (Math.abs(a) > manners || Math.abs(b) > manners) continue;
          const front = a * r.dx + b * r.dz, side = b * r.dx - a * r.dz;
          if (front < -0.6 || front > manners || Math.abs(side) > 1.3) continue;
          // Ring, slow down and pass on the wider side.
          // Of several the last of the list decides, so that nobody wavers between two.
          if (i > last) {
            last = i;
            aside = side > 0 ? -0.85 : 0.85;
          }
          const beside = Math.abs(side - r.shift);
          if (beside < 0.7) r.desired = Math.min(r.desired, Math.max(0, (front - 1.1) * 0.8));
          else r.desired = Math.min(r.desired, 3.2);
        }
        r.shift += Math.max(-0.7 * dt, Math.min(0.7 * dt, aside - r.shift));
        const change = Math.max(-cycling.braking * dt, Math.min(cycling.pickUp * dt, r.desired - r.speed));
        r.speed = Math.max(0, r.speed + change);
        // The feet rest while the rider brakes or rolls towards a stop.
        const pushing = r.speed > 0.4 && change > -0.4 * dt ? 1 : 0;
        r.effort += (pushing - r.effort) * (1 - Math.exp(-dt * 6));
        r.phase = (r.phase + (r.speed * dt * r.effort) / cycling.development) % 1;
        r.spin = (r.spin + (r.speed * dt) / cycling.wheel) % (2 * Math.PI);
        const settle = 1 - Math.exp(-dt * 5);
        r.lean += (Math.max(-0.32, Math.min(0.32, Math.atan((turn * r.speed * r.speed) / gravity))) - r.lean) * settle;
        r.steer += (Math.max(-0.5, Math.min(0.5, turn * 1.06)) - r.steer) * settle;
        // Two parties can each wait for the other. The rider leaves first.
        r.stuck = r.speed < 0.3 ? r.stuck + dt : Math.max(0, r.stuck - 4 * dt);
        if (r.stuck > 9) {
          r.t = (r.t + 18) % path.length;
          r.stuck = 0;
        }
        r.alpha = Math.min(1, (9 - r.stuck) / 1.5, r.t / 6, (path.length - r.t) / 6, (radius - Math.sqrt(u * u + v * v)) / 20);
        if (r.alpha > 0.02) shown[count++] = r;
      }
    shown.length = count;
    return shown;
  };
}
