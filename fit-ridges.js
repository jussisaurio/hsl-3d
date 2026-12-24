// Offline only, fed by bake-ridges.py with the triangles of the city model.
// Writes how high each footprint is and how its roof slopes.
// Use the vector footprint itself as the mask, so mismatched outlines,
// adjacent buildings and gardens aren't assumed to belong to one house.
import { readFileSync as read } from "node:fs";
import { houseLevels } from "./bake-levels.js";
import { facade, readFinish } from "./building-style.js";
import { modelHeight, modelSurface, packHeights, storeyTable, surveyFootprints } from "./fit-heights.js";
import { pitch } from "./pitched-roof.js";
import { fitProfile } from "./roof-profile.js";
import { readTopic, saveTopic } from "./tile-props.js";
import { localTile, tileSize } from "./domain/grid.js";

const raw = read(process.argv[2] ?? 0);
if (!raw.length || raw.length % 36) throw Error("Incomplete triangles");
const surface = modelSurface(new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4));
function fit(p, x0, z0, height) {
  const xs = p.map((q) => q.x),
    zs = p.map((q) => q.y),
    samples = [];
  let total = 0,
    interior = 0,
    coveredInterior = 0;
  const left = Math.min(...xs),
    right = Math.max(...xs),
    start = Math.min(...zs),
    end = Math.max(...zs);
  if (
    left < 0 ||
    start < 0 ||
    right > tileSize ||
    end > tileSize ||
    right - left > 80 ||
    end - start > 80
  )
    return;
  for (let z = Math.ceil(start - 0.5) + 0.5; z < end; z++) {
    for (let x = Math.ceil(left - 0.5) + 0.5; x < right; x++) {
      let inside = false,
        edge = false;
      for (let a = p.at(-1), i = 0; i < p.length; a = p[i++]) {
        const b = p[i];
        // Ignore the outer metre only for the coverage check. It often
        // contains sky where a mapped overhang extends past survey walls.
        const dx = b.x - a.x,
          dz = b.y - a.y;
        const t = Math.max(
          0,
          Math.min(
            1,
            ((x - a.x) * dx + (z - a.y) * dz) / (dx * dx + dz * dz || 1),
          ),
        );
        if ((x - a.x - t * dx) ** 2 + (z - a.y - t * dz) ** 2 < 1) edge = true;
        if (
          a.y > z != b.y > z &&
          x < a.x + ((b.x - a.x) * (z - a.y)) / (b.y - a.y)
        )
          inside = !inside;
      }
      if (!inside) continue;
      total++;
      const h = surface.roofAt(x0 + x, z0 + z);
      if (!edge) {
        interior++;
        if (Number.isFinite(h)) coveredInterior++;
      }
      if (Number.isFinite(h)) samples.push({ x, z, h });
    }
  }
  if (samples.length < 32 || samples.length < 0.68 * total) return;
  if (
    samples.length < 0.88 * total &&
    (interior < 20 || coveredInterior < 0.96 * interior)
  )
    return;
  return fitProfile(p, height, samples);
}
const covered = JSON.parse(read("public/city/index.json")), finishes = readTopic("finishes");
const houses = await surveyFootprints(surface), storeys = storeyTable(houses);
// A tile edge cuts some houses, and each tile saw only its own piece. The piece
// with the most roof decides for all, from the roof of all.
const byName = new Map(houses.map((house) => [house.key + "/" + house.id, house])), cut = [];
for (const parts of (await houseLevels()).joined) {
  const pieces = parts.map(({ key, id }) => byName.get(key + "/" + id)).sort((a, b) => (b.samples?.length ?? 0) - (a.samples?.length ?? 0));
  if (pieces[0].samples) pieces[0].samples = pieces.flatMap((piece) => piece.samples ?? []).sort((a, b) => a - b);
  cut.push(pieces);
}
const heights = {}, ridges = {}, sloped = new Set(), counts = { model: 0, storeys: 0, map: 0, none: 0, gables: 0, flat: 0, added: 0 };
for (const house of houses) {
  const { key, id, rings, base, under } = house, [column, row] = localTile(key);
  const tops = (heights[key] ??= new Map()), set = (h) => { tops.set(id, Math.round(h * 10) / 10); return tops.get(id); };
  tops.count = (tops.count ?? 0) + 1;
  // Parts that stand on others were drawn by hand, and so was what carries them.
  if (base || under) { counts.map++; continue; }
  const p = rings[0].slice(0, -1).map(([x, y]) => ({ x, y })), { family } = readFinish(finishes[key][id], key, id);
  const simple = rings.length === 1, slopes = (h) => simple && pitch(p, h, family);
  if (!house.samples) {
    const h = storeys.of(house);
    if (h) set(h);
    counts[h ? "storeys" : house.height === 5 || house.height === 9 ? "none" : "map"]++;
    continue;
  }
  counts.model++;
  const peak = modelHeight(house, 0.97), roof = simple && peak >= 3.8 && peak <= 30 && p.length < 65
    ? fit(p, column * tileSize, row * tileSize, peak) : undefined;
  let level = false;
  if (roof) {
    const old = slopes(set(peak));
    counts.gables++;
    if (!old) counts.added++;
  } else {
    // Without a clear gable the page still guesses one on small houses, so give
    // it a ridge to hang it on. A flat roof, or a box, is as high as its middle.
    // The finish follows from the height, so the height must not ask for it.
    const ridge = Math.round(modelHeight(house, 0.9) * 10) / 10;
    if (roof === undefined && simple && (pitch(p, ridge) || pitch(p, ridge, facade.timber))) { set(ridge); sloped.add(house); }
    else level = !!slopes(set(modelHeight(house, 0.5)));
    if (level) counts.flat++;
  }
  // The survey draws its own roofs.
  if (!covered[key] && (roof || level)) (ridges[key] ??= {})[id] = roof || 0;
}
for (const [main, ...others] of cut) for (const house of others) {
  const { key, id, rings } = house, height = heights[main.key].get(main.id), p = rings[0].slice(0, -1).map(([x, y]) => ({ x, y }));
  if (height === undefined) heights[key].delete(id); else heights[key].set(id, height);
  if (ridges[key]) delete ridges[key][id];
  const { family } = readFinish(finishes[key][id], key, id);
  if (height !== undefined && !covered[key] && !sloped.has(main) && rings.length === 1 && pitch(p, height, family)) (ridges[key] ??= {})[id] = 0;
}
for (const [name, rows] of Object.entries(storeys.table)) console.log(name.padEnd(7), Object.entries(rows).map(([n, h]) => n + ": " + h.toFixed(1)).join("  "));
console.log(counts);
saveTopic("heights", Object.fromEntries(Object.entries(heights).map(([key, tops]) => [key, packHeights(tops.count, tops)])));
saveTopic("ridges", ridges);
