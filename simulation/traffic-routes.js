import { roadCar } from "../domain/road-car.js";
import { laneCentre } from "./signal-cycle.js";

// Uniform spacing in metres along the lane. The route worker transfers
// one packed centreline per road, shared by every car on it.
const spacing = 2;
const fields = ["x", "z", "speed", "dx", "dz"];
const stride = fields.length;
const field = Object.fromEntries(fields.map((name, i) => [name, i]));
export function packPath(path) {
  const samples = new Float64Array(path.length * stride);
  let k = 0;
  for (const point of path) {
    samples[k + field.x] = point.x;
    samples[k + field.z] = point.z;
    samples[k + field.speed] = point.speed;
    samples[k + field.dx] = point.dx;
    samples[k + field.dz] = point.dz;
    k += stride;
  }
  return samples;
}
function interpolate(samples, a, b, offset, f) {
  const from = samples[a + offset];
  return from + (samples[b + offset] - from) * f;
}

// Sparse simulated road users. Transit always has priority, including when
// the radio feed jumps or a tram is stopped across a road junction.
export function makeCars(routes, retainPaths = false) {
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
    for (let t = 0; t <= length + spacing; t += spacing) {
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
    const samples = packPath(path);
    const count = Math.max(1, Math.floor(length / (grade >= 3 ? 128 : 172)));
    const gap = length / count,
      phase = rand();
    for (let i = 0; i < count; i++) {
      cars.push({
        id: cars.length,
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
        half: roadCar.halfEnvelope,
        // Establish one layout for active and distant cars. Start pose
        // fields as doubles before the first sub-metre interpolation.
        x: -0,
        z: -0,
        desired: -0,
        dx: -0,
        dz: -0,
        next: null,
        shown: false,
        braking: false,
      });
    }
  }
  return cars;
}

// Keep adjacent samples in one cache line where possible. Speed is needed
// for distant cars too, but headings are only read in the active radius.
export function samplePose(c, x, z, r2) {
  const offset = c.t / spacing;
  const i = Math.floor(offset);
  const a = i * stride,
    b = a + stride;
  const f = offset - i,
    p = c.samples;
  c.x = interpolate(p, a, b, field.x, f);
  c.z = interpolate(p, a, b, field.z, f);
  c.desired = interpolate(p, a, b, field.speed, f);
  if ((x - c.x) ** 2 + (z - c.z) ** 2 > r2) return false;
  const dx = interpolate(p, a, b, field.dx, f),
    dz = interpolate(p, a, b, field.dz, f);
  const d = Math.hypot(dx, dz) || 1;
  c.dx = dx / d;
  c.dz = dz / d;
  return true;
}
