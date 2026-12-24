// Offline: where the aerial photographs show crowns. Weights come from
// `node yard-crowns.js`, which compares mapped woods and registered trees with
// mapped pitches and lawns on every other tile and tries the result on the rest.
import { existsSync, readFileSync as read } from "node:fs";
import { fileURLToPath } from "node:url";
import { createCanvas, Path2D } from "@napi-rs/canvas";
import { photograph } from "./bake-soil.js";
import { tileKeys, tileLayers } from "./building-survey.js";
import { tileProps } from "./tile-props.js";
import { tileSize as n } from "./domain/grid.js";

const crownWeights = [2.721, -1.164, -0.104, 1.006, 0.927, 1.402, -1.257, 0.221];
const coniferWeights = [-1.034, 9.304, 0.184, 0.452, 1.425, -0.561, -4.15, -1.315];
const coniferMeans = [0, 1.27, 2.196, 0.41, 0.782, 0.33, 1.651, 2.881];
const { max, min, floor, sqrt } = Math;

// The mean over a square of 2r + 1 metres.
function mean(from, r) {
  const across = new Float32Array(n * n), out = new Float32Array(n * n);
  const pass = (source, target, step, line) => {
    for (let k = 0; k < n; k++) for (let i = -r, sum = 0; i < n; i++) {
      if (i + r < n) sum += source[k * line + (i + r) * step];
      if (i - r - 1 >= 0) sum -= source[k * line + (i - r - 1) * step];
      if (i >= 0) target[k * line + i * step] = sum / (min(n - 1, i + r) - max(0, i - r) + 1);
    }
  };
  pass(from, across, 1, n);
  pass(across, out, n, 1);
  return out;
}

// One measurement for each square metre of a tile: light, leaf and warmth over
// five metres, how rough the light is, and light against its surroundings.
export function crownFeatures(key) {
  const { data, size } = photograph(key), k = size / n;
  const [light, leaf, warm, square, veiled] = Array.from({ length: 5 }, () => new Float32Array(n * n));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let r = 0, g = 0, b = 0, m = 0, q = 0, a = 255;
    for (let v = floor(y * k); v < (y + 1) * k && v < size; v++) for (let u = floor(x * k); u < (x + 1) * k && u < size; u++) {
      const o = (v * size + u) * 4, l = (data[o] * 0.26 + data[o + 1] * 0.65 + data[o + 2] * 0.09) / 255;
      r += data[o]; g += data[o + 1]; b += data[o + 2]; q += l * l; m++;
      a = min(a, data[o + 3]);
    }
    const i = y * n + x, l = (r * 0.26 + g * 0.65 + b * 0.09) / m / 255, d = m * 255 * max(0.05, l);
    light[i] = l; leaf[i] = (2 * g - r - b) / d; warm[i] = (r - b) / d; square[i] = q / m; veiled[i] = a < 200 ? 1 : 0;
  }
  const l = mean(light, 2), g = mean(leaf, 2), w = mean(warm, 2), q = mean(square, 2), wide = mean(light, 7), hidden = mean(veiled, 2);
  const at = (i) => {
    const s = max(0.05, l[i]);
    return [1, l[i] * 4, g[i] * 8, w[i] * 5, sqrt(max(0, q[i] - l[i] ** 2)) / s * 5, (l[i] / max(0.05, wide[i]) - 1) * 4, l[i] * l[i] * 16, g[i] * l[i] * 32];
  };
  // Nothing is known beside a road or water, which the photograph masks.
  return { at, seen: (i) => hidden[i] === 0 };
}
export const crownScore = (f) => f.reduce((s, v, j) => s + v * crownWeights[j], 0);
// Above zero 86 % of the registered conifers and 30 % of the other trees.
export const coniferScore = (f) => f.reduce((s, v, j) => s + (v - coniferMeans[j]) * coniferWeights[j], 0);

// Everything of one layer that is accepted, less `inset` metres along its edge.
export function outline(layer, accept, inset = 0) {
  const c = createCanvas(n, n).getContext("2d"), paths = [], out = new Uint8Array(n * n);
  c.fillStyle = "#fff"; c.strokeStyle = "#000"; c.lineWidth = 2 * inset;
  for (let i = 0; i < (layer?.length ?? 0); i++) {
    const f = layer.feature(i), k = n / f.extent;
    if (f.type !== 3 || !accept(f.properties)) continue;
    const path = new Path2D();
    for (const ring of f.loadGeometry()) ring.forEach((p, j) => path[j ? "lineTo" : "moveTo"](p.x * k, p.y * k));
    c.fill(path, "evenodd");
    paths.push(path);
  }
  if (inset) for (const path of paths) c.stroke(path);
  const { data } = c.getImageData(0, 0, n, n);
  for (let i = 0; i < out.length; i++) out[i] = data[4 * i] > 200 ? 1 : 0;
  return out;
}

export function registered(key) {
  const file = "public/trees/" + key + ".bin", rows = [];
  if (!existsSync(file)) return rows;
  const b = read(file);
  for (let i = 0; i < b.length; i += 6) rows.push({ x: b.readUInt16LE(i) / 50, z: b.readUInt16LE(i + 2) / 50, genus: b[i + 4], size: b[i + 5] & 7 });
  return rows;
}
// Crowns that HSY's laser survey found near timber houses (bake-yard-trees.js).
export function surveyed(key) {
  const b = Buffer.from(tileProps(key).yards ?? "", "base64"), rows = [];
  for (let i = 0; i < b.length; i += 3) {
    const v = b[i] | b[i + 1] << 8 | b[i + 2] << 16;
    rows.push({ x: (v & 2047) + 0.5, z: (v >> 11 & 2047) + 0.5 });
  }
  return rows;
}

function learn() {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647, train = [], held = [];
  for (const [t, key] of tileKeys().entries()) {
    const f = crownFeatures(key), layers = tileLayers(key), set = t % 2 ? held : train;
    const house = outline(layers.building, () => true), near = new Uint8Array(n * n), trees = registered(key), crowns = surveyed(key);
    for (const { x, z } of [...trees, ...crowns]) for (let v = max(0, floor(z - 8)); v < min(n, z + 8); v++) near.fill(1, v * n + max(0, floor(x - 8)), v * n + min(n, floor(x + 8)));
    const add = (to, i, tree, name) => { if (f.seen(i) && !house[i]) to.push([f.at(i), tree, name]); };
    const pick = (mask, count, tree, name) => {
      const all = [];
      for (let i = 0; i < mask.length; i++) if (mask[i] && (tree || !near[i])) all.push(i);
      for (let j = 0; j < count && all.length; j++) add(set, all[floor(random() * all.length)], tree, name);
    };
    pick(outline(layers.landcover, (p) => p.class === "wood", 6), 500, 1, "wood");
    pick(outline(layers.landuse, (p) => p.class === "pitch", 4), 300, 0, "pitch");
    pick(outline(layers.landcover, (p) => ["grass", "meadow"].includes(p.subclass), 3), 300, 0, "lawn");
    const index = ({ x, z }) => min(n - 1, floor(z)) * n + min(n - 1, floor(x));
    for (const tree of trees) if (tree.size >= 3 && tree.size < 7) add(set, index(tree), 1, "register");
    // Never used for the weights, whatever the tile.
    for (const crown of crowns) add(held, index(crown), 1, "survey");
  }
  const m = 8, weights = new Float64Array(m), yes = train.filter((r) => r[1]).length, no = train.length - yes;
  const centre = Array.from(weights, (_, j) => j && train.reduce((s, r) => s + r[0][j], 0) / train.length);
  const spread = centre.map((c, j) => j ? sqrt(train.reduce((s, r) => s + (r[0][j] - c) ** 2, 0) / train.length) || 1 : 1);
  const rows = train.map(([f, tree]) => [f.map((v, j) => (v - centre[j]) / spread[j]), tree]);
  for (let round = 0; round < 600; round++) {
    const slope = new Float64Array(m);
    for (const [f, tree] of rows) {
      const error = (1 / (1 + Math.exp(-f.reduce((s, v, j) => s + v * weights[j], 0))) - tree) * 0.5 / (tree ? yes : no);
      for (let j = 0; j < m; j++) slope[j] += error * f[j];
    }
    for (let j = 0; j < m; j++) weights[j] -= 3 * slope[j];
  }
  const found = Array.from(weights, (w, j) => w / spread[j]);
  for (let j = 1; j < m; j++) found[0] -= found[j] * centre[j];
  console.log("crownWeights", found.map((v) => +v.toFixed(3)).join(", "));
  const share = {};
  for (const [f, , name] of held) { const s = share[name] ??= [0, 0]; s[1]++; if (f.reduce((a, v, j) => a + v * found[j], 0) > 0.5) s[0]++; }
  for (const [name, [a, b]] of Object.entries(share)) console.log(name, Math.round((100 * a) / b) + " % of", b, "taken for crowns");
}
if (process.argv[1] === fileURLToPath(import.meta.url)) learn();
