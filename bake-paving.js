// Rebuild the street materials with `node bake-paving.js`. Every surface is
// synthesised from a height field here, so there is nothing to download.
// PAVING.md documents the layers, their scale and the texel encoding.
import { createCanvas } from "@napi-rs/canvas";
import { writeFile, mkdir } from "node:fs/promises";
import { layers, layerSize } from "./domain/paving-layers.js";

// Work at twice the published resolution and filter down once.
const N = layerSize * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mod = (a, n) => ((a % n) + n) % n;
function hash(x, y, seed) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = Math.imul(h ^ (h >>> 16), 2246822519);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}
// Periodic value noise and its octaves over the unit square.
function noise(u, v, cells, seed) {
  const x = u * cells, y = v * cells, i = Math.floor(x), j = Math.floor(y);
  const a = x - i, b = y - j, s = a * a * (3 - 2 * a), t = b * b * (3 - 2 * b);
  const at = (p, q) => hash(mod(i + p, cells), mod(j + q, cells), seed);
  return (at(0, 0) * (1 - s) + at(1, 0) * s) * (1 - t) + (at(0, 1) * (1 - s) + at(1, 1) * s) * t;
}
function fbm(u, v, cells, octaves, seed) {
  let sum = 0, weight = 0;
  for (let k = 0; k < octaves; k++) {
    const w = 0.55 ** k;
    sum += w * noise(u, v, cells << k, seed + k);
    weight += w;
  }
  return sum / weight - 0.5;
}
// Nearest and second nearest feature of a periodic jittered grid, in cells.
function cell(u, v, cells, seed, out) {
  const x = u * cells, y = v * cells, i = Math.floor(x), j = Math.floor(y);
  let f1 = 9, f2 = 9, id = 0;
  for (let q = -1; q <= 1; q++)
    for (let p = -1; p <= 1; p++) {
      const a = mod(i + p, cells), b = mod(j + q, cells);
      const d = Math.hypot(i + p + 0.12 + 0.76 * hash(a, b, seed) - x,
        j + q + 0.12 + 0.76 * hash(a, b, seed + 1) - y);
      if (d < f1) {
        f2 = f1; f1 = d; id = hash(a, b, seed + 2);
        out.x = i + p + 0.12 + 0.76 * hash(a, b, seed) - x;
        out.y = j + q + 0.12 + 0.76 * hash(a, b, seed + 1) - y;
      }
      else if (d < f2) f2 = d;
    }
  out.f1 = f1;
  out.f2 = f2;
  out.id = id;
  return out;
}
// Height in metres and reflectance around .5 of one dressed granite stone.
// `x`,`y` run from its centre, `w`,`h` are half sizes in metres.
function sett(x, y, w, h, u, v, id, out) {
  const ragged = 0.0042 * fbm(u, v, 24, 3, 11) + 0.0026 * fbm(u, v, 96, 2, 13);
  const r = 0.012 + 0.008 * hash(id, 1, 71);
  const qx = Math.abs(x) - w + r, qy = Math.abs(y) - h + r;
  const edge = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r + ragged;
  const top = smooth(0.003, -0.017, edge);
  // Every stone sits at its own angle and wears towards a dome.
  const tilt = 0.07 * (hash(id, 2, 72) - 0.5) * x + 0.07 * (hash(id, 3, 73) - 0.5) * y;
  const crown = -0.0035 * ((x / w) ** 2 + (y / h) ** 2);
  const split = 0.0055 * fbm(u, v, 40, 3, 17 + (id & 7));
  out.h = top * (0.017 + tilt + crown + split) + (1 - top) * 0.0025 * fbm(u, v, 128, 2, 19);
  const fleck = 0.17 * fbm(u, v, 256, 2, 23) + 0.07 * fbm(u, v, 40, 2, 29);
  const tone = 0.21 * (hash(id, 4, 74) - 0.5) + (hash(id, 5, 75) > 0.9 ? -0.09 : 0);
  const sand = 0.29 + 0.14 * fbm(u, v, 128, 2, 31);
  // Joint sand is shaded by the stones either side.
  out.a = (0.56 + tone + fleck) * top + sand * (1 - top) - 0.1 * smooth(-0.026, -0.004, edge) * top;
  return out;
}

// Short grass seen from standing height, drawn blade by blade from the
// roots up on a wrapping canvas.
let sward;
function mow() {
  const canvas = createCanvas(N, N), c = canvas.getContext("2d");
  c.fillStyle = "rgb(56,128,128)";
  c.fillRect(0, 0, N, N);
  c.lineCap = "round";
  const blades = 52000;
  for (let i = 0; i < blades; i++) {
    const r = (k) => hash(i, k, 221), level = i / blades;
    const clump = 0.6 + 0.8 * noise(r(0), r(1), 9, 223);
    const x = r(0) * N, y = r(1) * N, lean = r(2) * Math.PI * 2, reach = N * (0.012 + 0.022 * r(3)) * clump;
    const dx = Math.cos(lean) * reach, dy = Math.sin(lean) * reach;
    const tone = 44 + 150 * level * (0.62 + 0.5 * r(4));
    c.strokeStyle = `rgb(${tone | 0},${(128 + 70 * Math.sin(lean)) | 0},${(128 - 70 * Math.cos(lean)) | 0})`;
    c.lineWidth = N / 1024 * (2 + 2.6 * r(5));
    for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) {
      if (Math.max(x, x + dx) + ox < -8 || Math.min(x, x + dx) + ox > N + 8 ||
          Math.max(y, y + dy) + oy < -8 || Math.min(y, y + dy) + oy > N + 8) continue;
      c.beginPath();
      c.moveTo(x + ox, y + oy);
      c.quadraticCurveTo(x + ox + dx * 0.4 - dy * 0.2, y + oy + dy * 0.4 + dx * 0.2, x + ox + dx, y + oy + dy);
      c.stroke();
    }
  }
  return c.getImageData(0, 0, N, N).data;
}

const c1 = {}, c2 = {}, stone = {};
const surfaces = {
  asphalt(u, v) {
    // Crushed granite rolled flush with the binder, some of it torn out.
    const big = cell(u, v, 118, 101, c1), a = big.id;
    const chip = smooth(0.46, 0.3, big.f1) * (a > 0.42 ? 1 : 0.18);
    const small = cell(u, v, 211, 107, c2);
    const grit = smooth(0.5, 0.28, small.f1) * (small.id > 0.5 ? 1 : 0.2);
    const pit = a < 0.06 ? smooth(0.55, 0.2, big.f1) : 0;
    const macro = fbm(u, v, 10, 4, 113);
    return {
      h: 0.0016 * chip + 0.0008 * grit - 0.0028 * pit + 0.0016 * macro,
      a: 0.41 + chip * (a - 0.52) * 0.52 + grit * (small.id - 0.6) * 0.42 - 0.2 * pit + 0.12 * macro +
        0.1 * fbm(u, v, 300, 1, 117),
    };
  },
  rows(u, v, metres) {
    // Nupukivi: courses across the direction of travel, stones of mixed length.
    const courses = 18, pitch = metres / courses;
    const wave = 0.006 * Math.sin(2 * Math.PI * (u + 0.13)) + 0.004 * Math.sin(2 * Math.PI * (3 * u + 0.4));
    const y = mod(v * metres + wave, metres), row = Math.floor(y / pitch) % courses;
    const count = 13 + Math.floor(3 * hash(row, 0, 131));
    let at = mod(u + hash(row, 1, 132), 1), k = 0, sum = 0;
    const widths = Array.from({ length: count }, (_, i) => 0.72 + 0.6 * hash(row, i, 133));
    const total = widths.reduce((p, q) => p + q);
    for (; k < count - 1 && at >= (sum + widths[k]) / total; k++) sum += widths[k];
    const w = widths[k] / total * metres;
    return sett((at - sum / total) * metres - w / 2, y - (row + 0.5) * pitch,
      w / 2 - 0.004, pitch / 2 - 0.004, u, v, row * 40 + k + 1, stone);
  },
  fan(u, v, metres) {
    // Noppakivi: small cubes laid in segmental arcs between straight ribs.
    const columns = 2, width = metres / columns, courses = 26, pitch = metres / courses;
    const column = Math.floor(mod(u, 1) * columns), x = (mod(u * columns, 1) - 0.5) * width;
    const radius = width * 0.74;
    const y = mod(v * metres + Math.sqrt(radius * radius - x * x) - radius * 0.7, metres);
    const row = Math.floor(y / pitch) % courses;
    const angle = Math.asin(x / radius), reach = Math.asin(width / 2 / radius);
    const count = 12 + (row & 1), t = (angle / reach + 1) / 2 * count, k = clamp(Math.floor(t), 0, count - 1);
    const lean = Math.cos(angle), w = 2 * reach * radius / count;
    const jx = 0.004 * (hash(row, k + 50 * column, 141) - 0.5);
    return sett((t - k - 0.5) * w + jx, (y - (row + 0.5) * pitch) * lean,
      w / 2 - 0.0035, pitch * lean / 2 - 0.0035, u, v, row * 64 + k + 32 * column + 7, stone);
  },
  slabs(u, v, metres) {
    // Four by four concrete slabs, slightly rocked in their sand bed.
    const n = 4, size = metres / n, i = Math.floor(mod(u, 1) * n), j = Math.floor(mod(v, 1) * n);
    const x = (mod(u * n, 1) - 0.5) * size, y = (mod(v * n, 1) - 0.5) * size, id = i + n * j;
    const ragged = 0.0022 * fbm(u, v, 160, 2, 151) + 0.003 * Math.max(0, fbm(u, v, 40, 2, 153) - 0.16);
    const edge = size / 2 - Math.max(Math.abs(x), Math.abs(y)) - ragged * 2;
    const top = smooth(0.0025, 0.0115, edge);
    const tilt = 0.013 * (hash(id, 1, 154) - 0.5) * x + 0.013 * (hash(id, 2, 155) - 0.5) * y;
    const fleck = cell(u, v, 230, 157, c1);
    const spot = smooth(0.42, 0.2, fleck.f1) * (fleck.id - 0.5);
    const pore = fleck.id < 0.05 ? smooth(0.5, 0.2, fleck.f1) : 0;
    return {
      h: top * (0.006 + tilt + 0.0011 * fbm(u, v, 64, 3, 158) - 0.0012 * pore) - 0.003 * (1 - top),
      a: top * (0.53 + 0.04 * (hash(id, 3, 159) - 0.5) + 0.2 * spot - 0.15 * pore + 0.15 * fbm(u, v, 14, 4, 160) +
        0.08 * fbm(u, v, 256, 1, 161)) + (1 - top) * 0.2,
    };
  },
  gravel(u, v) {
    // Kivituhka: stone dust with loose crushed pieces on top.
    let h = 0.004 * fbm(u, v, 12, 4, 171), a = 0.5 + 0.2 * fbm(u, v, 150, 2, 173) + 0.12 * fbm(u, v, 10, 3, 175);
    for (const [cells, seed, keep, size] of [[210, 177, 0.35, 0.0028], [120, 181, 0.62, 0.005], [58, 185, 0.88, 0.0085]]) {
      const p = cell(u, v, cells, seed, c1);
      if (p.id < keep) continue;
      const edge = 0.44 - p.f1 + 0.1 * fbm(u, v, cells, 1, seed + 3);
      const body = smooth(0, 0.2, edge);
      const tone = hash(Math.floor(p.id * 1e6), 3, seed);
      h = Math.max(h, h + size * body);
      a = a * (1 - body) + body * (0.36 + 0.4 * tone) - 0.2 * smooth(-0.14, 0, edge) * (1 - body);
    }
    return { h, a };
  },
  turf(u, v) {
    sward ??= mow();
    const k = 4 * (Math.floor(v * N) * N + Math.floor(u * N));
    return { h: 0, a: sward[k] / 255, x: (sward[k + 1] - 128) / 100, y: (sward[k + 2] - 128) / 100 };
  },
  // Slow damage shared by all sealed surfaces. Luma holds cracks and tar,
  // red chroma blown leaves and dirt, blue chroma patched trenches.
  wear(u, v, metres) {
    const bend = (s) => 0.05 * fbm(u, v, 7, 5, s);
    const p = mod(u + bend(191), 1), q = mod(v + bend(193), 1);
    let crack = 0;
    for (const [cells, seed, wide, gate] of [[4, 195, 0.0055, 0.055], [15, 199, 0.02, 0.2]]) {
      const f = cell(p, q, cells, seed, c1);
      const line = (f.f2 - f.f1) * 0.5;
      const present = smooth(gate, gate + 0.07, fbm(u, v, 4, 3, seed + 3));
      crack = Math.max(crack, present * (1 - smooth(wide * 0.35, wide, line)));
    }
    let patch = 0, seam = 0;
    for (const [x, y, w, h, tone] of [[0.17, 0.28, 0.07, 0.19, 1], [0.7, 0.14, 0.16, 0.055, -0.8], [0.52, 0.71, 0.05, 0.11, -1], [0.88, 0.62, 0.045, 0.045, 0.9]]) {
      const dx = Math.abs(mod(u - x + 0.5, 1) - 0.5) - w, dy = Math.abs(mod(v - y + 0.5, 1) - 0.5) - h;
      const d = (Math.max(dx, dy) + 0.0025 * fbm(u, v, 40, 2, 203)) * metres;
      patch += tone * smooth(0.02, -0.02, d);
      seam = Math.max(seam, 1 - smooth(0.012, 0.03, Math.abs(d)));
    }
    // Birch and lime leaves, sampled at a quarter of this scale.
    const leaf = cell(u, v, 34, 207, c2), angle = leaf.id * 397;
    const along = (leaf.x * Math.cos(angle) + leaf.y * Math.sin(angle)) / 0.37;
    const across = (leaf.y * Math.cos(angle) - leaf.x * Math.sin(angle)) / 0.37;
    const blade = 0.62 * (1 - along * along) * (1.15 - 0.45 * along) - Math.abs(across);
    const litter = leaf.id > 0.45 - 0.9 * fbm(u, v, 5, 3, 211)
      ? smooth(0, 0.09, blade) * (1 - 0.45 * smooth(0.09, 0.02, Math.abs(across))) : 0;
    return { h: 0, a: 0.5 - 0.42 * Math.max(0.8 * crack, 0.27 * seam) + 0.05 * fbm(u, v, 24, 3, 213), x: litter, y: patch };
  },
};

// Periodic box blur, three passes. Taking out everything broader than about
// a dozen stones leaves nothing that could read as a tile from the air.
function flatten(values, radius) {
  let source = values;
  for (let pass = 0; pass < 6; pass++) {
    const out = new Float32Array(N * N), across = pass & 1;
    for (let line = 0; line < N; line++) {
      const at = (i) => across ? mod(i, N) * N + line : line * N + mod(i, N);
      let sum = 0;
      for (let i = -radius; i <= radius; i++) sum += source[at(i)];
      for (let i = 0; i < N; i++) {
        out[at(i)] = sum / (2 * radius + 1);
        sum += source[at(i + radius + 1)] - source[at(i - radius)];
      }
    }
    source = out;
  }
  let mean = 0;
  for (const v of values) mean += v / values.length;
  return values.map((v, i) => v - source[i] * 0.95 - mean * 0.05);
}

const strip = createCanvas(layerSize, layerSize * layers.length);
for (const [index, { name, metres, relief }] of layers.entries()) {
  const height = new Float32Array(N * N), albedo = new Float32Array(N * N);
  const extra = [new Float32Array(N * N), new Float32Array(N * N)];
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const s = surfaces[name]((i + 0.5) / N, (j + 0.5) / N, metres);
      const k = j * N + i;
      height[k] = s.h;
      albedo[k] = s.a;
      extra[0][k] = s.x ?? 0;
      extra[1][k] = s.y ?? 0;
    }
  const tone = name === "wear" ? albedo.map((a) => a - 0.5) : flatten(albedo, Math.round(N / 11));
  const canvas = createCanvas(N, N), c = canvas.getContext("2d");
  const image = c.createImageData(N, N), d = image.data;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const k = j * N + i;
      // The outward normal leans away from rising ground.
      const slope = (a, b) => clamp((height[a] - height[b]) * N / metres / 2 * relief, -1, 1);
      let x = slope(j * N + mod(i - 1, N), j * N + mod(i + 1, N));
      let y = slope(mod(j - 1, N) * N + i, mod(j + 1, N) * N + i);
      if (name === "turf") { x = extra[0][k] * 0.6; y = extra[1][k] * 0.6; }
      if (name === "wear") { x = extra[0][k] * 0.7; y = extra[1][k] * 0.6; }
      const l = 128 + 255 * clamp(tone[k], -0.42, 0.42);
      d[4 * k] = l + 95 * x;
      d[4 * k + 1] = l - (0.299 * 95 * x + 0.114 * 95 * y) / 0.587;
      d[4 * k + 2] = l + 95 * y;
      d[4 * k + 3] = 255;
    }
  c.putImageData(image, 0, 0);
  const out = strip.getContext("2d");
  out.imageSmoothingQuality = "high";
  out.drawImage(canvas, 0, 0, N, N, 0, index * layerSize, layerSize, layerSize);
  console.log(name);
}
await mkdir("public/paving", { recursive: true });
await writeFile("public/paving/surfaces.webp", await strip.encode("webp", 88));
const half = layerSize / 2, compact = createCanvas(half, half * layers.length), c = compact.getContext("2d");
c.imageSmoothingQuality = "high";
for (let i = 0; i < layers.length; i++)
  c.drawImage(strip, 0, i * layerSize, layerSize, layerSize, 0, i * half, half, half);
await writeFile("public/paving/surfaces-256.webp", await compact.encode("webp", 88));
