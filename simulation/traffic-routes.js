import { laneSeed, stream } from "./street-random.js";
import { isTaxi, roadCar, carDesigns, carKind } from "../domain/road-car.js";
import { laneCentre, stopLines } from "./signal-cycle.js";

// Uniform spacing in metres along the lane. The route worker transfers
// one packed centreline per road, shared by every car on it.
const spacing = 2;
const fields = ["x", "z", "speed", "dx", "dz"];
const stride = fields.length;
const field = Object.fromEntries(fields.map((name, i) => [name, i]));
export function packPath(path) {
  // Two millimetres exact at the far ends of the city. The worker holds them once more.
  const samples = new Float32Array(path.length * stride);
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

// A directed lane is identified by its packed decimetre centreline. Keep
// transport slots dense and deterministic even if the input is reordered.
function laneRecords(routes) {
  return routes
    .map(([grade, xy, count, stops, fast, bridges, crossings]) => {
      return { grade, xy, count, stops, fast, bridges, crossings, seed: laneSeed(xy) };
    })
    .sort((a, b) => {
      const order =
        a.seed - b.seed || a.grade - b.grade || a.xy.length - b.xy.length;
      if (order) return order;
      for (let i = 0; i < a.xy.length; i++) {
        const delta = a.xy[i] - b.xy[i];
        if (delta) return delta;
      }
      return 0;
    });
}

// Metres of lane per car in the fullest hour of the week. The hour then sets
// how many of them drive, see crowd-hours.js.
const headway = (grade) => (grade > 3 ? 27 : grade === 3 ? 34 : grade === 2 ? 62 : 110);
// The grade is the mean of a whole route. One that passes traffic lights
// carries a main street, however long its quiet part is.
const litHeadway = 29;
const lit = (path) =>
  path.some((p) =>
    stopLines.some(([x, z, yaw]) =>
      Math.abs(p.x - x) < 5 && Math.abs(p.z - z) < 5 && p.dx * Math.cos(yaw) + p.dz * Math.sin(yaw) > 0.86));
// Steps of the golden ratio spread every share of a lane's cars evenly.
const golden = 0.6180339887498949;

// Motorways and their ramps have a pace of their own. Drivers ease off well
// before the slower street behind it, and pick up speed over some distance.
const easing = 1.4; // metres per second squared
function hurry(path, fast) {
  const n = path.length - 1;
  for (const [from, until, pace] of fast)
    for (let i = Math.ceil(from / spacing); i <= until / spacing && i <= n; i++) {
      const bend = Math.min(1, path[i].speed / 9);
      path[i].speed = Math.max(path[i].speed, pace * bend);
    }
  const step = 2 * easing * spacing;
  // Twice around, since a tour has no first sample.
  for (let k = 2 * n; k >= 0; k--) {
    const a = path[k % n], b = path[(k + 1) % n];
    a.speed = Math.min(a.speed, Math.sqrt(b.speed ** 2 + step));
  }
  for (let k = 0; k <= 2 * n; k++) {
    const a = path[k % n], b = path[(k + 1) % n];
    b.speed = Math.min(b.speed, Math.sqrt(a.speed ** 2 + step));
  }
  path[n].speed = path[0].speed;
}

// Sparse simulated road users. Transit always has priority, including when
// the radio feed jumps or a tram is stopped across a road junction.
export function makeCars(routes, retainPaths = false) {
  const cars = [];
  for (const { grade, xy, seed, count: planned, stops = [], fast = [], bridges = [], crossings = [] } of laneRecords(routes)) {
    const motion = stream(seed);
    const appearance = stream(~seed);
    const priority = stream(seed ^ 0x9e3779b9);
    const engine = stream(seed ^ 0x85ebca6b);
    const n = xy.length / 2,
      dist = new Float32Array(n);
    for (let i = 1; i < n; i++)
      dist[i] =
        dist[i - 1] +
        Math.hypot(xy[i * 2] - xy[i * 2 - 2], xy[i * 2 + 1] - xy[i * 2 - 1]) *
          0.1;
    const length = dist[n - 1];
    // A tour ends where it began. Nobody has to appear or vanish on it.
    const closed = xy[0] === xy[2 * n - 2] && xy[1] === xy[2 * n - 1];
    function point(t) {
      t = closed ? ((t % length) + length) % length : Math.max(0, Math.min(length, t));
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
      // The lanes of a tour are on the map. Only a plain centreline needs help.
      return [x, closed ? z : laneCentre(x, z, xy[b * 2] - xy[a * 2])];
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
    const pace = 5.7 + grade * 1.04 + motion() * 0.45;
    for (let i = 0; i < path.length; i++) {
      const last = path.length - 1;
      const a = path[closed ? (i - 2 + last) % last : Math.max(0, i - 2)],
        b = path[closed ? (i + 5) % last : Math.min(last, i + 5)];
      path[i].speed =
        pace * Math.max(0.47, 1 - 1.6 * (1 - a.dx * b.dx - a.dz * b.dz));
    }
    if (fast.length) hurry(path, fast);
    const samples = packPath(path);
    const count = planned ?? Math.max(1, Math.floor(length / (lit(path) ? Math.min(litHeadway, headway(grade)) : headway(grade))));
    const gap = length / count,
      phase = motion();
    for (let i = 0; i < count; i++) {
      const paint = appearance(),
        shape = appearance();
      const taxi = isTaxi(shape);
      cars.push({
        id: cars.length,
        path: retainPaths ? path : null,
        samples,
        grade,
        length,
        closed,
        stops,
        bridges,
        crossings,
        t: (gap * (i + phase + motion() * 0.35)) % length,
        speed: pace,
        priority: priority(),
        engine: engine(),
        paint,
        shape,
        taxi,
        // Drives while the level of the hour is above its rank.
        rank: (phase + i * golden) % 1,
        away: false,
        // Seconds that it still has to drive while it is far away. Below zero: it was near.
        late: -1,
        alpha: 0,
        waiting: 0,
        crossingRoom: Infinity,
        half: roadCar.halfEnvelope,
        body: carDesigns[carKind(shape)],
        // Establish one layout for active and distant cars. Start pose
        // fields as doubles before the first sub-metre interpolation.
        x: -0,
        z: -0,
        desired: -0,
        dx: -0,
        dz: -0,
        next: null,
        from: 0,
        until: 0,
        cause: null,
        held: null,
        force: -0,
        first: 0,
        last: 0,
        seen: 0,
        light: false,
        shown: false,
        braking: false,
        // What the renderer remembers of the car while it is in view.
        drawn: null,
      });
    }
  }
  return cars;
}

// The cars of one lane stand together in the list. Where the lane lies tells
// the solver at once that none of them can be seen.
const grouped = new WeakMap();
const boxes = new WeakMap();
function boxOf(samples) {
  let box = boxes.get(samples);
  if (box) return box;
  box = { west: Infinity, east: -Infinity, north: Infinity, south: -Infinity };
  for (let k = 0; k < samples.length; k += stride) {
    box.west = Math.min(box.west, samples[k + field.x]);
    box.east = Math.max(box.east, samples[k + field.x]);
    box.north = Math.min(box.north, samples[k + field.z]);
    box.south = Math.max(box.south, samples[k + field.z]);
  }
  boxes.set(samples, box);
  return box;
}
// A tour can be kilometres long. The same for each piece of it.
const piece = 64; // samples
const pieces = new WeakMap();
function piecesOf(samples) {
  let all = pieces.get(samples);
  if (all) return all;
  const last = samples.length / stride - 1;
  all = new Float32Array((Math.floor(last / piece) + 1) * 4);
  for (let i = 0; i < all.length / 4; i++) {
    // One sample more, up to which the last car of the piece is placed.
    const { west, east, north, south } = boxOf(samples.subarray(i * piece * stride, (Math.min(last, (i + 1) * piece) + 1) * stride));
    all.set([west, east, north, south], i * 4);
  }
  pieces.set(samples, all);
  return all;
}
// Whether the piece of the lane where a car was last lies farther away than that.
export function pieceBeyond(pieces, t, x, z, reach) {
  const i = Math.floor(t / (spacing * piece)) * 4;
  const u = Math.max(0, pieces[i] - x, x - pieces[i + 1]), v = Math.max(0, pieces[i + 2] - z, z - pieces[i + 3]);
  return u * u + v * v > reach * reach;
}
export function laneGroups(cars) {
  let groups = grouped.get(cars);
  if (groups?.cars === cars.length) return groups;
  groups = [];
  groups.cars = cars.length;
  cars.forEach(({ samples }, i) => {
    const last = groups.at(-1);
    if (last?.samples === samples) return void (last.until = i + 1);
    const { west, east, north, south } = boxOf(samples);
    groups.push({ samples, pieces: piecesOf(samples), from: i, until: i + 1, west, east, north, south });
  });
  grouped.set(cars, groups);
  return groups;
}

// Where the lane of a car runs some way ahead of it.
export function placeOn(c, ahead, out) {
  const t = c.closed ? (c.t + ahead) % c.length : Math.min(c.length, c.t + ahead);
  const a = Math.min(Math.floor(t / spacing), c.samples.length / stride - 1) * stride, p = c.samples;
  out.x = p[a + field.x];
  out.z = p[a + field.z];
  out.dx = p[a + field.dx];
  out.dz = p[a + field.dz];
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

// The lane some metres ahead of a car, to the nearest sample.
export function laneAhead({ samples, t }, metres, out) {
  const i = Math.min(samples.length / stride - 1, Math.round((t + metres) / spacing)) * stride;
  out.x = samples[i + field.x];
  out.z = samples[i + field.z];
  out.dx = samples[i + field.dx];
  out.dz = samples[i + field.dz];
  return out;
}
