import { readFileSync, writeFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { extrude } from "./buildings.js";
import { tileProps } from "./tile-props.js";
import { roads } from "./road-strips.js";
import { footways } from "./footways.js";
import { forEachFootway } from "./domain/footway.js";
import { sampleTile } from "./surface.js";
import { plantTrees } from "./tree-register.js";
import { tileSize, localTile } from "./domain/grid.js";
import { recordFloats } from "./wall-record.js";
import { readSheet } from "./survey-sheet.js";
import { wallFrames } from "./wall-frames.js";
import { spruce } from "./domain/christmas-square.js";

// Where the Christmas lights hang: from wall to wall across the shopping
// streets, in the trees of Esplanadi, on lamp posts and beside shop doors.
// Reads the committed tiles, so rerun it when streets, walls or trees change.
//   node bake-christmas.js
// Which bay of a front holds its door follows from its photograph, so those
// come from the browser: tools/shop-doors.js writes christmas-doors.json.
const tiles = ["9327-4742"];
const grey = { data: new Uint8ClampedArray(512 * 512 * 4).fill(110), width: 512, height: 512 };
const surveyed = JSON.parse(readFileSync("public/city/index.json"));
const round = (v) => Math.round(v * 100) / 100;

// Centre lines, west to east or north to south. Grand streets carry the full
// garland, the others a single string.
const streets = [
  { grand: true, every: 25, path: [[655, 588], [383, 601], [358, 602], [163, 612], [140, 621], [112, 641]] },
  { every: 19, path: [[356, 505], [364, 592], [365, 604], [371, 726]] },
  { every: 19, path: [[465, 506], [468, 588], [476, 724]] },
  { every: 19, path: [[213, 512], [224, 719]] },
];

function load() {
  const walls = [], trees = [], lamps = [], lanes = [];
  const canopies = JSON.parse(readFileSync("public/canopies.json"));
  const counts = JSON.parse(readFileSync("public/trees/index.json"));
  for (const key of tiles) {
    const [col, row] = localTile(key), ox = col * tileSize, oz = row * tileSize;
    const layers = new VectorTile(new PbfReader(readFileSync(`public/tiles/${key}.pbf`))).layers;
    const props = tileProps(key);
    const mask = readFileSync(`public/city/${key}.mask`);
    const { heights, frames } = extrude(layers.building, key, sampleTile(0, 0, () => 0), mask, canopies[key], props.finishes, props.ridges, props.roofs, { x: 0, z: 0, tops: props.heights });
    const { occupied, curb } = roads(layers.transportation, props.lamps, key);
    const stand = (records, x0, z0) => {
      for (let o = 0; o < records.length; o += recordFloats) {
        const [x, z, base, , tx, tz, width, height] = records.subarray(o, o + 8);
        if (width > 0.5) walls.push({ x: x + x0, z: z + z0, tx, tz, width, base, top: base + height });
      }
    };
    stand(frames, ox, oz);
    // Surveyed walls hold scene coordinates already.
    for (let i = 0; i < (surveyed[key]?.parts ?? 0); i++) {
      const name = key + "-" + i, bytes = readFileSync(`public/city/${name}.bin`);
      stand(wallFrames(readSheet(Uint8Array.from(bytes).buffer, key, name), grey).records, 0, 0);
    }
    const register = counts[key] && new DataView(new Uint8Array(readFileSync(`public/trees/${key}.bin`)).buffer);
    const planted = plantTrees(register, props.grove, heights, undefined, occupied, props.yards);
    for (let i = 0; i < planted.length; i += 5)
      trees.push([planted[i] + ox, planted[i + 1] + oz, planted[i + 2], planted[i + 3], planted[i + 4], planted[i], planted[i + 1], i]);
    for (let i = 0; i < curb.length; i += 3) lamps.push([curb[i] + ox, curb[i + 1] + oz, curb[i + 2] / 100]);
    forEachFootway(footways(layers.transportation, key, heights), (a, b, u, v) => lanes.push([a + ox, b + oz, u + ox, v + oz]));
  }
  return { walls, trees, lamps, lanes };
}
// Distance along a ray to the nearest wall that is tall enough to hang from.
function wallAhead(walls, x, z, dx, dz, reach, tall) {
  let best = reach;
  for (const w of walls) {
    if (w.top < tall || w.base > 7) continue;
    const det = dx * w.tz - dz * w.tx;
    if (Math.abs(det) < 0.2) continue;
    const t = ((w.x - x) * w.tz - (w.z - z) * w.tx) / det;
    const s = ((w.x - x) * dz - (w.z - z) * dx) / det;
    if (t > 0.5 && t < best && s > -0.05 && s < w.width + 0.05) best = t;
  }
  return best < reach ? best : 0;
}
const toLane = (x, z, [a, b, u, v]) => {
  const d = Math.hypot(u - a, v - b) || 1, t = Math.max(0, Math.min(d, ((x - a) * (u - a) + (z - b) * (v - b)) / d));
  return Math.hypot(a + (t * (u - a)) / d - x, b + (t * (v - b)) / d - z);
};

export function decorate() {
  const { walls, trees, lamps, lanes } = load();
  const doors = JSON.parse(readFileSync("christmas-doors.json"));
  const garlands = [];
  for (const { grand = false, every, path } of streets) {
    let carry = every * 0.4;
    for (let i = 1; i < path.length; i++) {
      const [a, b] = path[i - 1], [u, v] = path[i];
      const length = Math.hypot(u - a, v - b), dx = (u - a) / length, dz = (v - b) / length;
      for (; carry < length; carry += every)
        // Step aside where a side street leaves nothing to hang from.
        for (const shift of [0, 4, -4, 8, -8]) {
          const x = a + dx * (carry + shift), z = b + dz * (carry + shift);
          const left = wallAhead(walls, x, z, dz, -dx, 17, 11), right = wallAhead(walls, x, z, -dz, dx, 17, 11);
          if (!left || !right || left + right > 27) continue;
          garlands.push([x + dz * left, z - dx * left, x - dz * right, z + dx * right].map(round).concat(+grand));
          break;
        }
      carry -= length;
    }
  }
  const along = (x, z, reach, all = streets) => all.some(({ path }) => path.some((p, i) => i && toLane(x, z, [...path[i - 1], ...p]) < reach));
  const park = trees.filter(([x, z, r]) => x > 236 && x < 668 && z > 722 - (x - 480) * 0.052 && z < 800 - (x - 480) * 0.052 && r > 2.4)
    .map(([x, z, r, h, genus, lx, lz, turn]) => [round(x), round(z), round(r), round(h), genus, turn]);
  const ring = ([x, z]) => Math.max(Math.abs(x - spruce.x) - 66, Math.abs(z - 530) - 42) < 0;
  const esplanadi = [{ path: [[262, 742], [660, 722]] }, { path: [[262, 808], [660, 788]] }];
  const wreaths = lamps.filter(([x, z]) => along(x, z, 13, streets.slice(0, 1)) || along(x, z, 11, esplanadi) || ring([x, z]))
    .map((p) => p.map(round));
  // Lanterns stand on both sides of some shop doors, off the walking lanes.
  const lanterns = [];
  for (const [x, z, nx, nz] of doors) {
    if (!along(x, z, 15) || lanterns.some((p) => Math.hypot(p[0] - x, p[1] - z) < 26)) continue;
    const spots = [-1.25, 1.25].map((s) => [x + nx * 0.42 - nz * s, z + nz * 0.42 + nx * s]);
    if (spots.some(([u, v]) => lanes.some((lane) => toLane(u, v, lane) < 1))) continue;
    lanterns.push([round(x), round(z), round(nx * 1000) / 1000, round(nz * 1000) / 1000]);
  }
  return { garlands, trees: park, wreaths, lanterns };
}
if (process.argv[1]?.endsWith("bake-christmas.js")) {
  const plan = decorate();
  writeFileSync("christmas-plan.json", JSON.stringify(plan).replaceAll("]],", "]],\n") + "\n");
  console.log(Object.entries(plan).map(([k, v]) => k + " " + v.length).join(", "), plan.garlands.filter((g) => g[4]).length + " grand");
}
