import { carDesigns, roadCar, wheelTrack } from "./domain/road-car.js";
import * as T from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

export const carFinish = {
  paint: 0, glass: 1, trim: 2, mirror: 3, sign: 4, rubber: 5, rim: 6, well: 7, screen: 8,
};
const f = carFinish;
const levels = [
  // Arch and wheel divisions, plan sections at each end, body columns.
  { arch: 8, wheel: 24, ends: [0, 0.02, 0.09, 0.25, 0.55, 1] },
  { arch: 5, wheel: 14, ends: [0, 0.03, 0.2, 0.6, 1] },
  { wheel: 8, ends: [0, 0.1, 0.45] },
  // A car of twenty pixels and less: a folded box with the right outline.
  { ends: [0.06], folded: true },
];
const columns = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  [0, 1, 2, 3, 5, 7, 8, 9, 10, 11, 13],
  [2, 5, 8, 9, 10, 13],
  [2, 8, 10],
];
const { min, max, abs, sqrt, hypot } = Math;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v) => max(0, min(1, v));
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const noseDepth = 0.42, tailDepth = 0.34;

function parabola([a, p], [b, q], [c, r], z) {
  return p * (z - b) * (z - c) / ((a - b) * (a - c)) + q * (z - a) * (z - c) / ((b - a) * (b - c)) +
    r * (z - a) * (z - b) / ((c - a) * (c - b));
}
function roofline(top, z) {
  if (z >= top[5][0]) return parabola(top[5], top[6], top[7], z);
  if (z > top[2][0] && z < top[4][0]) return parabola(top[2], top[3], top[4], z);
  let i = 1;
  while (i < 5 && z > top[i][0]) i++;
  const [a, p] = top[i - 1], [b, q] = top[i];
  // Rolled screens and lids bow out a little between their headers.
  const t = clamp((z - a) / (b - a));
  return mix(p, q, t) + 0.05 * t * (1 - t);
}

// One half of the shell at station z, from the inner wheel well over the
// shoulder and pillar to the roof centre.
function section(car, z, arches) {
  const { width: w, radius, belt, top, roof, half } = car;
  const roofTop = max(top[3][1], top[4][1]);
  const line = roofline(top, z);
  let sill = car.cladding ? 0.235 : 0.185;
  sill += 0.05 * smooth(half - 0.7, half, abs(z));
  let arch = 0, foot = sill;
  if (arches) for (const hub of [car.front, car.rear]) {
    const r = radius + 0.052, d = abs(z - hub);
    if (d <= r) foot = radius + sqrt(r * r - d * d);
    arch = max(arch, 1 - smooth(r, r + 0.2, d));
  }
  const waist = min(mix(belt[0], belt[1], clamp((z - top[1][0]) / (top[5][0] - top[1][0]))), line - 0.075);
  const glass = max(waist, line - 0.105);
  const inside = (y) => mix(w * 0.925, roof, clamp((y - waist) / (roofTop - waist)));
  const rail = inside(line - 0.052);
  const well = w - 0.33;
  const y4 = max(foot + 0.09, waist - 0.33), y5 = max(foot + 0.13, waist - 0.17);
  const rows = [
    [well, min(foot, 0.13)],
    [well, foot],
    [w * (0.968 + 0.018 * arch), foot],
    [w * (0.978 + 0.012 * arch), foot + 0.045],
    [w * 0.985, mix(foot + 0.045, y4, 0.5)],
    [w, y4],
    [w * 0.992, y5],
    [w * 0.965, max(foot + 0.16, waist - 0.035)],
    [w * 0.925, waist],
    [inside(glass), glass],
    [rail, line - 0.052],
    [rail * 0.8, line - 0.02],
    [rail * 0.42, line - 0.005],
    [0, line],
  ];
  // Superelliptic plan at both ends rolls the bumpers into the flanks.
  const front = half - z, back = half + z;
  const end = front < back ? front / noseDepth : back / tailDepth;
  const plan = end >= 1 ? 1 : (1 - (1 - end) ** 3.5) ** (1 / 3.5);
  const sign = front < back ? 1 : -1, near = 1 - smooth(0, 0.8, min(front, back));
  // Screens and lids bow out towards the centre line.
  const bow = z > top[3][0]
    ? smooth(top[3][0], top[4][0], z) : car.cargo ? 0 : -smooth(-top[3][0], -top[2][0], -z);
  return rows.map(([x, y], j) => {
    const lean = min(y, car.cargo && sign < 0 ? 0.72 : 1.02) - 0.5;
    const dz = -sign * near * lean * lean * (lean > 0 ? 0.42 : 0.7);
    return [x * plan, y, z + dz - (j > 7 ? 0.17 * bow * (x / w) ** 2 * plan : 0)];
  });
}

function shell(car, level, add) {
  const { half, top, pillars: [b, c, end], cargo } = car;
  const { arch, ends, folded } = levels[level], picks = columns[level];
  const stations = [];
  for (const d of ends) stations.push(half - d * noseDepth, d * tailDepth - half);
  if (arch) for (const hub of [car.front, car.rear]) {
    const r = car.radius + 0.052;
    stations.push(hub - r - 0.004, hub + r + 0.004);
    for (let i = 0; i <= arch; i++) stations.push(hub + r * Math.cos((Math.PI * i) / arch));
  }
  for (let i = folded ? 2 : 1; i < (folded ? 6 : 7); i++) if (!folded || i !== 3) stations.push(top[i][0]);
  if (level < 2)
    stations.push(b - 0.045, b + 0.045, c - 0.05, c + 0.05, end, (top[4][0] + top[5][0]) / 2, (top[2][0] + top[3][0]) / 2, (top[3][0] + top[4][0]) / 2);
  else if (level < 3) stations.push(end);
  stations.sort((p, q) => p - q);
  const rows = stations.map((z) => section(car, z, arch));
  if (folded) {
    // One sheet across the roof and one over each end.
    const across = ([x, y, z], [u, v, w], finish) => {
      add(finish, [x, y, z], [-u, v, w], [-x, y, z]);
      add(finish, [x, y, z], [u, v, w], [-u, v, w]);
    };
    for (let i = 1; i < stations.length; i++) {
      const z = (stations[i] + stations[i - 1]) / 2;
      across(rows[i][10], rows[i - 1][10], z > top[4][0] && z < top[5][0] || !cargo && i === 1 ? f.screen : f.paint);
    }
    across(rows[0][10], rows[0][2], f.paint);
    across(rows.at(-1)[2], rows.at(-1)[10], f.paint);
  }
  for (let i = 1; i < stations.length; i++) {
    const z = (stations[i] + stations[i - 1]) / 2;
    const screen = z > top[4][0] && z < top[5][0];
    const rear = !cargo && z > top[1][0] && z < top[2][0];
    const side = z > end && z < top[5][0];
    const pillar = level < 2 && (abs(z - b) < 0.045 || abs(z - c) < 0.05);
    for (let k = 1; k < picks.length; k++) {
      const u = picks[k - 1], v = picks[k];
      let finish = f.paint;
      if (v <= 2) finish = f.well;
      else if (u === 8 && side) finish = pillar ? f.trim : f.glass;
      else if (u >= 10 && (screen || rear)) finish = f.screen;
      const p = rows[i - 1][u], q = rows[i - 1][v], r = rows[i][v], s = rows[i][u];
      for (const m of [1, -1]) {
        const at = ([x, y, z]) => [x * m, y, z];
        const [a, b, c, d] = [p, q, r, s].map(at);
        if (m > 0) add(finish, a, b, c, a, c, d);
        else add(finish, a, c, b, a, d, c);
      }
    }
  }
}

// A car of a few pixels: bonnet, windscreen and roof over four plain sides.
function speck(car, add) {
  const { half, top } = car;
  const [front, screen, roof, back] = [half - 0.03, top[5][0], top[4][0], 0.03 - half].map((z) => section(car, z));
  const sheet = ([x, y, z], [u, v, w], finish) => {
    add(finish, [x, y, z], [-u, v, w], [-x, y, z]);
    add(finish, [x, y, z], [u, v, w], [-u, v, w]);
  };
  sheet(roof[10], back[10], f.paint);
  sheet(screen[10], roof[10], f.screen);
  sheet(front[10], screen[10], f.paint);
  sheet(front[2], front[10], f.paint);
  sheet(back[10], back[2], f.paint);
  for (const m of [1, -1]) {
    const at = ([x, y, z]) => [x * m, y, z], a = at(front[2]), b = at(back[2]), c = at(back[10]), d = at(roof[10]);
    if (m > 0) add(f.paint, a, b, c, a, c, d);
    else add(f.paint, a, c, b, a, d, c);
  }
}

function wheels(car, level, add) {
  const { wheel } = levels[level];
  const R = car.radius, track = wheelTrack(car);
  // Outward offset from the wheel plane and radius. The dish is recessed
  // behind the rim edge and the shader cuts the spokes.
  const lathe = [
    [0.05, 0], [0.052, 0.2 * R], [0.034, 0.4 * R], [0.066, 0.67 * R], [0.084, 0.7 * R], [0.096, 0.78 * R],
    [0.098, 0.9 * R], [0.078, 0.99 * R], [-0.085, R], [-0.1, 0.9 * R],
  ];
  const cut = level === 0 ? lathe : level === 1 ? [0, 4, 6, 8].map((i) => lathe[i])
    : [[0.112, 0], [0.112, 0.7 * R], [0.112, R]];
  for (const side of [1, -1])
    for (const hub of [car.front, car.rear])
      for (let i = 1; i < cut.length; i++) {
        const [a, r] = cut[i - 1], [b, s] = cut[i];
        const finish = s <= 0.71 * R ? f.rim : f.rubber;
        for (let k = 0; k < wheel; k++) {
          const at = (o, r, k) => {
            const t = (2 * Math.PI * k) / wheel;
            return [side * (track + o), R + roadCar.hubLift + r * Math.cos(t), hub + r * Math.sin(t)];
          };
          const p = at(a, r, k), q = at(b, s, k), u = at(b, s, k + 1), v = at(a, r, k + 1);
          if (side > 0) add(finish, p, q, u, p, u, v);
          else add(finish, p, u, q, p, v, u);
        }
      }
}

// A box whose corners are drawn in by `round`, so its shading rolls over.
function block(add, finish, x, y, z, w, h, d, round = 0, sweep = 0) {
  const n = round ? 2 : 1;
  for (let axis = 0; axis < 3; axis++)
    for (const side of [-1, 1])
      for (let i = -n; i < n; i += 2)
        for (let j = -n; j < n; j += 2) {
          const at = (s, t) => {
            const p = [0, 0, 0];
            p[axis] = side; p[(axis + 1) % 3] = s / n; p[(axis + 2) % 3] = t / n;
            const k = 1 - round * (p.reduce((a, v) => a + v * v, 0) - 1);
            return [x + p[0] * k * w / 2, y + p[1] * k * h / 2, z + p[2] * k * d / 2 - sweep * abs(p[0] + 1) * Math.sign(x)];
          };
          const a = at(i, j), b = at(i + 2, j), c = at(i + 2, j + 2), e = at(i, j + 2);
          if (side > 0) add(finish, a, b, c, a, c, e);
          else add(finish, a, c, b, a, e, c);
        }
}
function fittings(car, level, add) {
  const { top, width: w, belt, cargo, rails } = car;
  const zm = top[5][0] - (cargo ? 0.36 : 0.44), y = belt[1] + (cargo ? 0.13 : 0.075);
  for (const m of [1, -1]) {
    const tall = cargo ? 0.23 : 0.125;
    if (level < 2) block(add, f.mirror, m * (w + 0.075), y, zm, 0.2, tall, 0.13, level ? 0 : 0.14);
    if (level < 2) block(add, f.trim, m * (w - 0.035), y - tall * 0.42, zm + 0.01, 0.13, 0.03, 0.07);
    if (level > 1) continue;
    const parts = level ? 2 : 5;
    // Every design carries the same parts. A plain roof keeps its rails
    // folded away inside the shell.
    const from = top[2][0] + 0.42, to = top[4][0] - 0.2;
    for (let i = 0; i < parts; i++) {
      const at = (k) => rails ? [m * (car.roof - 0.045), roofline(top, mix(from, to, k / parts)) - 0.028, mix(from, to, k / parts)] : [0, 0.7, 0];
      const [x, y, z] = at(i), [, q, e] = at(i + 1), h = rails ? 0.032 : 0, w = rails ? 0.013 : 0;
      const a = [x - w, y + h, z], b = [x + w, y + h, z], c = [x + w, q + h, e], d = [x - w, q + h, e];
      const low = ([x, y, z]) => [x, y - 2 * h, z];
      add(f.trim, a, d, c, a, c, b, a, low(a), low(d), a, low(d), d, b, c, low(c), b, low(c), low(b));
    }
  }
  block(add, f.sign, 0, top[3][1] + 0.075, 0.02, 0.5, 0.13, 0.17, level ? 0 : 0.06);
  if (level < 2) block(add, f.trim, 0, roofline(top, top[2][0] + 0.2) + 0.01, top[2][0] + 0.2, 0.012, 0.07, 0.11, 0.08);
}

// Normals and the finish travel in one exact Float32 integer: ten bits for
// each octahedral coordinate below four bits of finish.
export function packCorner(x, y, z, finish) {
  const s = abs(x) + abs(y) + abs(z) || 1;
  let u = x / s, v = z / s;
  if (y < 0) [u, v] = [(1 - abs(v)) * (u < 0 ? -1 : 1), (1 - abs(u)) * (v < 0 ? -1 : 1)];
  const q = (t) => Math.round((t * 0.5 + 0.5) * 1023);
  return finish * 1048576 + q(u) * 1024 + q(v);
}

export function carShape(car, level) {
  const position = [], finish = [];
  function add(kind, ...points) {
    for (const p of points) {
      position.push(...p);
      finish.push(kind);
    }
  }
  if (level > 3) speck(car, add);
  else shell(car, level, add);
  if (level > 3) {
    // Nothing else shows on a car of a few pixels.
  } else if (level < 3) {
    wheels(car, level, add);
    fittings(car, level, add);
  } else {
    // A taxi stays yellow on top.
    const y = car.top[3][1] + 0.13;
    add(f.sign, [-0.25, y, -0.07], [-0.25, y, 0.11], [0.25, y, 0.11], [-0.25, y, -0.07], [0.25, y, 0.11], [0.25, y, -0.07]);
  }
  let g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  g = toCreasedNormals(g, 0.88);
  return { position: g.attributes.position.array, normal: g.attributes.normal.array, finish };
}

// Every design shares one topology. The vertex shader picks a silhouette per
// instance, so a mixed street needs a single instanced draw at each level.
export function carModel(level = 0) {
  const g = new T.BufferGeometry();
  for (const [i, car] of carDesigns.entries()) {
    const { position, normal, finish } = carShape(car, level);
    const n = finish.length, corner = (k) => packCorner(...normal.subarray(k * 3, k * 3 + 3), finish[k]);
    if (!i) {
      g.setAttribute("position", new T.BufferAttribute(new Float32Array(position), 3));
      g.setAttribute("corner", new T.BufferAttribute(Float32Array.from({ length: n }, (_, k) => corner(k)), 1));
      continue;
    }
    const data = new Float32Array(n * 4);
    for (let k = 0; k < n; k++) {
      data.set(position.subarray(k * 3, k * 3 + 3), k * 4);
      data[k * 4 + 3] = corner(k);
    }
    g.setAttribute("design" + i, new T.BufferAttribute(data, 4));
  }
  return g;
}

export const carLevels = () => ({ near: carModel(0), mid: carModel(1), far: carModel(2), speck: carModel(3) });
