import { sit, clearShelter } from "./shelter-life.js";
// Feet travel backwards at ground speed during stance. Solve the knee
// and hip in the sagittal plane, then rotate the shoe around its ankle.
const thigh = 0.441,
  shin = 0.411,
  stance = 0.53,
  cycle = 1.27;
const tau = Math.PI * 2;
const clamp = (t) => Math.max(0, Math.min(1, t));
function smooth(t) {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
}
export function pose(p) {
  const phase = p.phase % 1,
    amount = p.walk;
  const dip = 0.5 + 0.5 * Math.cos(tau * 2 * (phase - 0.022));
  const lift = -0.008 - 0.046 * dip * amount;
  p.lift = lift;
  for (let side = 0; side < 2; side++) {
    const t = (phase + 0.5 * side) % 1;
    let z, y, angle;
    if (t <= stance) {
      z = (stance * 0.5 - t) * cycle;
      angle =
        -0.175 * (1 - smooth(t / 0.115)) + 0.43 * smooth((t - 0.395) / 0.135);
      y = 0;
    } else {
      const u = (t - stance) / (1 - stance);
      // Hermite return, matching the heel's incoming and outgoing velocity.
      z = cycle * (smooth(u) - u * (1 - stance) - stance / 2);
      angle = 0.43 + 0.29 * Math.sin(Math.PI * u) - 0.605 * smooth(u / 0.86);
      y = 0.075 * Math.sin(Math.PI * u) ** 2;
    }
    z *= amount;
    angle *= amount;
    // Positive pitch lifts the heel, negative pitch lifts the toe.
    const sole = angle > 0 ? 0.2 : -0.099;
    const ankle =
      0.078 * Math.cos(angle) + 0.018 + sole * Math.sin(angle) + y * amount;
    const drop = 0.948 + lift - ankle;
    const r2 = z * z + drop * drop;
    const knee = Math.acos(
      Math.max(
        -1,
        Math.min(1, (r2 - thigh * thigh - shin * shin) / (2 * thigh * shin)),
      ),
    );
    const hip =
      -Math.atan2(z, drop) -
      Math.atan2(shin * Math.sin(knee), thigh + shin * Math.cos(knee));
    const k = side * 3;
    p.angles[k] = hip;
    p.angles[k + 1] = knee;
    p.angles[k + 2] = angle - knee - hip;
  }
}

// The lane is the long-term route. Local offsets let walkers pass without
// moving the corridor, accumulating drift or depending on the camera yaw.
export function locate(p, time) {
  const t = (p.start + time * p.speed) % (p.length * 2);
  const sign = t < p.length ? 1 : -1;
  const raw = Math.min(t, p.length * 2 - t);
  const turn = Math.min(raw, p.length - raw);
  const d =
    raw +
    (raw < p.length * 0.5 ? -1 : 1) * turn * (1 - clamp(turn / 0.66)) ** 2;
  const dt = time - p.time;
  p.dt = dt > 0 && dt < 0.2 ? dt : 0;
  p.time = time;
  p.dir =
    p.yaw +
    (sign < 0 ? Math.PI : 0) +
    sign *
      (d > p.length * 0.5 ? 1 : -1) *
      (1 - smooth(turn / 0.83)) *
      Math.PI *
      0.5;
  p.walk = smooth(turn / 0.68);
  p.vx = sign * p.dx * p.speed;
  p.vz = sign * p.dz * p.speed;
  p.ax = p.x + p.dx * d + p.dz * p.offset;
  p.az = p.z + p.dz * d - p.dx * p.offset;
  if (!p.dt) {
    p.px = p.ax;
    p.pz = p.az;
    p.phase = ((p.start + time * p.speed) / (cycle * p.size)) % 1;
  }
  p.avoidX = p.avoidZ = 0;
}

// A 4 m toroidal grid covers 1024 m on each axis. Even the widest
// simulated crowd spans only 910 m. Reset touched heads without rebuilding
// a Map every frame. Pair tests still use absolute world coordinates.
const cells = new Array(256 * 256).fill(null);
// Reuse the occupied prefix without reserving space for every cell.
const touched = [];
const cell = (x, z) => (x & 255) | ((z & 255) << 8);
function pair(a, b, x, z) {
  const u = a.vx - b.vx,
    v = a.vz - b.vz;
  const approach = -(x * u + z * v) / (u * u + v * v + 0.001);
  const t = Math.max(0, Math.min(1.02, approach));
  const dx = x + t * u,
    dz = z + t * v;
  // Local metre-scale deltas have no overflow risk. Reject distant
  // pairs before taking the square root, as in separate().
  const gap2 = dx * dx + dz * dz;
  if (gap2 > 0.96 * 0.96) return;
  const gap = Math.sqrt(gap2);
  // Pass on the side with the smaller detour. In a head-on tie stay
  // to the right. Keeping this choice in lane space prevents oscillation.
  const len = Math.sqrt(u * u + v * v);
  const along = len > 0.08 ? 1 / len : 0;
  const handed = dx * v - dz * u < -0.015 ? -1 : 1;
  const nx = along ? v * along * handed : a.dz;
  const nz = along ? -u * along * handed : -a.dx;
  const weight =
    0.52 *
    (0.96 - gap) *
    (1 - smooth((approach - 0.4) / 0.76)) *
    (approach < 0 ? 1 - smooth(-approach / 0.64) : 1);
  if (a.locked && b.locked) return;
  a.avoidX += nx * weight;
  a.avoidZ += nz * weight;
  b.avoidX -= nx * weight;
  b.avoidZ -= nz * weight;
}

function separate(a, b) {
  const dx = a.px - b.px,
    dz = a.pz - b.pz;
  const min = 0.337 * (a.size + b.size);
  const d2 = dx * dx + dz * dz;
  if (d2 >= min * min || Math.abs(a.raise - b.raise) > 0.38) return;
  const d = Math.sqrt(d2);
  if (a.locked && b.locked) return;
  const push = (min - d) * (a.locked || b.locked ? 1 : 0.5);
  const x = (d > 0.0001 ? dx / d : a.dz) * push,
    z = (d > 0.0001 ? dz / d : -a.dx) * push;
  if (!a.locked) {
    a.px += x;
    a.pz += z;
  }
  if (!b.locked) {
    b.px -= x;
    b.pz -= z;
  }
}

const left = [],
  right = [];
export function poseWalker(p) {
  if (p.seated) sit(p);
  else pose(p);
}

export function steer(people, animate = true) {
  let used = 0, pairs = 0;
  for (const p of people) {
    const x = Math.floor(p.ax / 4), z = Math.floor(p.az / 4);
    const key = cell(x,z);
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        for (let q = cells[cell(x+i,z+j)]; q; q = q.next) {
          // Both avoidance and separation ignore different height levels.
          const dx = p.ax - q.ax, dz = p.az - q.az;
          if (Math.abs(dx) > 3.8 || Math.abs(dz) > 3.8 || Math.abs(p.raise-q.raise) > .38) continue;
          pair(p, q, dx, dz);
          if (Math.abs(dx) < 2.5 && Math.abs(dz) < 2.5) {
            left[pairs] = p;
            right[pairs++] = q;
          }
        }
      }
    p.next = cells[key];
    if (!p.next) touched[used++] = key;
    cells[key] = p;
  }
  for (let i = 0; i < used; i++) cells[touched[i]] = null;
  for (const p of people) {
    const w = p.dt ? 1 - Math.exp(-p.dt * 6.4) : 1;
    const offset2 = p.avoidX * p.avoidX + p.avoidZ * p.avoidZ;
    const cap = offset2 > 0.75 * 0.75 ? 0.75 / Math.sqrt(offset2) : 1;
    p.lastX = p.px;
    p.lastZ = p.pz;
    if (!p.locked) {
      p.px = p.ax + (p.px - (p.lastAx ?? p.ax)) * (1 - w) + p.avoidX * w * cap;
      p.pz = p.az + (p.pz - (p.lastAz ?? p.az)) * (1 - w) + p.avoidZ * w * cap;
    }
    p.lastAx = p.ax;
    p.lastAz = p.az;
  }
  for (let pass = 0; pass < 4; pass++)
    for (let i = 0; i < pairs; i++) separate(left[i], right[i]);
  // Keep the backing store without retaining pedestrians from unloaded tiles.
  left.fill(null, 0, pairs);
  right.fill(null, 0, pairs);
  for (const p of people) {
    p.next = null;
    if (p.shelters) clearShelter(p);
    if (p.dt && !p.locked) {
      const x = p.px - p.lastX,
        z = p.pz - p.lastZ;
      const length = Math.sqrt(x * x + z * z);
      if (!p.route)
        p.phase = (p.phase + Math.min(length, 2 * p.dt) / (cycle * p.size)) % 1;
      const angle = Math.atan2(x, z) - p.dir;
      const correction = Math.max(
        -0.56,
        Math.min(0.56, Math.atan2(Math.sin(angle), Math.cos(angle))),
      );
      p.lean += (correction * p.walk - p.lean) * (1 - Math.exp(-p.dt * 7));
    } else p.lean = 0;
    if (animate) poseWalker(p);
  }
}
