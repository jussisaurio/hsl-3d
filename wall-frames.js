// Split a surveyed building sheet into whole walls. Each wall gets one
// record that the facade shader lays its architecture out on:
//  0: start x, start z, base y, seed
//  1: direction x, direction z, width, height
//  2: colour, style
import { plainWall } from "./domain/monuments.js";

export const recordTexels = 3;
export const styles = { classic: 0, stucco: 1, brick: 2, ribbon: 3, glass: 4, timber: 5, blank: 6 };
const weld = 50;

export function hash(x, z) {
  const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

function triangles({ vertices: v, indices }) {
  const count = indices.length / 3;
  const normal = new Float32Array(count * 3), area = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const a = indices[i * 3] * 5, b = indices[i * 3 + 1] * 5, c = indices[i * 3 + 2] * 5;
    const ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2];
    const wx = v[c] - v[a], wy = v[c + 1] - v[a + 1], wz = v[c + 2] - v[a + 2];
    const x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx;
    const l = Math.hypot(x, y, z);
    area[i] = l / 2;
    if (l > 1e-7) normal.set([x / l, y / l, z / l], i * 3);
    else normal[i * 3 + 1] = 1;
  }
  return { count, normal, area };
}

// Flood fill across shared edges, always comparing with the first normal,
// so a curved front becomes facets instead of one distorted plane.
export function segmentWalls(mesh) {
  const { vertices: v, indices } = mesh;
  const { count, normal, area } = triangles(mesh);
  const points = new Map(), point = new Int32Array(indices.length);
  for (let i = 0; i < indices.length; i++) {
    const o = indices[i] * 5;
    const key = Math.round(v[o] * weld) + "," + Math.round(v[o + 1] * weld) + "," + Math.round(v[o + 2] * weld);
    let id = points.get(key);
    if (id === undefined) points.set(key, (id = points.size));
    point[i] = id;
  }
  const edges = new Map(), upright = (i) => area[i] > 0 && Math.abs(normal[i * 3 + 1]) < 0.15;
  const edge = (i, k) => {
    const a = point[i * 3 + k], b = point[i * 3 + ((k + 1) % 3)];
    return a < b ? a * points.size + b : b * points.size + a;
  };
  for (let i = 0; i < count; i++) if (upright(i)) for (let k = 0; k < 3; k++) {
    const key = edge(i, k), list = edges.get(key);
    if (list) list.push(i); else edges.set(key, [i]);
  }
  const owner = new Int32Array(count).fill(-1), walls = [];
  const order = Array.from({ length: count }, (_, i) => i).filter(upright).sort((a, b) => area[b] - area[a]);
  for (const first of order) {
    if (owner[first] >= 0) continue;
    const id = walls.length, members = [first];
    const nx = normal[first * 3], nz = normal[first * 3 + 2], l = Math.hypot(nx, nz);
    const tx = -nz / l, tz = nx / l;
    owner[first] = id;
    const wall = { members, tx, tz, u0: Infinity, u1: -Infinity, y0: Infinity, y1: -Infinity, area: 0 };
    for (let m = 0; m < members.length; m++) {
      const i = members[m];
      wall.area += area[i];
      for (let k = 0; k < 3; k++) {
        const o = indices[i * 3 + k] * 5, u = v[o] * tx + v[o + 2] * tz;
        wall.u0 = Math.min(wall.u0, u); wall.u1 = Math.max(wall.u1, u);
        wall.y0 = Math.min(wall.y0, v[o + 1]); wall.y1 = Math.max(wall.y1, v[o + 1]);
        for (const j of edges.get(edge(i, k)))
          if (owner[j] < 0 && normal[j * 3] * nx + normal[j * 3 + 2] * nz > 0.985) {
            owner[j] = id;
            members.push(j);
          }
      }
    }
    const o = indices[first * 3] * 5, w = v[o] * nx / l + v[o + 2] * nz / l;
    // Start corner on the wall plane.
    wall.x = wall.u0 * tx + (w * nx) / l;
    wall.z = wall.u0 * tz + (w * nz) / l;
    walls.push(wall);
  }
  return { owner, walls };
}

// Painted render in Helsinki. Photographs only choose among these, which
// removes the blue afternoon shade and compression noise they contain.
const paints = [
  [0.86, 0.74, 0.50], [0.88, 0.80, 0.63], [0.83, 0.66, 0.47], [0.80, 0.60, 0.48],
  [0.78, 0.71, 0.60], [0.86, 0.82, 0.74], [0.84, 0.82, 0.77], [0.79, 0.80, 0.72],
  [0.76, 0.79, 0.81], [0.82, 0.53, 0.42], [0.92, 0.89, 0.82], [0.80, 0.68, 0.60],
  [0.90, 0.77, 0.58], [0.84, 0.62, 0.40], [0.88, 0.72, 0.66], [0.93, 0.85, 0.68],
];
const bricks = [[0.56, 0.29, 0.22], [0.62, 0.36, 0.26], [0.50, 0.27, 0.22], [0.70, 0.52, 0.36]];

function survey(wall, { vertices: v, indices }, image) {
  const samples = [];
  if (image) for (const i of wall.members) {
    const a = indices[i * 3] * 5, b = indices[i * 3 + 1] * 5, c = indices[i * 3 + 2] * 5;
    if (v[a + 3] < -0.4) continue;
    for (const [r, s] of [[.33, .33], [.6, .2], [.2, .6], [.2, .2], [.45, .45], [.1, .45], [.45, .1]]) {
      const q = 1 - r - s;
      const x = Math.min(image.width - 1, Math.max(0, (v[a + 3] * q + v[b + 3] * r + v[c + 3] * s) * image.width | 0));
      const y = Math.min(image.height - 1, Math.max(0, (v[a + 4] * q + v[b + 4] * r + v[c + 4] * s) * image.height | 0));
      const o = (y * image.width + x) * 4;
      samples.push([image.data[o] / 255, image.data[o + 1] / 255, image.data[o + 2] / 255]);
    }
    if (samples.length > 400) break;
  }
  if (samples.length < 4) return null;
  const luma = (c) => c[0] * 0.26 + c[1] * 0.65 + c[2] * 0.09;
  samples.sort((a, b) => luma(a) - luma(b));
  const at = (p) => samples[Math.min(samples.length - 1, (samples.length * p) | 0)];
  // The brighter half is wall. Glass and shade are the darker end.
  const upper = samples.slice(samples.length * 0.55 | 0, Math.max(1, samples.length * 0.92 | 0) + 1);
  const mean = [0, 1, 2].map((k) => upper.reduce((s, c) => s + c[k], 0) / upper.length);
  const level = luma(mean);
  // Shaded walls photograph blue. Only a bright blue one is glass.
  const blue = level > 0.34 ? (mean[2] - mean[0]) / level : 0;
  return { mean, level, blue };
}

function dress(wall, look, seed) {
  const width = wall.u1 - wall.u0, height = wall.y1 - wall.y0;
  const mean = look?.mean, level = Math.max(0.05, look?.level ?? 0.5);
  const warmth = mean ? (mean[0] - mean[2]) / level : 0.3;
  let style = height < 7.5 && width < 15 ? styles.timber : height > 12 && seed < 0.55 ? styles.classic : styles.stucco;
  if (mean && warmth > 0.52 && level < 0.52) style = styles.brick;
  else if (look?.blue > 0.13 && height > 9) style = width > 12 ? styles.glass : styles.ribbon;
  else if (look?.blue > 0.075 && height > 9 && width > 16) style = styles.ribbon;
  if (width < 2.1 || height < 2.6) style = styles.blank;
  const set = style === styles.brick ? bricks : paints;
  let color = set[(seed * set.length) | 0];
  if (mean) {
    // Nearest hue at equal brightness, with a little chance between ties.
    // A wall photographed in shade says little about its paint. Lean on the
    // seed there and on the photograph in sunlight.
    const trust = mean[2] > mean[0] - 0.02 && !look.blue ? 0.12 : 1;
    let best = Infinity;
    for (const [i, paint] of set.entries()) {
      const l = paint[0] * 0.26 + paint[1] * 0.65 + paint[2] * 0.09;
      let d = 0.22 * trust * Math.abs(l - Math.min(0.82, level * 1.25)) + 0.09 * hash(seed * 91, i);
      for (let k = 0; k < 3; k++) d += Math.abs(paint[k] / l - mean[k] / level - [0.04, 0, -0.08][k]) * 0.3 * trust;
      if (d < best) { best = d; color = paint; }
    }
  }
  if (style === styles.ribbon) color = color.map((c) => c * 0.35 + 0.55);
  if (style === styles.glass) color = [0.42, 0.45, 0.47];
  return { color, style };
}

// Corners join walls of one house. Give those a single paint and style.
function households(walls) {
  const corners = new Map(), parent = walls.map((_, i) => i);
  const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  for (const [i, w] of walls.entries()) {
    const width = w.u1 - w.u0;
    for (const [x, z] of [[w.x, w.z], [w.x + w.tx * width, w.z + w.tz * width]]) {
      const key = Math.round(x * 2) + "," + Math.round(z * 2), list = corners.get(key) ?? [];
      for (const j of list) if (Math.abs(walls[j].y1 - w.y1) < 1.2) parent[find(i)] = find(j);
      list.push(i);
      corners.set(key, list);
    }
  }
  return walls.map((_, i) => find(i));
}

export function wallFrames(mesh, image) {
  const { owner, walls } = segmentWalls(mesh);
  const home = households(walls), leaders = new Map();
  for (const [i, wall] of walls.entries()) {
    const best = leaders.get(home[i]);
    if (!best || wall.area > walls[best].area) leaders.set(home[i], i);
  }
  const dressed = new Map();
  for (const [house, i] of leaders) {
    const w = walls[i];
    dressed.set(house, { ...dress(w, survey(w, mesh, image), hash(w.x, w.z)), seed: hash(w.x, w.z) });
  }
  const height = Math.max(1, Math.ceil(walls.length / 256));
  const records = new Float32Array(256 * recordTexels * height * 4);
  for (const [i, w] of walls.entries()) {
    const { color, style, seed } = dressed.get(home[i]);
    const width = w.u1 - w.u0, tall = w.y1 - w.y0;
    const plain = plainWall(w.x, w.z, tall);
    const own = width < 2.1 || tall < 2.6 || plain ? styles.blank : style;
    const y = (i / 256) | 0;
    records.set([w.x, w.z, w.y0, seed, w.tx, w.tz, width, tall, ...(plain ?? color), own],
      (y * 256 * recordTexels + (i % 256) * recordTexels) * 4);
  }
  return { ...splitVertices(mesh, owner), records, recordRows: height };
}

// Vertices on a shared corner belong to one wall each.
function splitVertices({ vertices, normals, indices }, owner) {
  const used = vertices.length / 5, wall = Array.from({ length: used }, () => -2);
  const extra = [], copies = new Map(), next = new Uint32Array(indices);
  for (let i = 0; i < indices.length; i++) {
    const id = owner[(i / 3) | 0], at = indices[i];
    if (wall[at] === -2) wall[at] = id;
    else if (wall[at] !== id) {
      const key = at * 65536 + id + 1;
      let copy = copies.get(key);
      if (copy === undefined) {
        copy = used + extra.length;
        extra.push(at);
        wall.push(id);
        copies.set(key, copy);
      }
      next[i] = copy;
    }
  }
  const v = new Float32Array((used + extra.length) * 5), stride = normals.length / used;
  const n = new normals.constructor((used + extra.length) * stride);
  v.set(vertices);
  n.set(normals);
  for (const [i, at] of extra.entries()) {
    v.set(vertices.subarray(at * 5, at * 5 + 5), (used + i) * 5);
    n.set(normals.subarray(at * stride, at * stride + stride), (used + i) * stride);
  }
  // Most sheets fit 16-bit indices. 65535 is reserved for primitive restart.
  const packed = wall.length <= 65535 ? Uint16Array.from(next) : next;
  return { vertices: v, normals: n, indices: packed, wall: Float32Array.from(wall) };
}
