import earcut from "earcut";
import { spans, woodenBridge } from "./bridge-model.js";
import { meshSphere } from "./mesh-sphere.js";

const length = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const up = (a, h) => [a[0], h, a[1]];

// Count only topology. Repeated post segments have eight sides or four, and each
// one uses unit UVs regardless of its world position or ground height.
class Layout {
  vertices = 0;
  corners = 0;
  unit = true;
  ground() { return 0; }
  tread() {}
  triangle(a, b, c, k, uv) {
    this.vertices += 3;
    this.corners += 3;
    if (this.unit) this.unit = uv.every(x => Object.is(x, 0) || x === 1);
  }
  quad(a, b, c, d, k, u = 0, v = 1, h = 1) {
    this.vertices += 4;
    this.corners += 6;
    if (!Object.is(u, 0) || v !== 1 || h !== 1) this.unit = false;
  }
  course() {
    this.vertices += 4;
    this.corners += 6;
    this.unit = false;
  }
  post(p, y, profile, step = 1) {
    for (let j = 1; j < profile.length; j++) {
      const cap = profile[j][0] === 0;
      this.vertices += (cap ? 24 : 32) / step;
      this.corners += (cap ? 24 : 48) / step;
    }
  }
}

const directions = Array.from({ length: 9 }, (_, i) => {
  const angle = (i * Math.PI) / 4;
  return [Math.cos(angle), Math.sin(angle)];
});
const capUV = [0, 0, 1, 0, 0, 1];
function radial(out, x, y, z, direction, row) {
  out[0] = x + direction[0] * row[0];
  out[1] = y + row[1];
  out[2] = z + direction[1] * row[0];
}

export class Batch {
  vertex = 0;
  corner = 0;
  constructor(ground, [vertices, corners, unit]) {
    this.ground = ground;
    this.treads = [];
    this.xyz = new Float32Array(vertices * 3);
    this.uv = unit ? new Uint8Array(vertices * 2) : new Float32Array(vertices * 2);
    this.finish = new Uint8Array(vertices);
    this.index = vertices <= 65535 ? new Uint16Array(corners) : new Uint32Array(corners);
  }
  put(p, u, v, k) {
    const i = this.vertex++;
    this.xyz[3 * i] = p[0];
    this.xyz[3 * i + 1] = p[1];
    this.xyz[3 * i + 2] = p[2];
    this.uv[2 * i] = u;
    this.uv[2 * i + 1] = v;
    this.finish[i] = k;
  }
  // What was drawn last can be stood on: its triangles, `corners` from the end.
  tread(corners = 6) {
    this.treads.push(this.corner - corners, this.corner);
  }
  triangle(a, b, c, k, uv) {
    const i = this.vertex;
    this.index[this.corner++] = i;
    this.index[this.corner++] = i + 1;
    this.index[this.corner++] = i + 2;
    this.put(a, uv[0], uv[1], k);
    this.put(b, uv[2], uv[3], k);
    this.put(c, uv[4], uv[5], k);
  }
  quad(a, b, c, d, k, u = 0, v = 1, h = 1) {
    this.course(a, b, c, d, k, [u, v, v, u], h);
  }
  // Stones laid in a course, with the place of each corner along it.
  course(a, b, c, d, k, along, h = 1) {
    const i = this.vertex;
    this.index[this.corner++] = i;
    this.index[this.corner++] = i + 1;
    this.index[this.corner++] = i + 2;
    this.index[this.corner++] = i + 2;
    this.index[this.corner++] = i + 3;
    this.index[this.corner++] = i;
    this.put(a, along[0], 0, k);
    this.put(b, along[1], 0, k);
    this.put(c, along[2], h, k);
    this.put(d, along[3], h, k);
  }
  // A lathed profile merges the dark iron barrel and its contrasting lip.
  // Square timbers skip every other side.
  post([x, z], y, profile, step = 1) {
    const [a, b, c, d] = this.scratch ??= [[], [], [], []];
    for (let i = 0; i < 8; i += step) {
      for (let j = 1; j < profile.length; j++) {
        const lo = profile[j - 1], hi = profile[j];
        radial(a, x, y, z, directions[i], lo);
        radial(b, x, y, z, directions[i + step], lo);
        radial(d, x, y, z, directions[i], hi);
        if (hi[0] === 0) this.triangle(a, b, d, hi[2], capUV);
        else {
          radial(c, x, y, z, directions[i + step], hi);
          this.quad(a, b, c, d, hi[2]);
        }
      }
    }
  }
  pack(detail) {
    const { xyz, uv, finish, index, treads } = this;
    if (this.vertex !== finish.length || this.corner !== index.length)
      throw Error("Harbour layout mismatch");
    return { xyz, uv, finish, index, treads, detail, bounds: meshSphere(xyz, 3) };
  }
}

// The slabs of the ferry landing at Suomenlinna. Its coping lies flush with
// them: a lip of a few centimetres reads as loose beams from eye height.
export const landingLevel = 2.18;
// The drawn shoreline runs up to a metre outside the surveyed one. The wall
// stands clear of it, so no strip of dry ground shows at its foot.
const face = 1.3;
function quay(batch, detail, path, index, landing, port) {
  const a = path[index - 1],
    b = path[index];
  const d = length(a, b);
  if (d < 0.09) return;
  // Sea lies on the right of directed OSM coastlines (south-positive z).
  const side = (p, s) => {
    if (p === a) return rail(path, index - 1, s);
    if (p === b) return rail(path, index, s);
    return [p[0] - ((b[1] - a[1]) * s) / d, p[1] + ((b[0] - a[0]) * s) / d];
  };
  const n = Math.ceil(d / 6);
  // Joints run square to the edge. At a corner the stones are cut along the
  // mitre, so its two ends lie at different places along the wall.
  const along = (...corners) => corners.map(([x, , z]) => index * 41 + ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / d);
  const course = (p, q, r, s, k, h) => batch.course(p, q, r, s, k, along(p, q, r, s), h);
  const flush = (p) => landing && p[0] < 2582;
  // Two edges of the landing, 1 and 9, are shore without slabs behind them.
  const slabs = (p) => flush(p) && index !== 1 && index !== 9;
  // Beside the slabs the inner edge sinks into them almost level. A steep edge
  // of a few centimetres shines like a wire in low sun.
  const foot = (p) => Math.max(batch.ground(side(p, -1.68)) - 0.06, slabs(p) ? landingLevel - 0.005 : -9);
  const top = (p) =>
    Math.max(
      flush(p) ? landingLevel + 0.02 : 0.88,
      batch.ground(p) + 0.21,
      batch.ground(side(p, -0.95)) + 0.12,
    );
  for (let i = 0; i < n; i++) {
    const p = i === 0 ? a : lerp(a, b, i / n),
      q = i === n - 1 ? b : lerp(a, b, (i + 1) / n);
    const h = top(p),
      g = top(q);
    const P = up(side(p, face), h),
      Q = up(side(q, face), g);
    const L = up(side(p, -0.95), h),
      R = up(side(q, -0.95), g);
    course(up(side(p, face), -0.16), up(side(q, face), -0.16), Q, P, 0, h + 0.16);
    course(P, Q, R, L, 1);
    batch.tread();
    course(
      L,
      R,
      up(side(q, -1.68), foot(q)),
      up(side(p, -1.68), foot(p)),
      slabs(p) ? 1 : 0,
    );
    batch.tread();
    if (i === 0 && index === 1)
      batch.quad(P, L, up(side(p, -0.95), -0.15), up(side(p, face), -0.15), 0);
    if (i === n - 1 && index === path.length - 1)
      batch.quad(Q, R, up(side(q, -0.95), -0.15), up(side(q, face), -0.15), 0);
  }
  if (port) return berthing(batch, detail, path, a, b, d, side, top);
  for (let s = 7, i = 0; s < d - 3; s += 20, i++) {
    const p = lerp(a, b, s / d),
      h = top(p);
    detail.post(side(p, -0.42), h, [
      [0.25, -0.02],
      [0.155, 0.07, 4],
      [0.155, 0.38, 4],
      [0.26, 0.41, 5],
      [0.26, 0.505, 5],
      [0, 0.505, 5],
    ]);
    // Points on the wall: metres along it, clear of it, and above the sea.
    const at = (u, out, y) => {
      const q = side(p, face + out);
      return [q[0] + ((b[0] - a[0]) * u) / d, y, q[1] + ((b[1] - a[1]) * u) / d];
    };
    for (const u of [-0.6, 0.6]) tyre(detail, (x, out, y) => at(x + u, out, y), h - 0.44);
    // Its rope runs over the coping from the bollard.
    detail.quad(at(-0.05, -1.55, h + 0.12), at(0.05, -1.55, h + 0.12), at(0.05, 0.03, h + 0.03), at(-0.05, 0.03, h + 0.03), 9);
    detail.quad(at(-0.05, 0.03, h + 0.03), at(0.05, 0.03, h + 0.03), at(0.6, 0.09, h - 0.12), at(0.5, 0.09, h - 0.12), 9);
    if (i % 3 === 1) ladder(detail, at, h);
  }
}

// Where the big ferries lie: a steel kerb along the edge, twin bollards on
// their plinths, and panel fenders that stand clear of the wall.
function berthing(batch, detail, path, a, b, d, side, top) {
  const at = (s, out, y) => up(side(lerp(a, b, Math.min(1, Math.max(0, s / d))), face + out), y);
  const box = (into, s, wide, near, far, low, high, k, cap = k) => {
    const [l, r] = [s - wide / 2, s + wide / 2];
    into.quad(at(l, far, low), at(r, far, low), at(r, far, high), at(l, far, high), k, 0, wide, high - low);
    into.quad(at(l, far, high), at(r, far, high), at(r, near, high), at(l, near, high), cap, 0, wide, far - near);
    // The plinth under twin bollards is wide enough to step on.
    if (cap === 1 && into === batch) batch.tread();
    into.quad(at(l, near, low), at(l, far, low), at(l, far, high), at(l, near, high), k);
    into.quad(at(r, far, low), at(r, near, low), at(r, near, high), at(r, far, high), k);
  };
  const n = Math.ceil(d / 12);
  for (let i = 0; i < n; i++) {
    const [s, e] = [(d * i) / n, (d * (i + 1)) / n - 0.35], h = top(lerp(a, b, s / d)), g = top(lerp(a, b, e / d));
    batch.quad(at(s, -0.2, h), at(e, -0.2, g), at(e, -0.2, g + 0.26), at(s, -0.2, h + 0.26), 9, s, e);
    batch.quad(at(s, -0.2, h + 0.26), at(e, -0.2, g + 0.26), at(e, -0.52, g + 0.26), at(s, -0.52, h + 0.26), 9, s, e);
    batch.quad(at(s, -0.52, h + 0.26), at(e, -0.52, g + 0.26), at(e, -0.52, g), at(s, -0.52, h), 9, s, e);
  }
  for (let s = 8, i = 0; s < d - 5; s += 16, i++) {
    const h = top(lerp(a, b, s / d));
    // Rubber cones behind a dark facing panel with a pale rubbing strip.
    box(batch, s, 2.6, 0, 0.75, -0.25, h - 0.1, 4);
    box(detail, s - 0.7, 0.5, 0.75, 0.84, -0.1, h - 0.25, 1);
    box(detail, s + 0.7, 0.5, 0.75, 0.84, -0.1, h - 0.25, 1);
    if (i % 2) ladder(detail, (u, out, y) => at(s + 3 + u, out, y), h);
    const where = side(lerp(a, b, (s + 5) / d), face - 1.6);
    box(batch, s + 5, 2.4, -2.4, -0.9, h, h + 0.22, 1);
    for (const u of [-0.6, 0.6])
      detail.post([where[0] + ((b[0] - a[0]) * u) / d, where[1] + ((b[1] - a[1]) * u) / d], h + 0.2, [
        [0.3, 0], [0.21, 0.08, 4], [0.2, 0.55, 4], [0.36, 0.6, 5], [0.36, 0.72, 5], [0, 0.76, 5],
      ]);
  }
}

// A worn car tyre hung flat against the granite as a fender.
function tyre(detail, at, y) {
  const n = 6, r = 0.4;
  const ring = (i, s, out) => {
    const t = (2 * Math.PI * i) / n;
    return at(s * Math.cos(t), out, y + s * Math.sin(t));
  };
  for (let i = 0; i < n; i++) {
    detail.quad(ring(i, r, 0), ring(i + 1, r, 0), ring(i + 1, r * 0.94, 0.19), ring(i, r * 0.94, 0.19), 4);
    detail.quad(ring(i, r * 0.94, 0.19), ring(i + 1, r * 0.94, 0.19), ring(i + 1, r * 0.5, 0.15), ring(i, r * 0.5, 0.15), 4);
  }
}

// Safety ladder down to the water, its first rung in yellow.
function ladder(detail, at, h) {
  const x = 3.2;
  for (const u of [-0.22, 0.22])
    detail.quad(at(x + u - 0.03, 0.09, h + 0.05), at(x + u + 0.03, 0.09, h + 0.05), at(x + u + 0.03, 0.09, -0.2), at(x + u - 0.03, 0.09, -0.2), 5);
  for (let j = 0; j < 3; j++) {
    const y = h - 0.1 - j * 0.24;
    detail.quad(at(x - 0.2, 0.1, y + 0.025), at(x + 0.2, 0.1, y + 0.025), at(x + 0.2, 0.1, y - 0.025), at(x - 0.2, 0.1, y - 0.025), j ? 4 : 5);
  }
}

function deck(batch, detail, points, stone, level, apron = false) {
  const flat = points.flat(),
    idx = earcut(flat);
  let axis = 0,
    max = 0;
  for (let j = 0; j < points.length; j++) {
    const d = length(points[j], points[(j + 1) % points.length]);
    if (d > max) {
      axis = j;
      max = d;
    }
  }
  if (!max) return;
  const origin = points[axis],
    end = points[(axis + 1) % points.length];
  const dx = (end[0] - origin[0]) / max,
    dz = (end[1] - origin[1]) / max;
  const uv = ([x, z]) => [
    (x - origin[0]) * dx + (z - origin[1]) * dz,
    (z - origin[1]) * dx - (x - origin[0]) * dz,
  ];
  const y = level ?? ((p) => Math.max(stone ? 1.05 : 0.61, batch.ground(p) + 0.16));
  const vertex = (p) => up(p, y(p));
  for (let i = 0; i < idx.length; i += 3) {
    const a = points[idx[i]],
      b = points[idx[i + 1]],
      c = points[idx[i + 2]];
    batch.triangle(vertex(a), vertex(b), vertex(c), stone ? 1 : 2, [
      ...uv(a),
      ...uv(b),
      ...uv(c),
    ]);
    batch.tread(3);
  }
  for (let j = 0; j < points.length; j++) {
    const a = points[j],
      b = points[(j + 1) % points.length],
      d = length(a, b);
    batch.quad(
      vertex(a),
      vertex(b),
      up(b, -0.1),
      up(a, -0.1),
      stone ? 0 : 3,
      0,
      d,
    );
    if (apron) continue;
    for (let i = 3; i < d - 1; i += 12) {
      const p = lerp(a, b, i / d);
      detail.post(p, 0, [
        [0.15, -0.1],
        [0.15, y(a) + ((y(b) - y(a)) * i) / d + 0.24, 3],
        [0, y(a) + ((y(b) - y(a)) * i) / d + 0.24, 7],
      ], 2);
    }
  }
}

function lifering(batch, p) {
  const y =
    p[0] > 2497 && p[0] < 2581 && p[1] > 2775 && p[1] < 2804 ? landingLevel : batch.ground(p);
  batch.post(p, y, [
    [0.047, -0.15],
    [0.047, 1.63, 4],
    [0, 1.63, 4],
  ]);
  // Every ring has the same cross-section. Translate each grid corner once.
  const vertices = batch.ring ??= ringOffsets.map(() => [0, 0, 0]);
  for (let i = 0; i < vertices.length; i++) {
    const v = vertices[i], offset = ringOffsets[i];
    v[0] = p[0] + offset[0];
    v[1] = y + 1.23 + offset[1];
    v[2] = p[1] + 0.125 + offset[2];
  }
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 4; j++) {
      const k = 5 * i + j;
      batch.quad(vertices[k], vertices[k + 5], vertices[k + 6], vertices[k + 1],
        i % 4 === 0 ? 7 : 6);
    }
}

const ringOffsets = Array.from({ length: 17 * 5 }, (_, k) => {
  const a = (Math.floor(k / 5) * Math.PI) / 8;
  const b = ((k % 5) * Math.PI) / 2;
  const r = 0.31 + 0.061 * Math.cos(b);
  return [r * Math.cos(a), r * Math.sin(a), 0.061 * Math.sin(b)];
});

// Match the side rails of adjoining spans so bends do not leave open
// corners or overlapping deck planks.
function rail(path, i, offset) {
  const a = path[Math.max(0, i - 1)],
    b = path[i],
    c = path[Math.min(path.length - 1, i + 1)];
  const unit = (p, q) => {
    const d = length(p, q) || 1;
    return [(p[1] - q[1]) / d, (q[0] - p[0]) / d];
  };
  const u = unit(a, b),
    v = unit(b, c);
  const m = offset / Math.max(0.5, 1 + u[0] * v[0] + u[1] * v[1]);
  return [b[0] + (u[0] + v[0]) * m, b[1] + (u[1] + v[1]) * m];
}

// Ways of the ferry quays: Katajanokka, Olympia and West Terminal 2.
const berthed = new Set([123367030, 499729192, 499729196, 653692302, 1136150350]);
function* populate(data, heightAt, cells, create) {
  function cell([x, z]) {
    const key = Math.floor(x / 960) + ":" + Math.floor(z / 960);
    if (!cells.has(key)) cells.set(key, [create(), create()]);
    return cells.get(key);
  }
  for (const s of spans) {
    woodenBridge(...cell([s.x, s.z]), s, heightAt);
    yield;
  }
  // Join OSM ways across naming boundaries before offsetting the coping.
  const starts = new Map(data.walls.map(([, path]) => [path[0].join(), path]));
  const ends = new Set(data.walls.map(([, path]) => path.at(-1).join()));
  const chains = [];
  for (const [key, line] of starts) {
    if (ends.has(key)) continue;
    const path = line.slice();
    const seen = new Set([key]);
    while (starts.has(path.at(-1).join()) && !seen.has(path.at(-1).join())) {
      const next = path.at(-1).join();
      seen.add(next);
      path.push(...starts.get(next).slice(1));
    }
    chains.push(path);
  }
  // The elevation grid averages water into both Suomenlinna ferry platforms.
  // Level the pavement with the coping and keep the ramp sloped.
  const quayStart = data.walls.find(([id]) => id === 117426265)?.[1][0];
  const terminals = new Set(data.walls.filter(([id]) => berthed.has(id)).flatMap(([, path]) => path.map((p) => p.join())));
  for (const path of chains) {
    const landing = path[0] === quayStart;
    if (landing) {
      const pavement = () => landingLevel;
      deck(...cell(path[1]), path.slice(1, 9), true, pavement, true);
      deck(
        ...cell(path[9]),
        [...path.slice(9), [2497, 2796]],
        true,
        pavement,
        true,
      );
    }
    for (let i = 1; i < path.length; i++) {
      quay(...cell(path[i]), path, i, landing, terminals.has(path[i - 1].join()) && terminals.has(path[i].join()));
      yield;
    }
  }
  for (const [id, width, stone, path] of data.decks) {
    const group = cell(path[0]);
    if (id === 117426287)
      deck(...group, path.slice(0, -1), stone, ([x, z]) =>
        Math.min(landingLevel, 1.16 + 0.081 * (x - 2484.5) + 0.054 * (z - 2790.86)),
      );
    else if (!width) deck(...group, path.slice(0, -1), stone);
    else
      for (let j = 1; j < path.length; j++) {
        const a = path[j - 1],
          b = path[j],
          d = length(a, b);
        if (d < 0.1) continue;
        deck(
          ...group,
          [
            rail(path, j - 1, width / 2),
            rail(path, j, width / 2),
            rail(path, j, -width / 2),
            rail(path, j - 1, -width / 2),
          ],
          stone,
        );
      }
    yield;
  }
  for (const p of data.rings) {
    lifering(cell(p)[1], p);
    yield;
  }
}

// The cell order, topology and UV ranges depend on the OSM paths alone.
// Pages embeds the counts in its hashed harbour asset. Local builds and
// older assets can derive the same layout without a second request.
export function* harborLayout(data) {
  const layouts = [];
  yield* populate(data, () => 0, new Map(), () => {
    const layout = new Layout();
    layouts.push(layout);
    return layout;
  });
  return layouts.map(({vertices, corners, unit}) => [vertices, corners, +unit]);
}

export function* harborMeshes(data, heightAt) {
  const layouts = data.layout ?? (yield* harborLayout(data));
  const ground = ([x, z]) => heightAt(x, z);
  const cells = new Map();
  let next = 0;
  yield* populate(data, heightAt, cells, () => new Batch(ground, layouts[next++]));
  if (next !== layouts.length) throw Error("Unexpected harbour cells");
  for (const pair of cells.values())
    for (const [i, batch] of pair.entries()) {
      if (!batch.xyz.length) continue;
      yield batch.pack(i);
    }
}
