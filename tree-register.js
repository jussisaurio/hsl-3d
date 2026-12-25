import { roofCell } from "./domain/roof-grid.js";
import { tileSize } from "./domain/grid.js";
import { shrub } from "./domain/foliage-atlas.js";
import { plotGround, plotTiles } from "./domain/plots.js";
import { openYards, yardTree } from "./domain/yards.js";
import files from "./asset-index.js";
import { assetFetch as fetch } from "./asset-url.js";
let index;
export async function streetTrees(key) {
  try {
    index ??= fetch("/trees/index.json", {
      signal: AbortSignal.timeout(6000),
    }).then(async (r) => {
      if (!r.ok) throw Error("Missing tree index");
      const data = await r.json();
      if (!files) return data;
      if (!data.trees || !data.counts) throw Error("Invalid tree index");
      Object.assign(files, data.trees);
      return data.counts;
    }).catch((error) => {
      index = null; // Another tile can retry after a transient failure.
      throw error;
    });
    const count = (await index)[key];
    if (!count) return;
    const response = await fetch("/trees/" + key + ".bin", {
      signal: AbortSignal.timeout(6500),
    });
    const bytes = await response.arrayBuffer();
    if (!response.ok || bytes.byteLength !== count * 6) throw Error(key);
    return new DataView(bytes);
  } catch (e) {
    console.warn("Tree register unavailable", key, e);
  }
}
// Crowns and pieces of the suburban yards (domain/yards.js), one file that the
// first tile outside the surveyed centre opens.
let yards;
export async function yardOf(key, register) {
  try {
    yards ??= fetch("/yards.bin", { signal: AbortSignal.timeout(8000) }).then(async (r) => {
      if (!r.ok) throw Error("Missing yards");
      return openYards(await r.arrayBuffer());
    }).catch((error) => { yards = null; throw error; });
    return (await yards).tile(key, register);
  } catch (e) {
    console.warn("Yards unavailable", key, e);
  }
}
// The surveyed ground of a tile (domain/plots.js). Without it the tile is drawn as
// the others are.
export async function plotsOf(key) {
  if (!plotTiles.has(key)) return;
  try {
    const r = await fetch("/plots/" + key + ".bin", { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw Error("Missing plots");
    return plotGround(await r.arrayBuffer());
  } catch (e) {
    console.warn("Plots unavailable", key, e);
  }
}
// Locations and size classes come from Puuatlas. Crown spread and height
// are estimates. Leave room under street crowns for the pedestrian corridor.
const widths = [3.04, 1.46, 2.1, 2.94, 3.83, 4.76, 5.43];
const heights = [4.95, 2.85, 3.76, 4.78, 5.93, 6.93, 7.92];
export function plantTrees(
  register,
  scattered,
  buildings,
  streetMask,
  occupied,
  yards,
  cover,
  water,
) {
  const records = [];
  const bins = new Map();
  const code = (i, j) => i + 256 * j;
  const building = (x, z) =>
    buildings?.[roofCell(x, z)];
  if (register)
    for (let i = 0; i < register.byteLength; i += 6) {
      const x = register.getUint16(i, true) / 50,
        z = register.getUint16(i + 2, true) / 50;
      const genus = register.getUint8(i + 4),
        info = register.getUint8(i + 5),
        size = info & 7;
      if (building(x, z) || occupied?.(x, z, 0.27)) continue;
      const t = Math.sin(x * 11 + z * 13);
      if (genus === shrub) {
        const r = 0.7 + 0.17 * size + 0.1 * t;
        records.push(x, z, r, 0.55 + 0.5 * r, shrub);
        continue;
      }
      const conifer = [4, 12, 15, 17, 18].includes(genus);
      const slender = conifer || genus === 3 || genus === 11;
      const fruit = [6, 9, 10, 14].includes(genus);
      const r =
        widths[size] * (slender ? 0.74 : fruit ? 0.85 : 1) * (1 + 0.065 * t);
      const h =
        heights[size] * (fruit ? 0.77 : slender ? 1.18 : 1) * (1 + 0.075 * t);
      // Scattered trees give way to registered ones, not to those of the yards.
      if (!(info & yardTree)) {
        const k = code(Math.floor(x / 9), Math.floor(z / 9));
        if (!bins.has(k)) bins.set(k, []);
        bins.get(k).push([x, z, (r + 3.45) ** 2]);
      }
      if (streetMask) streetMask[records.length / 5] = (info >> 3) & 1;
      records.push(x, z, r, h, genus);
    }
  const wet = water && inside(water);
  for (let n = 0; n < scattered.length; n += 2) {
    const x = scattered[n],
      z = scattered[n + 1];
    if (wet?.(x, z)) continue;
    if (building(x, z) || occupied?.(x, z, 0.27)) continue;
    const a = Math.floor(x / 9),
      b = Math.floor(z / 9);
    let covered = false;
    for (let i = a - 1; i <= a + 1 && !covered; i++)
      for (let j = b - 1; j <= b + 1 && !covered; j++)
        covered = bins
          .get(code(i, j))
          ?.some(([u, v, r]) => (u - x) ** 2 + (v - z) ** 2 < r);
    if (covered) continue;
    const r = 2 + ((x * 13) % 37) * 0.066;
    const t = ((x * 17 + z * 5) % 31) / 31;
    records.push(x, z, r, r * (1.21 + 0.32 * t), 0);
  }
  // Three bytes per estimated yard tree. Keep registered trunks first
  // so every street flag still indexes the original register.
  if (yards) {
    const bytes = atob(yards);
    for (let i = 0; i < bytes.length; i += 3) {
      const bits =
        bytes.charCodeAt(i) |
        (bytes.charCodeAt(i + 1) << 8) |
        (bytes.charCodeAt(i + 2) << 16);
      const x = (bits & 2047) + 0.5,
        z = ((bits >>> 11) & 2047) + 0.5,
        band = bits >>> 22;
      if (building(x, z) || occupied?.(x, z, 1.5)) continue;
      const t = Math.sin(x * 11 + z * 13);
      const h = 3.25 + band * 2.35 + 0.46 * t;
      records.push(x, z, 2.25 + band * 0.77 + 0.25 * t, h, 0);
    }
  }
  if (cover) shrubs(cover, records, (x, z) => building(x, z) || occupied?.(x, z, 0.8));
  return new Float32Array(records);
}

// The outlines of mapped woods and reeds reach over the shore. A tree there
// would stand in the sea, on an islet that the day map paints as its crown.
function inside(layer) {
  const areas = [];
  for (let i = 0; i < layer.length; i++) {
    const f = layer.feature(i), k = tileSize / f.extent;
    if (f.type !== 3) continue;
    const rings = f.loadGeometry().map((ring) => Float64Array.from(ring.flatMap((p) => [p.x * k, p.y * k])));
    let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    for (const ring of rings) for (let j = 0; j < ring.length; j += 2) {
      x0 = Math.min(x0, ring[j]); x1 = Math.max(x1, ring[j]);
      z0 = Math.min(z0, ring[j + 1]); z1 = Math.max(z1, ring[j + 1]);
    }
    areas.push({ rings, x0, z0, x1, z1 });
  }
  return (x, z) => areas.some(({ rings, x0, z0, x1, z1 }) => {
    if (x < x0 || x > x1 || z < z0 || z > z1) return false;
    let odd = false;
    for (const ring of rings) for (let j = 0, h = ring.length - 2; j < ring.length; h = j, j += 2)
      if (ring[j + 1] > z !== ring[h + 1] > z && x < ((ring[h] - ring[j]) * (z - ring[j + 1])) / (ring[h + 1] - ring[j + 1]) + ring[j]) odd = !odd;
    return odd;
  });
}

// Bushes stand where the map marks scrub or a shrubbery, close together in a
// narrow bed and as taller thickets on open ground. The map gives only the
// outline, so their spacing and size are estimates.
function shrubs(layer, records, taken) {
  const { ceil, max, min, sqrt, sin, abs } = Math;
  for (let i = 0; i < layer.length; i++) {
    const f = layer.feature(i);
    if (f.properties.subclass !== "scrub" && f.properties.subclass !== "shrubbery") continue;
    const k = tileSize / f.extent, rings = f.loadGeometry();
    let x0 = tileSize, z0 = tileSize, x1 = 0, z1 = 0, area = 0;
    for (const ring of rings) for (let j = 0; j < ring.length; j++) {
      const a = ring[j], b = ring[(j + 1) % ring.length];
      area += (a.x * b.y - b.x * a.y) * k * k * 0.5;
      x0 = min(x0, a.x * k); x1 = max(x1, a.x * k);
      z0 = min(z0, a.y * k); z1 = max(z1, a.y * k);
    }
    const inside = (x, z) => {
      let odd = false;
      for (const ring of rings) for (let j = 0, h = ring.length - 1; j < ring.length; h = j++) {
        const a = ring[j], b = ring[h];
        if (a.y * k > z !== b.y * k > z && x < ((b.x - a.x) * (z / k - a.y) / (b.y - a.y) + a.x) * k) odd = !odd;
      }
      return odd;
    };
    const step = min(7.5, max(2.6, sqrt(abs(area)) / 3.6)), size = 0.5 * step + 0.1;
    for (let u = ceil(max(0, x0) / step); u * step < min(tileSize, x1); u++)
      for (let v = ceil(max(0, z0) / step); v * step < min(tileSize, z1); v++) {
        const t = sin(u * 12.9 + v * 78.2) * 437.5, a = t - Math.floor(t), b = (a * 57) % 1;
        const x = (u + 0.7 * (a - 0.5)) * step, z = (v + 0.7 * (b - 0.5)) * step;
        if (x < 0 || z < 0 || x >= tileSize || z >= tileSize || !inside(x, z) || taken(x, z)) continue;
        records.push(x, z, size * (0.8 + 0.4 * b), (0.5 + 0.42 * size) * (0.8 + 0.4 * a), shrub);
      }
  }
}

// Project neighbouring crowns toward the sun. A short tree to the
// north-west of a tall tree gets less direct light, even when both
// are outside the detailed shadow camera. Coordinates are tile-local.
export function crownLight(trees) {
  const count = trees.length / 5,
    light = new Uint8Array(count);
  const bins = new Int32Array(80 * 80).fill(-1),
    next = new Int32Array(count);
  const index = (i) =>
    Math.floor(trees[i] / 16) + 1 + 80 * (1 + Math.floor(trees[i + 1] / 16));
  for (let i = 0; i < trees.length; i += 5) {
    const b = index(i);
    next[i / 5] = bins[b];
    bins[b] = i;
  }
  for (let i = 0; i < trees.length; i += 5) {
    const b = index(i),
      r = trees[i + 2],
      h = trees[i + 3];
    let shade = 0;
    for (let a = -1; a <= 1; a++)
      for (let c = -1; c <= 1; c++)
        for (let j = b + a * 80 + c, k = bins[j]; k >= 0; k = next[k / 5]) {
          if (k === i) continue;
          const dx = trees[k] - trees[i],
            dz = trees[k + 1] - trees[i + 1];
          const reach = trees[k + 2] + r * 0.78;
          if (dx * dx + dz * dz > 256) continue;
          const toward = dx * 0.8 + dz * 0.6,
            side = dx * 0.6 - dz * 0.8;
          const height = trees[k + 3] * 1.65 - h * 1.52;
          const gap = Math.max(0, toward * 0.743 - height * 0.669);
          const overlap = Math.max(
            0,
            1 - (side * side + gap * gap) / (reach * reach),
          );
          shade += overlap * Math.min(1, Math.max(0, 0.35 + toward / reach));
        }
    light[i / 5] = Math.round(255 / (1 + 0.58 * shade));
  }
  return light;
}

// Quantise the vector to the nearest street light in 75 cm cells. The
// nonzero codes fit in twelve bits, leaving eleven fraction bits for green.
export function lampCells(trees, lamps) {
  const bins = new Map(),
    codes = new Uint16Array(trees.length / 5);
  const bin = (x, z) => Math.floor(x / 24) + 64 * Math.floor(z / 24);
  for (let i = 0; i < lamps.length; i += 3) {
    const angle = lamps[i + 2] / 100;
    const x = lamps[i] + 0.92 * Math.cos(angle),
      z = lamps[i + 1] - 0.92 * Math.sin(angle);
    const k = bin(x, z);
    if (!bins.has(k)) bins.set(k, []);
    bins.get(k).push(x, z);
  }
  for (let i = 0; i < trees.length; i += 5) {
    const x = trees[i],
      z = trees[i + 1],
      b = bin(x, z);
    let best = 22 * 22;
    for (let a = -1; a <= 1; a++)
      for (let c = -1; c <= 1; c++) {
        const bucket = bins.get(b + a * 64 + c);
        if (!bucket) continue;
        for (let j = 0; j < bucket.length; j += 2) {
          const dx = bucket[j] - x,
            dz = bucket[j + 1] - z;
          const d = dx * dx + dz * dz;
          if (d >= best) continue;
          best = d;
          codes[i / 5] =
            32 + Math.round(dx / 0.75) + 64 * (32 + Math.round(dz / 0.75));
        }
      }
  }
  return codes;
}
