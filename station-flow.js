import { pedestrian } from "./simulation/pedestrian-state.js";
import { attendance } from "./crowd-hours.js";
import { CatmullRomCurve3, Vector3 } from "three";
import { heightAt } from "./terrain.js";
import { portals, treadPhase, reflections } from "./subway-entry.js";

// The public concourse connects both entrances. Above ground we route
// through the forecourt. Below ground the ends hide behind the divider.
const [west, east] = portals;
const period = 216,
  stepTime = 0.76,
  ride = 20;
const clamp = (t) => Math.max(0, Math.min(1, t));
function smooth(t) {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
}
const point = (p, x, d) =>
  new Vector3(
    p.x + x * Math.cos(p.yaw) - d * Math.sin(p.yaw),
    0,
    p.z - x * Math.sin(p.yaw) - d * Math.cos(p.yaw),
  );
const top = 1.61,
  bottom = 9.21;
function lane(p, down) {
  return down ? 0.995 : p === west ? -0.995 : 1.835;
}
function floor(p) {
  return heightAt(p.x, p.z) + 0.01;
}
function route(p) {
  const x = lane(p, false);
  const mid =
    p === west
      ? [
          [96, 398.3],
          [92, 400.5],
          [93, 404],
          [96, 404.6],
        ]
      : [
          [182, 394.2],
          [187, 397],
          [187, 401],
          [181, 405],
          [151, 407],
          [125, 406],
          [101, 407],
        ];
  const path = new CatmullRomCurve3([
    point(p, x, top),
    point(p, x, 0.15),
    point(p, x, -3.3),
    ...mid.map(([x, z]) => new Vector3(x, 0, z)),
    point(west, 0.995, -6.8),
    point(west, 0.995, -3.6),
    point(west, 0.995, 0.15),
    point(west, 0.995, top),
  ]);
  path.arcLengthDivisions = 512;
  return { path, length: path.getLength(), p };
}
const short = route(west),
  long = route(east);
const start = new Vector3(),
  end = new Vector3(),
  pos = new Vector3();
export function commuters(coats) {
  return Array.from({ length: period / 12 }, (_, i) => {
    const index = (i * 7) % 18;
    return pedestrian({
      attendance: attendance(i),
      route: i % 2 ? long : short,
      offset: 12 * i + [0, -2, 1, 2, -1, 0][i % 6],
      duration: i % 2 ? 108 : 32,
      size: 0.9 + 0.008 * index,
      skin: 0.38 + 0.033 * index,
      hair: (0.37 + i * 0.618) % 1,
      coat: coats[(i * 5 + 7) % coats.length],
      grip: new Float32Array(4),
    });
  });
}
// Distance for a traveller accelerating out of the landing at belt speed.
function travel(t, speed) {
  const ramp = 0.82,
    u = Math.min(ramp, t);
  return 0.5 * t + (speed - 0.5) * (t - u + (u * u) / (2 * ramp));
}
function surface(r, t) {
  const { path, length, p } = r.route;
  const duration = r.duration * stepTime;
  const speed = (length - 0.41) / (duration - 0.82);
  const remaining = duration - t;
  const d =
    t < duration / 2 ? travel(t, speed) : length - travel(remaining, speed);
  const edge = Math.min(d, length - d);
  const entry = d < length / 2 ? p : west;
  const depth = top - edge;
  path.getPointAt(clamp(d / length), pos);
  path.getPointAt(clamp((d - 0.05) / length), start);
  path.getPointAt(clamp((d + 0.05) / length), end);
  // Step towards the centre handrail after clearing the open doors.
  const shift =
    -Math.sign(lane(entry, d > length / 2)) * 0.435 * (1 - smooth(edge / 1.26));
  pos.x += shift * Math.cos(entry.yaw);
  pos.z -= shift * Math.sin(entry.yaw);
  const back = 0.05 * r.size * (1 - smooth(Math.min(t, remaining) / 0.76));
  const direction = d > length / 2 ? -1 : 1;
  pos.x -= direction * back * Math.sin(entry.yaw);
  pos.z -= direction * back * Math.cos(entry.yaw);
  const fade = smooth((edge - 1.6) / 0.49);
  const flat = floor(entry) + 0.03 + 0.039 * smooth((depth - 1.06) / 0.15);
  r.y = flat + (heightAt(pos.x, pos.z) - flat) * fade;
  r.walk = smooth(Math.min(t, remaining) / 0.76);
  r.phase = (d / (1.27 * r.size)) % 1;
  r.locked = edge < 3.3;
  r.ground = fade;
  r.riding = false;
  r.raise = 0;
}
function belt(r, p, down, steps) {
  const j = down ? steps : ride - steps;
  const distance = top + 0.38 * j;
  const x = lane(p, down);
  const tread = 0.069 - (3.863 * Math.min(20, j)) / 20;
  r.riding = j <= ride;
  r.locked = true;
  r.ground = 0;
  r.walk = 0;
  r.phase = 0.265;
  r.y = floor(p) + tread;
  let d = distance;
  const shift = -Math.sign(x) * 0.435;
  let offset = x + shift;
  let yaw = p.yaw + (down ? Math.PI : 0);
  if (!r.riding) {
    const seconds = (j - ride) * stepTime;
    const rear = p === west ? 11.55 : 14.15;
    const span = travel(seconds, 1.21);
    const turn = smooth((span + bottom - rear - 1.92) / 1.52);
    offset = (x + shift * (1 - smooth(span / 1.55))) * (1 - turn);
    d = bottom + span;
    if (d > rear + 3.46) return false;
    yaw += Math.atan2(Math.sign(x) * turn * 1.35, 1);
    r.walk = smooth(seconds / 0.78);
    r.phase = (1 + (((down ? span : -span) / (1.27 * r.size)) % 1)) % 1;
  }
  // Centre the sole rather than the ankle on the tread.
  if (r.riding) {
    const hand = p === west ? 1 : -1;
    const reach = down ? 0.085 : 0.146;
    const railHeight =
      -0.978 +
      0.055 +
      (5.508 - distance - (down ? 1 : -1) * (reach - 0.05 * r.size)) * 0.5;
    r.grip[0] = hand * smooth((j - 0.25) / 1.47) * smooth((19.92 - j) / 1.47);
    r.grip[1] = (hand * ((p === west ? 0.846 : 0.876) - 0.435)) / r.size;
    r.grip[2] = (railHeight + 0.034 - tread) / r.size;
    r.grip[3] = reach / r.size;
  }
  const s = Math.sin(yaw),
    c = Math.cos(yaw);
  const back = 0.05 * r.size * (1 - r.walk);
  pos.set(
    p.x + offset * Math.cos(p.yaw) - d * Math.sin(p.yaw) - s * back,
    0,
    p.z - offset * Math.sin(p.yaw) - d * Math.cos(p.yaw) - c * back,
  );
  start.copy(pos);
  end.set(pos.x + s, 0, pos.z + c);
  r.raise = r.y - heightAt(pos.x, pos.z);
  return true;
}
export function sampleCommuter(r, time) {
  r.grip[0] = 0;
  const units = time / stepTime;
  let elapsed = (((units - r.offset) % period) + period) % period;
  if (elapsed > period / 3) elapsed -= period;
  const up = elapsed + r.duration + ride;
  if (elapsed >= 0) {
    if (!belt(r, west, true, elapsed)) return false;
  } else if (up <= ride) {
    if (!belt(r, r.route.p, false, up)) return false;
  } else surface(r, (elapsed + r.duration) * stepTime);
  const dt = time - r.time;
  r.dt = dt > 0 && dt < 0.2 ? dt : 0;
  r.time = time;
  r.dir = Math.atan2(end.x - start.x, end.z - start.z);
  r.dx = Math.sin(r.dir);
  r.dz = Math.cos(r.dir);
  const speed = 0.5 + 0.76 * r.walk;
  r.vx = r.dx * speed;
  r.vz = r.dz * speed;
  r.ax = pos.x;
  r.az = pos.z;
  if (!r.dt || r.locked) {
    r.px = r.ax;
    r.pz = r.az;
    r.lean = 0;
  }
  r.avoidX = r.avoidZ = 0;
  return true;
}
export function reflectCommuter(r) {
  if (!r.riding) return;
  const i = r.px < 140 ? 0 : 1;
  const p = portals[i],
    data = reflections[i],
    n = data.occupants.value;
  if (n >= 5) return;
  data.occupants.value++;
  const x = r.px - p.x,
    z = r.pz - p.z,
    c = Math.cos(p.yaw),
    s = Math.sin(p.yaw);
  const a = data.riders.value;
  a[4 * n] = x * c - z * s;
  a[4 * n + 1] = r.y - floor(p);
  a[4 * n + 2] = x * s + z * c;
  a[4 * n + 3] = r.size;
  data.coats.value.set(r.coat, n * 3);
}
export function syncSteps(time) {
  for (const entry of reflections) entry.occupants.value = 0;
  treadPhase.value = (time / stepTime) % 1;
}
