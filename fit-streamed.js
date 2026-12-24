// Offline only, fed by bake-ridges.py --streamed with the triangles of the city
// model for all of Helsinki. Tiles outside the bundle come from the pinned map
// snapshot, so their footprints keep their numbers. Writes the measured heights
// into public/suburbs.json. The page loads it with the first streamed tile.
import { existsSync, mkdirSync, openSync, readSync, closeSync, fstatSync, readFileSync as read, writeFileSync as save } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { bounds, tileKey, tileSize } from "./domain/grid.js";
import { bundledTile, regionalTileURL } from "./domain/map-source.js";
import { modelHeight, modelSurface, packHeights, surveyTile } from "./fit-heights.js";
import { pitch } from "./pitched-roof.js";

const [source, cache] = process.argv.slice(2);
mkdirSync(cache, { recursive: true });
// Sort the triangles into the tiles that they touch, a piece of the file at a time.
const tiles = new Map(), file = openSync(source), size = fstatSync(file).size;
if (!size || size % 36) throw Error("Incomplete triangles");
for (let at = 0, piece = Buffer.alloc(36 << 18); at < size;) {
  const length = readSync(file, piece, 0, Math.min(piece.length, size - at), at), t = new Float32Array(piece.buffer, piece.byteOffset, length / 4);
  if (length % 36) throw Error("Broken read");
  at += length;
  for (let i = 0; i < t.length; i += 9) {
    const x = [t[i], t[i + 3], t[i + 6]], z = [t[i + 2], t[i + 5], t[i + 8]];
    for (let a = Math.floor(Math.min(...x) / tileSize); a <= Math.floor(Math.max(...x) / tileSize); a++)
      for (let b = Math.floor(Math.min(...z) / tileSize); b <= Math.floor(Math.max(...z) / tileSize); b++) {
        if (bundledTile(a, b) || a < bounds.west || a >= bounds.east || b < bounds.north || b >= bounds.south) continue;
        const key = a + "," + b;
        if (!tiles.has(key)) tiles.set(key, []);
        for (let k = 0; k < 9; k++) tiles.get(key).push(t[i + k]);
      }
  }
}
closeSync(file);
async function vector(column, row) {
  const path = join(cache, tileKey(column, row) + ".pbf");
  if (!existsSync(path)) {
    const answer = await fetch(regionalTileURL(column, row));
    if (!answer.ok) throw Error(answer.status + " " + answer.url);
    save(path, Buffer.from(await answer.arrayBuffer()));
  }
  const bytes = read(path);
  return new VectorTile(new PbfReader(bytes[0] === 31 && bytes[1] === 139 ? gunzipSync(bytes) : bytes)).layers.building;
}
const lines = [], counts = { tiles: 0, houses: 0, "at 5 m": 0, measured: 0, "at 5 m and measured": 0 };
for (const [at, triangles] of [...tiles].sort((a, b) => a[0].localeCompare(b[0], "en", { numeric: true }))) {
  const [column, row] = at.split(",").map(Number), key = tileKey(column, row), layer = await vector(column, row), tops = new Map();
  if (!layer) continue;
  const houses = surveyTile(key, layer, modelSurface(triangles, { west: column, east: column + 1, north: row, south: row + 1 }));
  for (const house of houses) {
    counts.houses++;
    if (house.height === 5) counts["at 5 m"]++;
    if (house.base || house.under || !house.samples) continue;
    counts.measured++;
    if (house.height === 5) counts["at 5 m and measured"]++;
    // Nothing else is known here, so the page guesses a ridge from the outline.
    const p = house.rings[0].slice(0, -1).map(([x, y]) => ({ x, y })), ridge = modelHeight(house, 0.9);
    tops.set(house.id, house.rings.length === 1 && pitch(p, ridge) ? ridge : modelHeight(house, 0.5));
  }
  if (!tops.size) continue;
  counts.tiles++;
  lines.push(JSON.stringify(key) + ":" + JSON.stringify(packHeights(houses.length, tops)));
}
save("public/suburbs.json", "{\n" + lines.join(",\n") + "\n}\n");
console.log(counts);
