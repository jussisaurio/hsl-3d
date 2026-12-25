import { strip, stripType, stripWidth, vertexStride } from "./street-strips.js";

// Where a plough leaves snow along the kerbs of a tile. The worker of the tile finds
// it in the street mesh, so that the page need not keep the mesh for it.
const cell = 8, spacing = 0.8;

const hash = (x, z) => {
  const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return s - Math.floor(s);
};
export function drift(x, z) {
  const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j;
  const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  const top = hash(i, j) * (1 - u) + hash(i + 1, j) * u;
  return top * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
}
const ease = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// Metres of snow at a kerb. Gateways and corners are dug out.
export function bankHeight(x, z) {
  return ease(0.2, 0.56, drift(x / 9 + 40, z / 9)) * (0.11 + 0.21 * drift(x / 5.3, z / 5.3) + 0.12 * drift(x * 0.6, z * 0.6));
}

// What is driven on, and where people cross. Paint lies on the carriageway.
const crossings = new Set([strip.zebra, strip.tactile]);
// Nobody ploughs snow onto a sign that drivers have to read.
const keptClear = new Set([...crossings, strip.speed30]);
const driven = new Set([strip.road, strip.junction, strip.tram, strip.exposedTram, strip.railway, strip.terminal,
  strip.line, strip.hatch, strip.border, strip.speed30, ...crossings]);
// Metres from the axis of a mapped kerb strip to its stone.
const stone = 4;

// Every kerb of a street mesh that a plough can push snow against, as rows of
// six: x, z, height of the ground, direction to the pavement, snow.
// Wider asphalt that lies over a road hides its edge, and then the edge of
// that asphalt is the kerb.
export function kerbRows(corners, index) {
  // Each corner has its place, then its lane.
  const X = (v) => corners[v * vertexStride], Y = (v) => corners[v * vertexStride + 1], Z = (v) => corners[v * vertexStride + 2];
  const U = (v) => corners[v * vertexStride + 3];
  const grid = new Map(), segments = [];
  const cover = (v, kind) => {
    const t = [X(v[0]), Z(v[0]), X(v[1]), Z(v[1]), X(v[2]), Z(v[2]), keptClear.has(kind), kind === strip.road];
    const [x0, z0, x1, z1, x2, z2] = t;
    for (let i = Math.floor(Math.min(x0, x1, x2) / cell); i <= Math.max(x0, x1, x2) / cell; i++)
      for (let j = Math.floor(Math.min(z0, z1, z2) / cell); j <= Math.max(z0, z1, z2) / cell; j++) {
        const key = i * 4096 + j, list = grid.get(key);
        if (list) list.push(t); else grid.set(key, [t]);
      }
  };
  // Every kerb is directed so that the pavement lies on its left.
  const kerb = (a, b, x, z, kind) => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (length < 0.02) return;
    const inner = (x - a[0]) * (b[1] - a[1]) - (z - a[1]) * (b[0] - a[0]) > 0;
    segments.push(inner ? { a: b, b: a, kind, length } : { a, b, kind, length });
  };
  const at = (v) => [X(v), Z(v), Y(v)];
  for (let i = 0; i < index.length; i += 3) {
    const v = [index[i], index[i + 1], index[i + 2]];
    const code = corners[v[0] * vertexStride + 5], kind = stripType(code), half = stripWidth(code);
    if (driven.has(kind)) cover(v, kind);
    if (kind === strip.kerb) {
      // The stone runs inside the strip, where the lane coordinate is four.
      const cut = [], low = [];
      for (let k = 0; k < 3; k++) {
        const a = v[k], b = v[(k + 1) % 3], u = U(a) - stone, w = U(b) - stone;
        if (u < 0) low.push(a);
        if (u < 0 === w < 0) continue;
        const p = at(a), q = at(b), t = u / (u - w);
        cut.push(p.map((c, e) => c + (q[e] - c) * t));
      }
      if (cut.length === 2) kerb(...cut, X(low[0]), Z(low[0]), kind);
      continue;
    }
    // Yards and service lanes are too narrow for banks.
    if ((kind !== strip.road && kind !== strip.junction) || half < 3) continue;
    for (let k = 0; k < 3; k++) {
      const a = v[k], b = v[(k + 1) % 3], c = v[(k + 2) % 3], u = U(a), w = U(b);
      // Only the two sides. Asphalt that goes on past a kerb has other widths.
      if (Math.abs(half - Math.abs(u)) > 0.02 || Math.abs(half - Math.abs(w)) > 0.02 || u * w < 0) continue;
      kerb(at(a), at(b), X(c), Z(c), kind);
    }
  }
  // Whether a point lies on a surface: any driven one, a crossing or a road.
  const inside = (x, z, which) => {
    const list = grid.get(Math.floor(x / cell) * 4096 + Math.floor(z / cell));
    if (list) for (const t of list) {
      if (which && !t[which]) continue;
      const [x0, z0, x1, z1, x2, z2] = t;
      const a = (x1 - x0) * (z - z0) - (z1 - z0) * (x - x0);
      const b = (x2 - x1) * (z - z1) - (z2 - z1) * (x - x1);
      const c = (x0 - x2) * (z - z2) - (z0 - z2) * (x - x2);
      if ((a >= 0 && b >= 0 && c >= 0) || (a <= 0 && b <= 0 && c <= 0)) return true;
    }
    return false;
  };
  const clear = 6, road = 7;
  const chains = join(segments);
  // Kerbs of roads come first. A mapped kerb beside one of them is the same.
  const taken = new Set(), spot = (x, z) => Math.round(x) * 4096 + Math.round(z);
  const runs = [];
  for (const { points, kind, closed } of chains.sort((a, b) => (a.kind === strip.kerb) - (b.kind === strip.kerb))) {
    const rows = resample(points);
    // The map has kerbs of a metre around steps and gratings.
    if (rows.length * spacing < 7) continue;
    const isFree = ([x, z, , nx, nz]) => {
      const on = (d, which) => inside(x + nx * d, z + nz * d, which);
      if (on(0.55) || on(1.4) || on(2.2)) return false;
      for (const d of [0, 0.9, 1.7, -0.45, -0.9, -1.7]) if (on(d, clear)) return false;
      if (kind === strip.junction && on(-0.3, road)) return false;
      if (kind !== strip.kerb) return true;
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (taken.has(spot(x + i, z + j))) return false;
      return true;
    };
    const free = [];
    for (const row of rows) {
      free.push(isFree(row));
    }
    if (kind !== strip.kerb) rows.forEach(([x, z], i) => { if (free[i]) taken.add(spot(x, z)); });
    // Metres to the closest gap, so that a bank runs out before it.
    const gap = free.map((ok, i) => ok ? (closed ? Infinity : Math.min(i, rows.length - 1 - i) * spacing) : 0);
    for (let i = 1; i < gap.length; i++) gap[i] = Math.min(gap[i], gap[i - 1] + spacing);
    for (let i = gap.length - 2; i >= 0; i--) gap[i] = Math.min(gap[i], gap[i + 1] + spacing);
    let run = null;
    for (const [i, row] of rows.entries()) {
      const h = gap[i] > 0 ? bankHeight(row[0], row[1]) * ease(0.3, 4.2, gap[i]) : 0;
      row.push(h > 0.012 ? h : 0);
      if (row[5] && !run) runs.push(run = i ? [rows[i - 1]] : []);
      run?.push(row);
      if (!row[5]) run = null;
    }
  }
  const packed = [];
  for (const run of runs) {
    if (run.length < 4) continue;
    packed.push(Float32Array.from(run.flat()));
  }
  return packed;
}

// All of them packed for the page, ten bytes a row instead of 24: place to two
// centimetres, height to one, direction, millimetres of snow. A tile of the inner
// city has 40,000 rows. `x` and `z` are the corner of the tile.
const lanes = 5, grain = 0.02, beyond = 40, deepest = 100, turn = 65536 / (2 * Math.PI);
export function packKerbs(runs, x, z) {
  const starts = [0];
  for (const run of runs) starts.push(starts.at(-1) + run.length / 6);
  const rows = new Uint16Array(starts.at(-1) * lanes);
  let o = 0;
  for (const run of runs) for (let i = 0; i < run.length; i += 6, o += lanes) {
    rows[o] = Math.round((run[i] + beyond) / grain);
    rows[o + 1] = Math.round((run[i + 1] + beyond) / grain);
    rows[o + 2] = Math.round((run[i + 2] + deepest) * 100);
    rows[o + 3] = Math.round(Math.atan2(run[i + 4], run[i + 3]) * turn) & 65535;
    rows[o + 4] = Math.round(run[i + 5] * 1000);
  }
  return { rows, starts: Uint32Array.from(starts), x: x - beyond, z: z - beyond };
}
export const kerbX = ({ rows, x }, row) => rows[row * lanes] * grain + x;
export const kerbZ = ({ rows, z }, row) => rows[row * lanes + 1] * grain + z;
// Rows of one run as kerbRows() makes them, in metres of the city.
export function unpackKerb(kerbs, from, to) {
  const run = new Float32Array((to - from) * 6), { rows } = kerbs;
  for (let row = from, i = 0; row < to; row++, i += 6) {
    const o = row * lanes, angle = rows[o + 3] / turn;
    run[i] = kerbX(kerbs, row);
    run[i + 1] = kerbZ(kerbs, row);
    run[i + 2] = rows[o + 2] / 100 - deepest;
    run[i + 3] = Math.cos(angle);
    run[i + 4] = Math.sin(angle);
    run[i + 5] = rows[o + 4] / 1000;
  }
  return run;
}

// Kerb pieces that share an end, as lines. The terrain cuts a kerb into many.
function join(segments) {
  const from = new Map(), into = new Set(), chains = [];
  const key = ([x, z]) => Math.round(x * 25) * 131072 + Math.round(z * 25);
  for (const [i, s] of segments.entries()) {
    if (!from.has(key(s.a))) from.set(key(s.a), s);
  }
  for (const s of from.values()) {
    if (key(s.a) !== key(s.b)) into.add(key(s.b));
  }
  const used = new Set();
  const walk = (s) => {
    const { kind, a } = s, points = [a];
    while (s && !used.has(s) && s.kind === kind) {
      used.add(s);
      points.push(s.b);
      s = from.get(key(s.b));
    }
    if (points.length > 1) chains.push({ points, kind, closed: used.has(s) && key(points[0]) === key(points.at(-1)) });
  };
  for (const [k, s] of from) {
    if (!into.has(k)) walk(s);
  }
  for (const s of from.values()) {
    if (!used.has(s)) walk(s);
  }
  return chains;
}
// Even steps along a line, with the direction to its left.
function resample(points) {
  const rows = [];
  let rest = 0;
  for (let i = 1; i < points.length; i++) {
    const [ax, az, ay] = points[i - 1], [bx, bz, by] = points[i], length = Math.hypot(bx - ax, bz - az);
    for (; rest <= length && length; rest += spacing) {
      const t = rest / length;
      rows.push([ax + (bx - ax) * t, az + (bz - az) * t, ay + (by - ay) * t]);
    }
    rest -= length;
  }
  rows.forEach((row, i) => {
    const p = rows[Math.max(0, i - 2)], q = rows[Math.min(rows.length - 1, i + 2)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    row.push((q[1] - p[1]) / l, (p[0] - q[0]) / l);
  });
  return rows;
}

