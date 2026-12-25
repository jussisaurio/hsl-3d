import { Batch } from "./harbor-meshes.js";
import { meshSphere } from "./mesh-sphere.js";

// Everything along the water that is not a surveyed quay: bare rock, rubble
// banks, plain walls, breakwaters, the fortress, sea marks and yard cranes.
// shore.json holds mapped lines. Heights and stone shapes are illustrative.
export const paint = { rock: 200, red: 240, green: 241, yellow: 242, black: 243, flash: 244, steel: 245, warning: 246, rust: 247, white: 248, wall: 249, coping: 250 };
const cellSize = 960;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function hash(i, j) {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
// Smooth value noise in -.5 to .5. Opposite shores of a skerry sample the
// same field, so their slopes meet in the middle without a step.
function noise(x, z) {
  const i = Math.floor(x), j = Math.floor(z);
  const u = (x - i) * (x - i) * (3 - 2 * (x - i)), v = (z - j) * (z - j) * (3 - 2 * (z - j));
  return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v) - 0.5;
}

function unpack(flat) {
  const out = [];
  let x = 0, z = 0;
  for (let i = 0; i < flat.length; i += 2) out.push([(x += flat[i]) / 10, (z += flat[i + 1]) / 10]);
  return out;
}
const points = (flat) => Array.from({ length: flat.length / 2 }, (_, i) => [flat[2 * i] / 10, flat[2 * i + 1] / 10]);

// Unit direction to the sea at every point of a line.
function seaward(line, closed) {
  const n = line.length;
  return line.map((p, i) => {
    const a = line[closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = line[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(a[1] - b[1]) / d, (b[0] - a[0]) / d];
  });
}

// Cross-sections, each a distance from the shoreline and a height over the
// local ground. Positive distances run inland.
const sections = {
  rock(depth, x, z, s, k) {
    const broad = noise(x / 17, z / 17), lump = noise(x / 5.3 + 9, z / 5.3);
    if (k === 0) return -0.75;
    if (k === 1) return -0.16 + 0.95 * broad + 0.55 * lump;
    const rise = [0, 0, 0.42, 1, 0.8, -0.3][k];
    return k === 5 ? -0.25 : Math.max(0.05, rise * (0.62 + 1.25 * broad + 0.6 * lump) + 0.04 * Math.min(depth, 9) * rise);
  },
  skerry(depth, x, z, s, k) {
    const broad = noise(x / 17, z / 17), lump = noise(x / 5.3 + 9, z / 5.3);
    if (k === 0) return -0.75;
    if (k === 1) return -0.2 + 0.95 * broad + 0.55 * lump;
    const rise = 1 - Math.exp(-(s + 1.5) / 4.5);
    return Math.max(0.05, rise * (1.15 + 1.7 * broad + 0.7 * lump));
  },
  rubble(depth, x, z, s, k) {
    const lump = noise(x / 2.7, z / 2.7);
    return [-0.7, 0.05 + 0.6 * lump, 0.42 + 0.5 * lump, -0.12][k];
  },
};
const spread = {
  rock: (d) => [-4.6, -1.7, 0.1, 0.2 * d + 0.4, 0.55 * d, d],
  skerry: (d) => [-4.6, -1.7, 0.1, 0.18 * d + 0.4, 0.5 * d, d],
  rubble: (d) => [-2.7, -1.1, 0.6, Math.max(1.6, d)],
};

// A strip of stone along the shore. It keeps every vertex once, with smooth
// normals, and draws fewer of them from far away.
class Strip {
  constructor() {
    this.xyz = [];
    this.tilt = [];
    this.finish = [];
    this.near = [];
    this.treads = [];
    this.far = [];
  }
  vertex(x, y, z, nx, nz, wet) {
    this.xyz.push(x, y, z);
    this.tilt.push(Math.round(nx * 127), Math.round(nz * 127));
    this.finish.push(paint.rock + clamp(Math.round((wet + 0.3) / 0.06), 0, 39));
  }
  grid(rows, from, to, wide, coarse) {
    const base = this.finish.length, n = to - from + 1;
    for (let i = from; i <= to; i++)
      for (const v of rows[i % rows.length]) this.vertex(...v);
    const lattice = (out, along, across) => {
      for (let i = 1; i < along.length; i++)
        for (let j = 1; j < across.length; j++) {
          const a = base + along[i - 1] * wide + across[j - 1], b = base + along[i] * wide + across[j - 1];
          const c = base + along[i] * wide + across[j], d = base + along[i - 1] * wide + across[j];
          out.push(a, b, c, a, c, d);
        }
    };
    const every = Array.from({ length: n }, (_, i) => i), all = Array.from({ length: wide }, (_, i) => i);
    const start = this.near.length;
    lattice(this.near, every, all);
    this.treads.push(start, this.near.length);
    lattice(this.far, every.filter((i) => i % 4 === 0 || i === n - 1), coarse);
  }
  pack() {
    const big = this.finish.length > 65535, Index = big ? Uint32Array : Uint16Array;
    const xyz = Float32Array.from(this.xyz);
    return {
      xyz, uv: Int8Array.from(this.tilt), finish: Uint8Array.from(this.finish),
      index: Index.from(this.near), far: Index.from(this.far), treads: this.treads, bounds: meshSphere(xyz, 3),
    };
  }
}

// Smooth normals over a grid of stations and rows, open or closed.
function shade(grid, closed, seaLevel) {
  const n = grid.length, wide = grid[0].length;
  return grid.map((row, i) => row.map((p, j) => {
    const a = grid[closed ? (i + n - 1) % n : Math.max(0, i - 1)][j], b = grid[closed ? (i + 1) % n : Math.min(n - 1, i + 1)][j];
    const c = row[Math.max(0, j - 1)], d = row[Math.min(wide - 1, j + 1)];
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - c[0], vy = d[1] - c[1], vz = d[2] - c[2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    const l = Math.hypot(x, y, z) * (y < 0 ? -1 : 1) || 1;
    return [p[0], p[1], p[2], x / l, z / l, p[1] - seaLevel[i]];
  }));
}

function boulder(strip, x, y, z, r, seed, sea) {
  const base = strip.finish.length, turn = 6.28 * hash(seed, 3), n = 6;
  const tall = r * (0.55 + 0.4 * hash(seed, 5)), long = 1 + 0.5 * hash(seed, 7);
  const put = (a, s, h, up) => {
    const wide = r * s * (0.82 + 0.36 * hash(seed, Math.round(a * 9) + Math.round(h * 40)));
    const px = Math.cos(a) * wide * long, pz = Math.sin(a) * wide;
    const c = Math.cos(turn), q = Math.sin(turn), side = Math.sqrt(1 - up * up);
    strip.vertex(x + px * c - pz * q, y + h, z + px * q + pz * c,
      side * (Math.cos(a) * c - Math.sin(a) * q), side * (Math.cos(a) * q + Math.sin(a) * c), y + h - sea);
  };
  for (let i = 0; i < n; i++) put((6.2832 * i) / n, 1, -0.3 * r, 0.05);
  for (let i = 0; i < n; i++) put((6.2832 * (i + 0.5)) / n, 0.82, tall * 0.62, 0.5);
  put(0, 0.12, tall, 1);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    strip.near.push(base + i, base + j, base + n + i, base + j, base + n + j, base + n + i, base + n + i, base + n + j, base + 2 * n);
  }
}

const shapes = ["rock", "wall", "rubble"];
const steps = 64;

export function* shoreMeshes(data, heightAt) {
  const cells = new Map();
  const cell = (x, z) => {
    const key = Math.floor(x / cellSize) + ":" + Math.floor(z / cellSize);
    if (!cells.has(key)) cells.set(key, { rock: new Strip(), stones: new Strip(), stone: new Masonry(heightAt), fine: new Masonry(heightAt) });
    return cells.get(key);
  };
  function lay(line, closed, name, depth, level) {
    const out = seaward(line, closed), sea = [];
    const grid = line.map(([x, z], i) => {
      const ground = level ?? heightAt(x, z);
      sea.push(ground);
      return spread[name](depth[i]).map((s, k) => {
        // Rows wander a little, or their edges read as contour lines.
        const wander = k === 0 || s > 6 ? 0 : 0.9 * noise(x / 6.1 + 31 * k, z / 6.1);
        const px = x - out[i][0] * (s + wander), pz = z - out[i][1] * (s + wander);
        const under = level ?? (s < 0 ? Math.min(ground, heightAt(px, pz) + 0.1) : heightAt(px, pz));
        return [px, under + sections[name](depth[i], px, pz, s, k), pz];
      });
    });
    const rows = shade(grid, closed, sea), wide = grid[0].length, end = closed ? line.length : line.length - 1;
    const coarse = name === "rubble" ? [0, 2, 3] : [0, 1, 3, 5];
    for (let i = 0; i < end; i += steps)
      cell(...line[i]).rock.grid(rows, i, Math.min(end, i + steps), wide, coarse);
    return sea;
  }
  for (const [kind, island, closed, flat, reach] of data.runs) {
    const line = unpack(flat), depth = reach.map((d) => d / 10);
    if (shapes[kind] === "wall") {
      embank(cell, line, heightAt);
      yield;
      continue;
    }
    const name = island ? "skerry" : shapes[kind];
    const sea = lay(line, !!closed, name, depth), out = seaward(line, !!closed);
    line.forEach(([x, z], i) => {
      // Loose stones: thick on a rubble bank, now and then on bare rock.
      const seed = Math.round(x * 10) * 31 + Math.round(z * 10);
      const count = hash(seed, 1) < (name === "rubble" ? 0.62 : 0.22) ? 1 : 0;
      for (let k = 0; k < count; k++) {
        const s = mix(-1.9, name === "rubble" ? 1.2 : 0.6, hash(seed, 11 + k)), t = 3 * (hash(seed, 21 + k) - 0.5);
        const px = x - out[i][0] * s - out[i][1] * t, pz = z - out[i][1] * s + out[i][0] * t;
        const r = mix(0.35, name === "rubble" ? 0.85 : 1.15, hash(seed, 41 + k) ** 2);
        boulder(cell(x, z).stones, px, heightAt(px, pz) + (s < 0 ? -0.12 : 0.1), pz, r, seed + k, sea[i]);
      }
    });
    yield;
  }
  for (const flat of data.moles) {
    const line = points(flat), closed = line.length > 3 && Math.hypot(line[0][0] - line.at(-1)[0], line[0][1] - line.at(-1)[1]) < 0.3;
    // A mound of blasted rock stands clear of the water on both sides.
    const back = [...line.slice(1, closed ? undefined : -1)].reverse();
    if (closed) lay(line.slice(0, -1), true, "rubble", line.slice(1).map(() => 2), 0.25);
    else if (line.length > 1) mound(cell, line);
    for (const [i, [x, z]] of [...line, ...back].entries()) {
      const seed = Math.round(x * 10) * 17 + Math.round(z * 10) + i * 7;
      boulder(cell(x, z).stones, x + 4 * (hash(seed, 1) - 0.5), 0.25, z + 4 * (hash(seed, 2) - 0.5), mix(0.5, 1.2, hash(seed, 3)), seed, 0);
    }
    yield;
  }
  for (const flat of data.fort) {
    rampart(cell, points(flat), heightAt);
    yield;
  }
  for (const mark of data.marks) seaMark(cell, mark);
  const yard = data.cranes.map((c) => [c[0] / 10, c[1] / 10]);
  for (const c of yard) crane(cell(...c).stone, c, yard, heightAt);
  yield;
  for (const { rock, stones, stone, fine } of cells.values()) {
    if (rock.near.length) yield { ...rock.pack(), reach: 3600 };
    if (stones.near.length) yield { ...stones.pack(), reach: 240 };
    if (stone.vertex) yield { ...stone.pack(), reach: 3600 };
    if (fine.vertex) yield { ...fine.pack(), reach: 700 };
    yield;
  }
}

function mound(cell, line) {
  const out = seaward(line, false);
  const grid = line.map(([x, z], i) => [-3.6, -1.7, 0, 1.7, 3.6].map((s, k) => {
    const lump = noise(x / 2.3 + s, z / 2.3);
    const end = i === 0 || i === line.length - 1 ? 0.45 : 1;
    return [x - out[i][0] * s * end, [-0.8, 0.55, 1.15, 0.55, -0.8][k] * (end < 1 ? 0.3 : 1) + 0.7 * lump * (k % 4 ? 1 : 0), z - out[i][1] * s * end];
  }));
  const rows = shade(grid, false, line.map(() => 0));
  for (let i = 0; i < line.length - 1; i += steps)
    cell(...line[i]).rock.grid(rows, i, Math.min(line.length - 1, i + steps), 5, [0, 2, 4]);
}

// Grows with the features in its cell, unlike the counted quay batches.
export class Masonry {
  constructor(heightAt) {
    this.ground = ([x, z]) => heightAt(x, z);
    this.vertex = 0;
    this.points = [];
    this.st = [];
    this.kinds = [];
    this.corners = [];
    this.treads = [];
  }
  // The last quad can be stood on.
  tread() {
    this.treads.push(this.corners.length - 6, this.corners.length);
  }
  put(p, u, v, k) {
    this.vertex++;
    this.points.push(p[0], p[1], p[2]);
    this.st.push(u, v);
    this.kinds.push(k);
  }
  triangle(a, b, c, k, uv) {
    const i = this.vertex;
    this.corners.push(i, i + 1, i + 2);
    this.put(a, uv[0], uv[1], k);
    this.put(b, uv[2], uv[3], k);
    this.put(c, uv[4], uv[5], k);
  }
  quad(a, b, c, d, k, u = 0, v = 1, h = 1, foot = 0) {
    const i = this.vertex;
    this.corners.push(i, i + 1, i + 2, i + 2, i + 3, i);
    this.put(a, u, foot, k);
    this.put(b, v, foot, k);
    this.put(c, v, h, k);
    this.put(d, u, h, k);
  }
  // A square beam between two points.
  beam(a, b, r, k) {
    const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d);
    const flat = Math.hypot(d[0], d[2]) / l;
    const u = flat > 0.05 ? [-d[2] / (l * flat), 0, d[0] / (l * flat)] : [1, 0, 0];
    const v = [(d[1] * u[2] - d[2] * u[1]) / l, (d[2] * u[0] - d[0] * u[2]) / l, (d[0] * u[1] - d[1] * u[0]) / l];
    const at = (p, i, j) => p.map((w, q) => w + r * (i * u[q] + j * v[q]));
    const ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) {
      const [p, q] = [ring[i], ring[(i + 1) % 4]];
      this.quad(at(a, ...p), at(a, ...q), at(b, ...q), at(b, ...p), k);
    }
  }
  box([x, y, z], w, h, l, turn, k) {
    const c = Math.cos(turn), s = Math.sin(turn);
    const at = (i, j, m) => [x + (i * w * c - m * l * s) / 2, y + j * h, z + (i * w * s + m * l * c) / 2];
    const ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) {
      const [p, q] = [ring[i], ring[(i + 1) % 4]];
      this.quad(at(p[0], 0, p[1]), at(q[0], 0, q[1]), at(q[0], 1, q[1]), at(p[0], 1, p[1]), k);
    }
    this.quad(at(-1, 1, -1), at(1, 1, -1), at(1, 1, 1), at(-1, 1, 1), k);
  }
  pack() {
    const xyz = Float32Array.from(this.points);
    return {
      xyz, uv: Float32Array.from(this.st), finish: Uint8Array.from(this.kinds),
      index: (this.vertex > 65535 ? Uint32Array : Uint16Array).from(this.corners), treads: this.treads, bounds: meshSphere(xyz, 3),
    };
  }
}
Masonry.prototype.post = Batch.prototype.post;

// A line cut into short pieces, with the mitred side offsets of its corners.
function pieces(line, size) {
  const fine = [line[0]];
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / size) || 1;
    for (let j = 1; j <= n; j++) fine.push([mix(a[0], b[0], j / n), mix(a[1], b[1], j / n)]);
  }
  const closed = fine.length > 3 && Math.hypot(fine[0][0] - fine.at(-1)[0], fine[0][1] - fine.at(-1)[1]) < 0.05;
  const out = seaward(fine, false);
  if (closed) out[0] = out[out.length - 1] = seaward([fine.at(-2), fine[0], fine[1]], false)[1];
  return { fine, at: (i, s) => [fine[i][0] + out[i][0] * s, fine[i][1] + out[i][1] * s] };
}
const up = (p, y) => [p[0], y, p[1]];

// Harbour edges without a survey: a plain stone face under a narrow coping.
function embank(cell, line, heightAt) {
  const { fine, at } = pieces(line, 9);
  const top = (i) => Math.max(0.8, heightAt(...fine[i]) + 0.16, heightAt(...at(i, -0.6)) + 0.1);
  let l = 0;
  for (let i = 1; i < fine.length; i++) {
    const m = cell(...fine[i - 1]).stone, d = Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]);
    const [a, b] = [i - 1, i], h = top(a), g = top(b);
    m.quad(up(at(a, 1.2), -0.2), up(at(b, 1.2), -0.2), up(at(b, 1.2), g), up(at(a, 1.2), h), paint.wall, l, l + d, h + 0.2);
    m.quad(up(at(a, 1.2), h), up(at(b, 1.2), g), up(at(b, 0.3), g), up(at(a, 0.3), h), paint.coping, l, l + d);
    m.tread();
    m.quad(up(at(a, 0.3), h), up(at(b, 0.3), g), up(at(b, -1.5), heightAt(...at(b, -1.5)) - 0.05), up(at(a, -1.5), heightAt(...at(a, -1.5)) - 0.05), paint.coping, l, l + d);
    m.tread();
    l += d;
  }
}

// Fortress walls. The map gives their line, the terrain on either side their
// height. They lean back a little and carry turf behind the parapet.
function rampart(cell, line, heightAt) {
  const { fine, at } = pieces(line, 7);
  const side = (i, s) => heightAt(...at(i, s));
  const span = fine.map((_, i) => {
    const right = Math.min(side(i, 4), side(i, 9)), left = Math.min(side(i, -4), side(i, -9));
    return [Math.min(right, left, side(i, 0)), Math.max(right, left, side(i, 0))];
  });
  // Courses stay level over a stretch of wall, whatever the ground does.
  const crest = span.map((_, i) => {
    const near = span.slice(Math.max(0, i - 3), i + 4);
    return Math.max(...near.map((s) => s[1])) + 0.9;
  });
  let l = 0;
  for (let i = 1; i < fine.length; i++) {
    const m = cell(...fine[i - 1]).stone, d = Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]);
    const [a, b] = [i - 1, i], low = [span[a][0] - 0.4, span[b][0] - 0.4], high = [crest[a], crest[b]];
    for (const s of [1, -1])
      m.quad(up(at(a, s * 0.95), low[0]), up(at(b, s * 0.95), low[1]), up(at(b, s * 0.6), high[1]), up(at(a, s * 0.6), high[0]), paint.wall, l, l + d, high[0] - low[0]);
    m.quad(up(at(a, 0.6), high[0]), up(at(b, 0.6), high[1]), up(at(b, -0.6), high[1]), up(at(a, -0.6), high[0]), paint.coping, l, l + d);
    for (const [j, end] of [[a, i === 1], [b, i === fine.length - 1]])
      if (end) m.quad(up(at(j, 0.95), low[j - a]), up(at(j, -0.95), low[j - a]), up(at(j, -0.6), high[j - a]), up(at(j, 0.6), high[j - a]), paint.wall, 0, 1.9, high[j - a] - low[j - a]);
    l += d;
  }
}

// Spar buoys and beacons at their charted places, in the colours of region A.
function seaMark(cell, [x, z, code, fixed, lit]) {
  const m = cell(x / 10, z / 10).stone, p = [x / 10, z / 10];
  const { red, green, yellow, black } = paint;
  const bands = [[red], [green], [yellow, black], [black, yellow, black], [black, yellow], [yellow, black, yellow], [yellow]][code] ?? [red];
  const r = fixed ? 0.2 : 0.24, tall = fixed ? 4.6 : 3.1, base = fixed ? -0.6 : -0.5;
  if (fixed) m.post(p, 0, [[1.5, -0.6], [1.2, 0.85, paint.coping], [0, 0.95, paint.coping]]);
  const rows = [[r, base]];
  bands.forEach((k, i) => {
    const top = base + ((tall - base) * (i + 1)) / bands.length;
    if (i) rows.push([r * 1.02, rows.at(-1)[1] + 0.01, k]);
    rows.push([r * mix(1, 0.7, (i + 1) / bands.length), top, k]);
  });
  // Two cones tell the quarter: up, base to base, down, point to point.
  const cones = { 2: "uu", 3: "ud", 4: "dd", 5: "du" }[code];
  if (cones) for (const c of [...cones].reverse()) {
    const y = rows.at(-1)[1] + 0.08;
    rows.push([0.05, y, black], ...(c === "u" ? [[0.34, y + 0.02, black], [0.03, y + 0.5, black]] : [[0.05, y + 0.02, black], [0.34, y + 0.5, black], [0.03, y + 0.52, black]]));
  }
  rows.push([0, rows.at(-1)[1] + 0.02, rows.at(-1)[2]]);
  m.post(p, 0, rows);
  if (lit) {
    const y = rows.at(-1)[1];
    m.post(p, y, [[0.16, 0], [0.16, 0.3, paint.flash], [0, 0.36, paint.flash]]);
  }
}

// A travelling yard crane: portal, slewing house, lattice jib.
function crane(m, [x, z], yard, heightAt) {
  const near = yard.filter((c) => c[0] !== x || c[1] !== z)
    .sort((a, b) => Math.hypot(a[0] - x, a[1] - z) - Math.hypot(b[0] - x, b[1] - z))[0];
  const track = near && Math.hypot(near[0] - x, near[1] - z) < 120 ? Math.atan2(near[1] - z, near[0] - x) : 0.9;
  const y = heightAt(x, z), { steel, rust, warning, white } = paint;
  const c = Math.cos(track), s = Math.sin(track);
  const at = (i, h, j) => [x + i * c - j * s, y + h, z + i * s + j * c];
  for (const i of [-4, 4]) {
    for (const j of [-4, 4]) {
      m.beam(at(i, 0.2, j), at(i * 0.42, 13, j * 0.42), 0.36, steel);
      m.box(at(i, 0, j), 2.2, 0.9, 0.9, track, rust);
    }
    m.beam(at(i, 1.3, -4), at(i, 1.3, 4), 0.24, steel);
    m.beam(at(-4, 1.3, i), at(4, 1.3, i), 0.24, steel);
    m.beam(at(i * 0.72, 7, -2.9), at(i * 0.72, 7, 2.9), 0.18, steel);
    m.beam(at(-2.9, 7, i * 0.72), at(2.9, 7, i * 0.72), 0.18, steel);
  }
  m.box(at(0, 13, 0), 4.6, 0.8, 4.6, track, steel);
  // Laid up along the quay, with the jib at rest.
  const slew = track + 0.5 + 2.2 * hash(Math.round(x), Math.round(z)), co = Math.cos(slew), si = Math.sin(slew);
  const on = (i, h, j) => [x + i * co - j * si, y + h, z + i * si + j * co];
  m.box(on(-1.6, 13.8, 0), 7, 3.6, 3.8, slew, white);
  m.box(on(2.8, 13.8, 1.1), 1.8, 2.6, 1.5, slew, paint.black);
  m.box(on(-6, 13.6, 0), 2.4, 2.6, 3.4, slew, rust);
  const tip = on(23, 33, 0), root = 15.2, top = on(-1.5, 24, 0);
  for (const j of [-1, 1]) {
    m.beam(on(2, root, j * 1.3), tip, 0.17, steel);
    m.beam(on(1.6, root + 1.9, j * 1.1), tip, 0.12, steel);
    m.beam(on(-3.5, 17.2, j * 1.4), top, 0.16, steel);
    m.beam(on(1.6, 17.2, j * 1.4), top, 0.16, steel);
    for (let i = 0; i < 8; i++) {
      const p = i / 8, q = (i + 1) / 8, e = (t, h, w) => on(mix(2, 23, t), mix(root + h, 33, t), j * mix(w, 0, t));
      m.beam(e(p, 0, 1.3), e(q, 1.9, 1.1), 0.07, steel);
    }
  }
  m.beam(top, tip, 0.05, paint.black);
  m.beam(top, on(-6.4, 16.2, 0), 0.08, paint.black);
  m.beam(tip, on(23, 9, 0), 0.05, paint.black);
  m.box(on(23, 8, 0), 0.7, 1.1, 0.7, slew, paint.yellow);
  m.box(tip, 0.5, 0.5, 0.5, slew, warning);
}
