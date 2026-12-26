import { thigh, shin, hipHeight, heel, ball, instep, stanceShare, runningShare, setLeg } from "../domain/pedestrian-rig.js";
import { sit, clearShelter } from "./shelter-life.js";
import { poseRider } from "./ride-pose.js";
// Feet travel backwards at ground speed during stance and roll from the heel
// over the sole to the ball. Solve the knee and hip in the sagittal plane, then
// rotate the shoe around its ankle. The figure shader keeps the toes flat.
// A runner spends less of a longer stride on the ground.
const stride = 1.27;
const leap = 0.95;
const tau = Math.PI * 2;
const clamp = (t) => Math.max(0, Math.min(1, t));
function smooth(t) {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
}
// Some take longer steps than others of their height, and who walks fast does.
function reachOf(p) {
  const own = 0.95 + 0.1 * (((p.hair || 0.5) * 13.7) % 1);
  return Math.min(1.1, own * Math.sqrt(Math.max(1, (p.speed || 0) / 1.3)));
}
// Metres from one step of a foot to its next, at full pace.
export const strideOf = (p) => (stride + leap * (p.run || 0)) * reachOf(p) * (p.size ?? 1);
// Put a foot down: z where its ankle would be if the sole lay flat, y over the
// ground, pitched by angle. Positive lifts the heel, negative lifts the toe.
function plant(out, side, z, y, angle) {
  const s = Math.sin(angle), c = Math.cos(angle), pivot = angle > 0 ? ball : -heel;
  const ahead = z + pivot * (1 - c) + instep * s;
  const ankle = instep * c + 0.018 + pivot * s + y;
  const drop = hipHeight + out.lift - ankle;
  const r2 = ahead * ahead + drop * drop;
  const knee = Math.acos(Math.max(-1, Math.min(1, (r2 - thigh * thigh - shin * shin) / (2 * thigh * shin))));
  const hip = -Math.atan2(ahead, drop) - Math.atan2(shin * Math.sin(knee), thigh + shin * Math.cos(knee));
  setLeg(out.angles, side, hip, knee, angle - knee - hip);
}
// Down a stair the ball of the foot comes first.
const landing = -0.33, tiptoe = 0.4, push = 0.98, pushing = 6;
export function pose(p, out) {
  const phase = p.phase % 1,
    amount = p.walk,
    run = p.run || 0,
    // On a way with stairs each foot has a place of its own, see footpath.js.
    feet = p.feet,
    size = p.size ?? 1,
    stance = stanceShare - runningShare * run,
    reach = reachOf(p),
    cycle = (stride + leap * run) * reach;
  // Lowest with both feet on the ground, highest over the leg that carries.
  const dip = 0.5 + 0.5 * Math.cos(tau * 2 * (phase - 0.045));
  const lift = -0.008 + 0.006 * (p.rested || 0) - (0.002 + 0.017 * run + (0.043 + 0.032 * run) * dip * reach * reach) * amount - (feet ? feet.bend * amount : 0);
  out.lift = lift;
  // Standing people rest on one leg and bend the other, then change over. The
  // figure shader moves the hips to the same side with the same clock.
  const rested = p.rested || 0;
  // In between they stand on both.
  const sway = rested && Math.sin((out.time ?? 0) * 0.1824 + p.skin * 61);
  for (let side = 0; side < 2; side++) {
    const strike = landing * (1 - 0.7 * run) + (feet ? (tiptoe - landing) * Math.min(1, feet.down[side] / 0.3) : 0);
    const t = (phase + 0.5 * side) % 1, w = t / stance;
    let z, y, angle;
    if (w <= 1) {
      z = (stance * 0.5 - t) * cycle;
      angle = strike * (1 - smooth(w / 0.16)) + (w > 0.5 ? push * (2 * w - 1) ** 2.2 : 0);
      y = 0;
    } else {
      const u = (t - stance) / (1 - stance), k = Math.min(1, u / 0.84), v = 1 - k;
      // Hermite return, matching the heel's incoming and outgoing velocity.
      z = cycle * (smooth(u) - u * (1 - stance) - stance / 2);
      // The heel goes on rising, then the foot turns level and shows its sole.
      angle = push * (1 + 2 * k) * v * v + pushing * (1 - stance) * 0.84 * k * v * v + strike * k * k * (3 - 2 * k);
      y = (0.054 + 0.2 * run * v) * Math.sin(Math.PI * u ** 0.6) ** 2;
    }
    if (feet) {
      const from = feet.from[side] / size, to = feet.to[side] / size, low = feet.low[side] / size, high = feet.high[side] / size;
      if (w <= 1) { z = from; y = low; }
      else {
        // Up first and then ahead, or ahead first and then down, so that no toe
        // or heel goes through the edge of a step.
        const u = (t - stance) / (1 - stance), climb = high - low;
        z = from + (to - from) * smooth(u);
        y += low + climb * smooth(climb > 0 ? u / 0.6 : (u - 0.4) / 0.6);
      }
    }
    z = (z - 0.035) * amount;
    angle *= amount;
    const free = rested && rested * smooth(((side ? sway : -sway) - 0.05) / 0.4);
    plant(out, side, z + 0.06 * free, y * amount, angle + 0.3 * free);
  }
}

// Progress is counted in metres at full speed. Speeding up or slowing down
// takes ramp of them over half that distance, and turning round on the
// spot takes pivot, so nobody darts to a halt or slides through a turn.
export const ramp = 1.3;
const pivot = 1.3;
const lead = (ramp + pivot) / 2;
export const eased = (u) => (u <= 0 ? 0 : u < ramp ? (u * u) / (2 * ramp) : u - ramp / 2);
const span = (p) => (p.tour ? p.tour.total : p.length);
const lap = (p) => (p.tour?.closed ? p.tour.total : 2 * (span(p) + 2 * lead + (p.dwell || 0))) + (p.rest ? p.rest + ramp : 0);

// Start a walker so that they pass a point of the lane at a given time.
export function enterLane(p, at, time) {
  const period = lap(p);
  p.start = (((at + lead - time * p.speed) % period) + period) % period;
}

// A runner gains on the clock for a while and keeps the lead afterwards.
function hasten(p) {
  const goal = p.chase ? Math.max(0, 2.9 / p.speed - 1) : 0;
  p.haste += (goal - p.haste) * (1 - Math.exp(-2 * p.dt));
  if (!p.chase && p.haste < 0.004) p.haste = 0;
  p.start += p.haste * p.speed * p.dt;
}

// The lane is the long-term route. Local offsets let walkers pass without
// moving the corridor, accumulating drift or depending on the camera yaw.
// Members of a party share a lap, so a companion stays beside the leader.
const corner = 1.5;
const turned = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
// The lateral place on a piece of the route. Narrow ones take less.
function besideOn(p, leg) {
  const room = Math.max(0, leg.room - Math.abs(p.beside));
  return p.beside + Math.max(-room, Math.min(room, p.offset - p.beside));
}
// Put a walker d metres along the route, round its corners in a curve.
function follow(p, d) {
  const { legs, closed } = p.tour, n = legs.length;
  let i = Math.min(p.leg, n - 1);
  while (i > 0 && d < legs[i].at) i--;
  while (i < n - 1 && d >= legs[i].at + legs[i].length) i++;
  const leg = legs[i], s = d - leg.at, late = s > leg.length / 2;
  p.leg = i;
  p.x = leg.x;
  p.z = leg.z;
  p.dx = leg.dx;
  p.dz = leg.dz;
  p.yaw = leg.yaw;
  p.length = leg.length;
  p.level = leg.level;
  const side = besideOn(p, leg);
  p.ax = leg.x + leg.dx * s + leg.dz * side;
  p.az = leg.z + leg.dz * s - leg.dx * side;
  if (!closed && (late ? i === n - 1 : i === 0)) return;
  const other = legs[(i + (late ? 1 : n - 1)) % n];
  const r = Math.min(corner, 0.45 * Math.min(leg.length, other.length));
  const far = late ? leg.length - s : s;
  if (far >= r) return;
  const k = late ? (r - far) / (2 * r) : 0.5 + far / (2 * r), a = late ? leg : other, b = late ? other : leg;
  const u = besideOn(p, a), v = besideOn(p, b), l = a.length - r;
  const w0 = (1 - k) * (1 - k), w1 = 2 * k * (1 - k), w2 = k * k;
  p.ax = w0 * (a.x + a.dx * l + a.dz * u) + w1 * (b.x + (a.dz * u + b.dz * v) / 2) + w2 * (b.x + b.dx * r + b.dz * v);
  p.az = w0 * (a.z + a.dz * l - a.dx * u) + w1 * (b.z - (a.dx * u + b.dx * v) / 2) + w2 * (b.z + b.dz * r - b.dx * v);
  p.yaw = a.yaw + turned(a.yaw, b.yaw) * smooth(k);
}
// Nobody sees whether they give way or turn a corner this picture or the next few. They go
// on as they went, along with the point of the lane they belong to, so that the next step
// worked out in full begins from there.
export function coast(p, time) {
  const dt = time - p.time;
  p.dt = dt;
  p.time = time;
  p.waited += dt;
  p.coasts = true;
  const x = p.vx * dt, z = p.vz * dt;
  p.px += x; p.ax += x; p.lastAx += x;
  p.pz += z; p.az += z; p.lastAz += z;
  p.phase = (p.phase + p.tempo * dt) % 1;
}
export function locate(p, time) {
  const dt = time - p.time;
  p.dt = dt > 0 && dt < 0.2 ? dt : 0;
  p.time = time;
  if (p.chase || p.haste) hasten(p);
  const speed = p.haste ? p.speed * (1 + p.haste) : p.speed;
  const length = span(p), dwell = p.dwell || 0, ring = p.tour?.closed, run = ring ? 0 : lead;
  const way = ring ? Infinity : length + 2 * lead + dwell;
  let u = (p.start + time * p.speed) % lap(p);
  let gait = 1,
    halt = 0,
    settled = 0,
    d;
  if (p.rest) {
    const middle = p.stop + run + (p.rest + ramp) / 2;
    const away = Math.abs(u - middle) - p.rest / 2;
    if (away < ramp) {
      d = p.stop + (u < middle ? -1 : 1) * eased(away);
      gait = clamp(away / ramp);
      halt = 1 - smooth(away / 0.7);
      settled = smooth(-away / 0.6);
    }
    if (u >= middle) u -= p.rest + ramp;
  }
  const sign = d !== undefined || u < way ? 1 : -1;
  if (d === undefined && ring) d = u;
  else if (d === undefined) {
    const s = sign > 0 ? u : u - way;
    // They arrive, look about for a while and only then turn round.
    const near = Math.min(s, way - dwell - s) - pivot / 2;
    const edge = eased(near);
    d = (s < (way - dwell) / 2) === sign > 0 ? edge : length - edge;
    gait = clamp(near / ramp);
    settled = dwell && smooth(Math.min(s - way + dwell + pivot / 2, way - pivot / 2 - s) / 0.6);
  }
  const end = Math.min(u, Math.abs(u - way), 2 * way - u);
  const turning = halt || ring ? 0 : 1 - smooth(end / (pivot / 2 + 0.3));
  if (p.tour) follow(p, d);
  p.dir =
    p.yaw +
    (sign < 0 ? Math.PI : 0) +
    sign * (d > length * 0.5 ? 1 : -1) * turning * Math.PI * 0.5 +
    // A pair stops to face each other.
    p.face * halt * 1.25;
  // They settle on one leg once they stand, and are up again before they go.
  p.rested = settled;
  // Shorter steps at lower speed. The feet still cover the same ground.
  p.walk = Math.sqrt(gait * Math.min(1, speed / 1.3));
  p.run = gait * smooth((speed - 1.9) / 0.8);
  // Small steps carry a turn on the spot.
  p.shuffle = Math.min(1, 4 * Math.max(turning * (1 - turning), halt * (1 - halt)));
  p.walk = Math.max(p.walk, 0.26 * p.shuffle);
  p.vx = sign * speed * gait * (p.tour ? Math.sin(p.yaw) : p.dx);
  p.vz = sign * speed * gait * (p.tour ? Math.cos(p.yaw) : p.dz);
  if (!p.tour) {
    p.ax = p.x + p.dx * d + p.dz * p.offset;
    p.az = p.z + p.dz * d - p.dx * p.offset;
  }
  if (!p.dt) {
    p.px = p.ax;
    p.pz = p.az;
    p.phase = ((p.start + time * p.speed) / strideOf(p)) % 1;
  }
  p.coasts = false;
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
  // Companions already keep their distance beside each other.
  if (a.party && a.party === b.party && u * u + v * v < 0.05) return;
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
  // A child gets the room of an adult, except from the hand it holds.
  const min = 0.337 * (a.mate === b ? a.size + b.size : Math.max(0.872, a.size) + Math.max(0.872, b.size));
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
export function poseWalker(p, out) {
  if (p.ride) poseRider(p, out);
  else if (p.seated) sit(p, out);
  else pose(p, out);
}

// Walkers make room for the player and glance up as they come near. The
// player takes part as someone who gives way to nobody.
const sees = 4.2;
function regard(p, visitor) {
  const dx = visitor.px - p.px, dz = visitor.pz - p.pz, d2 = dx * dx + dz * dz;
  if (d2 > sees * sees) {
    if (d2 > 7 * 7) p.glance = -Infinity;
    return false;
  }
  if (p.glance === -Infinity) p.glance = p.time ?? 0;
  return true;
}
// Radians to turn the head, in the direction the figure shader counts them.
function glanceAt(p, visitor) {
  const angle = p.dir + p.lean - Math.atan2(visitor.px - p.px, visitor.pz - p.pz);
  const turn = Math.atan2(Math.sin(angle), Math.cos(angle));
  return Math.abs(turn) < 1.7 ? Math.max(-1.1, Math.min(1.1, turn)) : 0;
}
// Join the inner hands of a pair, whichever way they face.
function joinHands(p) {
  const q = p.mate, yaw = p.dir + p.lean, c = Math.cos(yaw), s = Math.sin(yaw);
  const dx = q.px - p.px, dz = q.pz - p.pz;
  const x = dx * c - dz * s, z = dx * s + dz * c;
  const gap = Math.sqrt(dx * dx + dz * dz);
  const hold = q.time === p.time ? smooth((1.02 - gap) / 0.16) * smooth((0.42 - Math.abs(z)) / 0.2) : 0;
  p.grip[0] = Math.sign(x) * hold;
  p.grip[1] = (0.5 * x) / p.size;
  p.grip[2] = (p.size < 0.8 || q.size < 0.8 ? 0.77 : 0.83) / p.size;
  p.grip[3] = (0.5 * z) / p.size + 0.03;
}

export function steer(people, visitor) {
  let used = 0, pairs = 0;
  // Those who coast only stand in the way of the others.
  for (const p of people) {
    if (!p.coasts) continue;
    const key = cell(Math.floor(p.ax / 4), Math.floor(p.az / 4));
    p.next = cells[key];
    if (!p.next) touched[used++] = key;
    cells[key] = p;
  }
  for (const p of people) {
    if (p.coasts) continue;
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
  if (visitor) {
    visitor.avoidX = visitor.avoidZ = 0;
    for (const p of people) {
      if (p.coasts || p.seated || p.riding || p.route || Math.abs(p.raise) > 0.7) continue;
      const seen = regard(p, visitor);
      if (seen && !p.locked) {
        pair(p, visitor, p.ax - visitor.px, p.az - visitor.pz);
        left[pairs] = p;
        right[pairs++] = visitor;
      }
      if (p.watch) continue;
      // A look of a second or two, not a stare.
      const goal = seen && p.time - p.glance < 1.3 + 1.2 * p.hair ? glanceAt(p, visitor) : 0;
      p.gaze += (goal - p.gaze) * (1 - Math.exp(-p.dt * 5));
    }
  }
  for (const p of people) {
    if (p.coasts) continue;
    const w = p.dt ? 1 - Math.exp(-(p.dt + p.waited) * 6.4) : 1;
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
    if (p.coasts) continue;
    if (p.shelters) clearShelter(p);
    if (p.dt && !p.locked) {
      const x = p.px - p.lastX,
        z = p.pz - p.lastZ;
      const length = Math.sqrt(x * x + z * z);
      if (!p.route)
        p.phase = (p.phase + Math.min(length, (2 + 2 * p.run) * p.dt) / (strideOf(p) * Math.max(0.3, p.walk)) +
          0.9 * p.dt * p.shuffle) % 1;
      const angle = Math.atan2(x, z) - p.dir;
      const correction = Math.max(
        -0.56,
        Math.min(0.56, Math.atan2(Math.sin(angle), Math.cos(angle))),
      );
      p.lean += (correction * p.walk - p.lean) * (1 - Math.exp(-(p.dt + p.waited) * 7));
      p.tempo = Math.sqrt(p.vx * p.vx + p.vz * p.vz) / (strideOf(p) * Math.max(0.3, p.walk)) + 0.9 * p.shuffle;
    } else p.lean = 0;
    p.waited = 0;
  }
  for (const p of people) if (p.mate && !p.coasts) joinHands(p);
}
