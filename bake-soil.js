// node bake-soil.js writes props/soil.json: what lies on the ground where the
// map says nothing, in cells of five metres, read from the 2025 orthophotos.
// Needs dwebp. Run it again when the photographs or the map change.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createCanvas, ImageData, Path2D } from "@napi-rs/canvas";
import { packSoil, soil, soilSide } from "./domain/soil.js";
import { tileLayers } from "./building-survey.js";
import { localTile, tileSize } from "./domain/grid.js";
import { saveTopic } from "./tile-props.js";

Object.assign(globalThis, { OffscreenCanvas: function (w, h) { return createCanvas(w, h); }, ImageData, Path2D });
const { paintCover } = await import("./ground-cover.js");
const metres = tileSize / soilSide, unknown = 255;

export function photograph(key) {
  const pam = execFileSync("dwebp", ["-quiet", "-pam", "public/ortho/" + key + ".webp", "-o", "-"], { maxBuffer: 1 << 28 });
  const at = pam.indexOf("ENDHDR\n") + 7, size = +/WIDTH (\d+)/.exec(pam.subarray(0, at).toString())[1];
  return { data: pam.subarray(at), size };
}

// Limits from places that the map does name: of the lawns 73 % and of the
// woods 85 % show this much leaf, of the paved squares 16 % and of roofs 7 %.
export function readSoil({ data, size }, known = () => "") {
  const silent = (x, z) => !known(x, z);
  const cells = new Uint8Array(soilSide * soilSide), scale = size / soilSide;
  for (let j = 0; j < soilSide; j++) for (let i = 0; i < soilSide; i++) {
    let r = 0, g = 0, b = 0, n = 0;
    for (let y = Math.floor(j * scale); y < Math.floor((j + 1) * scale); y++)
      for (let x = Math.floor(i * scale); x < Math.floor((i + 1) * scale); x++) {
        const o = (y * size + x) * 4;
        // Roads, water and the edge of the survey are masked.
        if (data[o + 3] < 40 || !silent((x + 0.5) * tileSize / size, (y + 0.5) * tileSize / size)) continue;
        r += data[o]; g += data[o + 1]; b += data[o + 2]; n++;
      }
    const light = (r * 0.26 + g * 0.65 + b * 0.09) / n / 255, leaf = (2 * g - r - b) / n / 255 / light, warm = (r - b) / n / 255 / light;
    cells[j * soilSide + i] = enclosed(i, j, known) ? soil.hard : n < scale * scale * 0.3 ? unknown :
      leaf > 0.065 ? soil.lawn :
      // Shade is blue and shows nothing.
      light < 0.2 || (light < 0.3 && warm < -0.03) ? unknown :
      light > 0.4 && warm > 0.1 ? soil.sand : soil.hard;
  }
  return cells;
}

// In a narrow yard the photograph shows the roofs that lean over it.
function enclosed(i, j, known) {
  let houses = 0;
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {
    const u = (i + x + 0.5) * metres, v = (j + y + 0.5) * metres;
    if (u > 0 && v > 0 && u < tileSize && v < tileSize && known(u, v) === "house") houses++;
  }
  return houses > 13;
}

// The most common kind around a cell. Narrow shade and the ground beside a wall
// take after what lies next to them, and wide shade counts as hard.
export function settle(cells, passes = 3) {
  for (let pass = 0; pass < passes + 2; pass++) {
    const next = cells.slice();
    for (let j = 0; j < soilSide; j++) for (let i = 0; i < soilSide; i++) {
      const votes = [0, 0, 0], own = cells[j * soilSide + i];
      if (pass >= passes && own !== unknown) continue;
      for (let y = Math.max(0, j - 1); y <= Math.min(soilSide - 1, j + 1); y++) for (let x = Math.max(0, i - 1); x <= Math.min(soilSide - 1, i + 1); x++) {
        const k = cells[y * soilSide + x];
        if (k !== unknown) votes[k] += x === i && y === j ? 1.5 : 1;
      }
      const best = votes.indexOf(Math.max(...votes));
      if (votes[best]) next[j * soilSide + i] = best;
    }
    cells = next;
  }
  cells = cells.map((k) => (k === unknown ? soil.hard : k));
  // Spots of less than 150 square metres are cars, crowns and glare.
  const seen = new Uint8Array(cells.length);
  for (let i = 0; i < cells.length; i++) {
    if (seen[i]) continue;
    const spot = [i], around = [0, 0, 0];
    seen[i] = 1;
    for (const at of spot) for (const [j, inside] of [[at - 1, at % soilSide > 0], [at + 1, at % soilSide < soilSide - 1], [at - soilSide, at >= soilSide], [at + soilSide, at < cells.length - soilSide]]) {
      if (!inside) continue;
      if (cells[j] !== cells[i]) around[cells[j]]++;
      else if (!seen[j]) { seen[j] = 1; spot.push(j); }
    }
    if (spot.length < 6) for (const at of spot) cells[at] = around.indexOf(Math.max(...around));
  }
  return cells;
}

// The old paving of a harbour is as warm and light as sand. The photographs show
// cars and lorries on it. Its colour (light 0.60, warm 0.13 in the middle of 252
// cells) is that of the squares that the map calls paved (0.58 and 0.12), which
// are drawn as setts, and not that of the asphalt beside it (0.54 and 0.06).
// Looked at one by one, two walls have bare ground behind them: the filled land at
// Jätkäsaari and the landing at Suomenlinna with its paths and shrubs.
export const quayDepth = 60, bareWalls = new Set([653692302, 117426265]);
// `seen` tells which cells the photograph shows on ground that the map leaves
// open: 1 shown, 0 masked, undefined for ground that the map names. A masked
// stretch takes the kind that is shown most along its edge.
export function paveQuays(cells, key, walls, seen = () => 1) {
  const [column, row] = localTile(key), out = cells.slice(), reach = Math.ceil(quayDepth / metres), zone = new Uint8Array(cells.length);
  const at = (v, tile) => (v - tile * tileSize) / metres - 0.5;
  for (const [id, line] of walls) for (let n = 1; n < line.length && !bareWalls.has(id); n++) {
    const [a, b] = [line[n - 1], line[n]], steps = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / metres) || 1;
    for (let s = 0; s <= steps; s++) {
      const x = at(a[0] + (b[0] - a[0]) * s / steps, column), y = at(a[1] + (b[1] - a[1]) * s / steps, row);
      for (let j = Math.max(0, Math.ceil(y - reach)); j <= Math.min(soilSide - 1, y + reach); j++)
        for (let i = Math.max(0, Math.ceil(x - reach)); i <= Math.min(soilSide - 1, x + reach); i++)
          if (Math.hypot(i - x, j - y) * metres < quayDepth) zone[j * soilSide + i] = 1;
    }
  }
  for (let i = 0; i < out.length; i++) if (zone[i] && out[i] === soil.sand) out[i] = soil.setts;
  const done = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) {
    if (!zone[i] || done[i] || seen(i) !== 0) continue;
    const part = [i], votes = [0, 0, 0, 0];
    done[i] = 1;
    for (const k of part) for (const [j, inside] of [[k - 1, k % soilSide > 0], [k + 1, k % soilSide < soilSide - 1], [k - soilSide, k >= soilSide], [k + soilSide, k < out.length - soilSide]]) {
      if (!inside) continue;
      if (seen(j) === 1) votes[out[j]]++;
      else if (seen(j) === 0 && zone[j] && !done[j]) { done[j] = 1; part.push(j); }
    }
    const most = votes.indexOf(Math.max(...votes));
    if (votes[most]) for (const k of part) out[k] = most;
  }
  // The rim of the mask leaves threads of one cell. The most common kind around
  // a cell wins, as in settle(), and only open ground has a vote.
  let last = out;
  for (let pass = 0; pass < 3; pass++) {
    const next = last.slice();
    for (let i = 0; i < next.length; i++) {
      if (!zone[i] || seen(i) === undefined) continue;
      const votes = [0, 0, 0, 0], x = i % soilSide, y = Math.floor(i / soilSide);
      for (let v = Math.max(0, y - 1); v <= Math.min(soilSide - 1, y + 1); v++) for (let u = Math.max(0, x - 1); u <= Math.min(soilSide - 1, x + 1); u++)
        if (seen(v * soilSide + u) !== undefined) votes[last[v * soilSide + u]] += u === x && v === y ? 1.5 : 1;
      next[i] = votes.indexOf(Math.max(...votes));
    }
    last = next;
  }
  // The middle of a cell at the edge can lie in the water or in a house. Its
  // open part continues the ground beside it.
  let sure = Uint8Array.from(last, (_, i) => seen(i) !== undefined);
  for (let pass = 0; pass < 2; pass++) {
    const next = last.slice(), more = sure.slice();
    for (let i = 0; i < next.length; i++) {
      if (!zone[i] || sure[i]) continue;
      const votes = [0, 0, 0, 0], x = i % soilSide, y = Math.floor(i / soilSide);
      for (let v = Math.max(0, y - 1); v <= Math.min(soilSide - 1, y + 1); v++) for (let u = Math.max(0, x - 1); u <= Math.min(soilSide - 1, x + 1); u++)
        if (sure[v * soilSide + u]) votes[last[v * soilSide + u]] += u === x || v === y ? 2 : 1;
      const best = votes.indexOf(Math.max(...votes));
      if (votes[best]) { next[i] = best; more[i] = 1; }
    }
    last = next; sure = more;
  }
  return last;
}

const open = (i, silent) => silent(((i % soilSide) + 0.5) * metres, (Math.floor(i / soilSide) + 0.5) * metres);

// Cells that nobody asks for continue the run before them.
function thin(cells, silent) {
  const reach = [0.1, 0.5, 0.9], asked = (i, j) => {
    for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) for (const a of reach) for (const b of reach) {
      const u = (i + x + a) * metres, v = (j + y + b) * metres;
      if (u >= 0 && v >= 0 && u < tileSize && v < tileSize && silent(u, v)) return true;
    }
  };
  for (let i = 1; i < cells.length; i++) if (cells[i] !== cells[i - 1] && !asked(i % soilSide, Math.floor(i / soilSide))) cells[i] = cells[i - 1];
  return cells;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const topic = {}, share = [0, 0, 0, 0], { walls } = JSON.parse(readFileSync("public/harbor.json"));
  for (const file of readdirSync("public/tiles").sort()) {
    if (!file.endsWith(".pbf")) continue;
    const key = file.slice(0, -4), { known } = paintCover(tileLayers(key)).ground, silent = (x, z) => !known(x, z);
    const raw = readSoil(photograph(key), known);
    const cells = paveQuays(settle(raw), key, walls, (i) => open(i, silent) ? +(raw[i] !== unknown) : undefined);
    for (let i = 0; i < cells.length; i++) if (open(i, silent)) share[cells[i]]++;
    topic[key] = packSoil(thin(cells, silent));
  }
  saveTopic("soil", topic);
  console.log(Object.fromEntries(Object.keys(soil).slice(0, 4).map((name, i) => [name, (share[i] / share.reduce((a, b) => a + b)).toFixed(3)])));
}
