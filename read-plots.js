// node read-plots.js <folder> <tile ...> reads trees and hedges for bake-yards.js
// from what plot-sources.js fetched, into plots/<tile>.json: a tree is [x, z, size
// class of the register], a hedge its mapped line, in metres of the tile. The cars in that
// file stay as they are: looked at one by one, or taken over with --cars from what
// `find-cars.js --sure` left in the folder, after a look at its sheet.
//
// HSY's land cover of 2024 says where trees stand and in which class of height,
// beside and above streets too. In a closed canopy the photograph of 2025 tells
// one crown from the next: each is light on the side of the sun, dark between.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { tileLayers } from "./building-survey.js";
import { tileSize } from "./domain/grid.js";
import { landCover, outlines, photograph } from "./plot-sources.js";
import { outline, registered } from "./yard-crowns.js";

const n = tileSize * 2, { max, min, hypot, round } = Math;
// Metres to the nearest pixel outside of a mask.
function depth(inside) {
  const d = new Float32Array(n * n), side = 0.5, slant = Math.SQRT1_2;
  for (let i = 0; i < d.length; i++) d[i] = inside(i) ? 99 : 0;
  for (const s of [1, -1]) for (let k = 0; k < d.length; k++) {
    const i = s > 0 ? k : d.length - 1 - k, x = i % n, y = (i - x) / n, back = x - s, row = y - s;
    if (!d[i]) continue;
    if (back >= 0 && back < n) d[i] = min(d[i], d[i - s] + side);
    if (row < 0 || row >= n) continue;
    d[i] = min(d[i], d[i - s * n] + side);
    if (back >= 0 && back < n) d[i] = min(d[i], d[i - s * n - s] + slant);
    if (x + s >= 0 && x + s < n) d[i] = min(d[i], d[i - s * n + s] + slant);
  }
  return d;
}
function mean(from, r) {
  const across = new Float32Array(n * n), out = new Float32Array(n * n);
  const pass = (a, b, step, line) => {
    for (let k = 0; k < n; k++) for (let i = -r, sum = 0; i < n; i++) {
      if (i + r < n) sum += a[k * line + (i + r) * step];
      if (i - r - 1 >= 0) sum -= a[k * line + (i - r - 1) * step];
      if (i >= 0) b[k * line + i * step] = sum / (min(n - 1, i + r) - max(0, i - r) + 1);
    }
  };
  pass(from, across, 1, n);
  pass(across, out, n, 1);
  return out;
}

export async function treesOf(folder, key) {
  const from = await landCover(folder, key, n, 2), photo = await photograph(folder, key, n);
  const level = (i) => (from.tree20[i] > 127 ? 4 : from.tree15[i] > 127 ? 3 : from.tree10[i] > 127 ? 2 : from.tree2[i] > 127 ? 1 : 0);
  const light = new Float32Array(n * n);
  for (let i = 0; i < light.length; i++) light[i] = Math.log(0.06 + (photo[i * 4] * 0.26 + photo[i * 4 + 1] * 0.65 + photo[i * 4 + 2] * 0.09) / 255);
  const fine = mean(light, 3), wide = mean(light, 11);
  const edge = depth((i) => level(i) > 0), high = depth((i) => level(i) > 1);
  const house = outline(tileLayers(key).building, () => true), found = [];
  for (let y = 4; y < n - 4; y++) for (let x = 4; x < n - 4; x++) {
    const i = y * n + x;
    if (edge[i] < 1.4 || house[(y >> 1) * tileSize + (x >> 1)]) continue;
    // The sun stands in the south: the light side of a crown lies there.
    const wave = fine[i] - wide[i], score = min(edge[i], 5) / 5 + min(high[i], 4) / 6 + max(-0.4, min(0.5, wave));
    found.push([score, x / 2, y / 2, i]);
  }
  found.sort((a, b) => b[0] - a[0]);
  const cells = new Map(), rows = [], id = (x, z) => (x >> 3) * 256 + (z >> 3);
  const crowded = (x, z, r) => {
    for (let a = -8; a <= 8; a += 8) for (let b = -8; b <= 8; b += 8) for (const [u, v, q] of cells.get(id(x + a + 8, z + b + 8)) ?? []) if (hypot(u - x, v - z) < 0.85 * (r + q)) return true;
    return false;
  };
  const take = (x, z, r) => { const k = id(x + 8, z + 8); if (cells.has(k)) cells.get(k).push([x, z, r]); else cells.set(k, [[x, z, r]]); };
  for (const { x, z } of registered(key)) take(x, z, 2.4);
  for (const [, x, z, i] of found) {
    const r = min(5.2, max(1.7, edge[i] * 1.05, 1.2 + 0.8 * level(i)));
    if (crowded(x, z, r)) continue;
    take(x, z, r);
    rows.push([x, z, r < 2.3 ? 2 : r < 3.2 ? 3 : r < 4.3 ? 4 : 5]);
  }
  return rows;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { values: { cars: found }, positionals: [folder, ...keys] } = parseArgs({ allowPositionals: true, options: { cars: { type: "boolean" } } });
  for (const key of keys) {
    const file = `plots/${key}.json`, { cars: known = [] } = existsSync(file) ? JSON.parse(readFileSync(file)) : {};
    const cars = found ? JSON.parse(readFileSync(`${folder}/cars-${key}.json`)).map((car) => car.slice(0, 3)) : known;
    const trees = await treesOf(folder, key), hedges = outlines(folder, key).hedges.map((line) => line.map((p) => p.map((v) => round(v * 10) / 10)));
    const list = (name, rows) => `"${name}": [\n${rows.map((row) => JSON.stringify(row)).join(",\n")}\n]`;
    writeFileSync(file, `{\n${[["cars", cars], ["trees", trees], ["hedges", hedges]].map(([name, rows]) => list(name, rows)).join(",\n")}\n}\n`);
    console.log(key, cars.length, "cars,", trees.length, "trees,", hedges.length, "hedges", trees.reduce((s, t) => { s[t[2]] = (s[t[2]] ?? 0) + 1; return s; }, {}));
  }
}
