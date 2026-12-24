// Finds connected parts of the survey that hang in the air: over the ground,
// over the houses the map draws, and clear of every other part. Writes
// survey-feet.json, which survey-feet.js reads. Run it after a change to
// terrain.bin or public/city: node bake-survey-feet.js [--list]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { surveySheet, tileKeys, tileLayers } from "./building-survey.js";
import { extrude } from "./buildings.js";
import { localTile, tileSize } from "./domain/grid.js";
import { roofCells, roofStep } from "./domain/roof-grid.js";
import { sampleTile } from "./surface.js";
import known from "./survey-feet.json" with { type: "json" };
import { heightAt, loadTerrain } from "./terrain.js";
import { tileProps } from "./tile-props.js";

// Open roofs. The map too puts the underside of this one 5 m up, so it is no
// house without its walls. What carries it is in neither source.
const canopies = [[-1409, 2866]];
// Below this a part may as well stand on a slope that the 16 m ground grid cuts.
const gapLimit = 0.3, slack = 1;
const cell = (x, z) => Math.floor(x) * 65536 + Math.floor(z);

// The connected parts of all sheets of a tile, as lists of corners.
export function partsOf(sheets) {
  const faces = [], parent = [], corners = new Map();
  const root = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  sheets.forEach(({ vertices: v, indices }, sheet) => {
    for (let k = 0; k < indices.length; k += 3) {
      const id = faces.length, p = [0, 1, 2].map((n) => Array.from(v.subarray(indices[k + n] * 5, indices[k + n] * 5 + 3)));
      faces.push({ p, sheet });
      parent.push(id);
      for (const q of p) {
        const at = q.map((n) => Math.round(n * 50)).join();
        if (corners.has(at)) parent[root(id)] = root(corners.get(at)); else corners.set(at, id);
      }
    }
  });
  const parts = new Map();
  faces.forEach((face, i) => { const r = root(i); if (!parts.has(r)) parts.set(r, []); parts.get(r).push(face); });
  return [...parts.values()];
}

// Where a part is, in cells of a metre, with its span of height in each.
function spans(faces) {
  const cells = new Map();
  for (const { p: [a, b, c] } of faces) {
    const longest = Math.max(...[[a, b], [b, c], [c, a]].map(([p, q]) => Math.hypot(p[0] - q[0], p[2] - q[2]))), n = Math.max(1, Math.ceil(longest / 0.6));
    for (let i = 0; i <= n; i++) for (let j = 0; i + j <= n; j++) {
      const at = (d) => ((n - i - j) * a[d] + i * b[d] + j * c[d]) / n, key = cell(at(0), at(2)), y = at(1), span = cells.get(key);
      if (span) { span.lo = Math.min(span.lo, y); span.hi = Math.max(span.hi, y); } else cells.set(key, { x: at(0), z: at(2), lo: y, hi: y });
    }
  }
  return cells;
}

export function hangingParts(sheetsOf, houseRoof, ground, keys) {
  const all = [];
  for (const key of keys) for (const faces of partsOf(sheetsOf(key))) {
    const ys = faces.flatMap(({ p }) => p.map((q) => q[1]));
    all.push({ key, faces, cells: spans(faces), lo: Math.min(...ys), hi: Math.max(...ys) });
  }
  const town = new Map();
  for (const part of all) for (const [at, span] of part.cells) { if (!town.has(at)) town.set(at, []); town.get(at).push([part, span]); }
  // What stands holds up whatever touches it, also across the edge of a tile.
  const gap = (part) => {
    let least = Infinity;
    part.roof = -Infinity;
    for (const { x, z, lo } of part.cells.values()) {
      const roof = houseRoof(part.key, x, z, lo);
      part.roof = Math.max(part.roof, roof);
      least = Math.min(least, lo - Math.max(ground(x, z), roof));
    }
    return least;
  };
  const standing = all.filter((part) => (part.gap = gap(part)) <= gapLimit), held = new Set(standing);
  for (const part of standing) for (const { x, z } of part.cells.values())
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const [other, span] of town.get(cell(x + i, z + j)) ?? []) {
      const own = part.cells.get(cell(x, z));
      if (held.has(other) || span.lo > own.hi + 0.3 || span.hi < own.lo - 0.3) continue;
      held.add(other);
      standing.push(other);
    }
  // Two corners of the survey closed onto each other leave parts without a size.
  return all.filter((part) => !held.has(part) && part.cells.size > 1);
}

export async function survey(keys = tileKeys()) {
  const fetch = globalThis.fetch;
  globalThis.fetch = async (url) => new Response(readFileSync("public" + new URL(url, "http://bake").pathname));
  try { await loadTerrain(); } finally { globalThis.fetch = fetch; }
  const roofs = new Map();
  // The height of a mapped house below this point, where the survey has none.
  const houseRoof = (key, x, z, lo) => {
    const [a, b] = localTile(key);
    if (!roofs.has(key)) {
      const props = tileProps(key), mask = new Uint8Array(readFileSync(`public/city/${key}.mask`));
      roofs.set(key, { mask, drawn: extrude(tileLayers(key).building, key, sampleTile(a, b, heightAt), mask, [], props.finishes, props.ridges, props.roofs, { x: a * tileSize, z: b * tileSize, levels: props.levels, tops: props.heights }).heights });
    }
    const { mask, drawn } = roofs.get(key), i = Math.floor((z - b * tileSize) / roofStep) * roofCells + Math.floor((x - a * tileSize) / roofStep);
    // The raster rounds up.
    return drawn[i] > mask[i] && drawn[i] - 1 <= lo + 2 ? drawn[i] : -Infinity;
  };
  const sheets = (key) => { const list = []; for (let i = 0, s; (s = surveySheet(key, i)); i++) list.push(s); return list; };
  return hangingParts(sheets, houseRoof, heightAt, keys);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const feet = {}, list = process.argv.includes("--list");
  // Look at the survey as it came.
  if (!list) for (const path of Object.keys(known)) delete known[path];
  for (const { key, faces, lo, hi, gap, roof } of await survey()) {
    const points = faces.flatMap(({ p, sheet }) => p.map((q) => [...q, sheet]));
    const mean = (d) => points.reduce((sum, p) => sum + p[d], 0) / points.length, x = mean(0), z = mean(2);
    const open = canopies.some(([a, b]) => Math.hypot(a - x, b - z) < 30);
    console.log(key, Math.round(x), Math.round(z), `${faces.length} triangles, ${gap.toFixed(2)} m over the ground`, open ? "an open roof, stays" : "");
    if (open || list) continue;
    // A roof without walls lies down on the house below it.
    const rest = hi - lo < slack && roof > 0 ? roof + 0.1 : undefined;
    for (const sheet of new Set(points.map((p) => p[3]))) {
      const corners = new Map();
      for (const p of points) if (p[3] === sheet && p[1] < lo + slack) corners.set(Math.round(p[0] * 50) + "," + Math.round(p[2] * 50), [Math.round(p[0] * 50) / 50, Math.round(p[2] * 50) / 50, +(rest ?? heightAt(p[0], p[2]) - 1).toFixed(1)]);
      if (corners.size) (feet[`${key}-${sheet}`] ??= []).push({ below: +(lo + slack).toFixed(1), corners: [...corners.values()].flat() });
    }
  }
  if (!list) writeFileSync("survey-feet.json", "{\n" + Object.entries(feet).map(([path, parts]) => JSON.stringify(path) + ":" + JSON.stringify(parts)).join(",\n") + "\n}\n");
}
