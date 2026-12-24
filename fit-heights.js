// Offline. How high every bundled footprint really is: from the roofs of the
// city model, and where it has none from the storeys in the city register. What
// has neither keeps the height of the map and is listed by tools/heights.js.
import { readFileSync as read } from "node:fs";
import { gunzipSync } from "node:zlib";
import { buildingFootprints, heightLetters } from "./building-footprints.js";
import { registerRecords, tileKeys, tileLayers } from "./building-survey.js";
import { bounds, bundledBounds, localTile, tileSize } from "./domain/grid.js";
import { localHeight, subdivisions } from "./surface.js";
import { columns, unpack } from "./terrain-grid.js";
import { within } from "./register-lookup.js";
import { readTopic, topics } from "./tile-props.js";

const median = (list) => list.toSorted((a, b) => a - b)[list.length >> 1];

// The highest surface at the centre of every square metre, and the lowest
// corner of the model within it, which is where its walls end. The window counts
// in tiles.
export function modelSurface(data, window = bundledBounds) {
  const west = window.west * tileSize, north = window.north * tileSize, width = window.east * tileSize - west, depth = window.south * tileSize - north;
  const roof = new Float32Array(width * depth).fill(-Infinity), foot = new Float32Array(width * depth).fill(Infinity);
  for (let i = 0; i < data.length; i += 3) {
    const x = Math.floor(data[i] - west), z = Math.floor(data[i + 2] - north);
    if (x >= 0 && z >= 0 && x < width && z < depth) foot[z * width + x] = Math.min(foot[z * width + x], data[i + 1]);
  }
  for (let i = 0; i < data.length; i += 9) {
    const x = data[i] - west, y = data[i + 2] - north, h = data[i + 1];
    const u = data[i + 3] - west - x, v = data[i + 5] - north - y, a = data[i + 6] - west - x, b = data[i + 8] - north - y, det = u * b - v * a;
    if (Math.abs(det) < 0.01) continue;
    const left = Math.max(0, Math.ceil(x + Math.min(0, u, a) - 0.5)), right = Math.min(width - 1, x + Math.max(0, u, a) - 0.5);
    const end = Math.min(depth - 1, y + Math.max(0, v, b) - 0.5);
    for (let z = Math.max(0, Math.ceil(y + Math.min(0, v, b) - 0.5)); z <= end; z++) for (let j = left; j <= right; j++) {
      const dx = j + 0.5 - x, dy = z + 0.5 - y, s = (dx * b - dy * a) / det, t = (dy * u - dx * v) / det;
      if (s < 0 || t < 0 || s + t > 1) continue;
      const k = z * width + j;
      roof[k] = Math.max(roof[k], h + s * (data[i + 4] - h) + t * (data[i + 7] - h));
    }
  }
  const at = (field, x, z) => {
    const i = Math.floor(x - west), j = Math.floor(z - north);
    return i >= 0 && j >= 0 && i < width && j < depth ? field[j * width + i] : NaN;
  };
  return { roofAt: (x, z) => at(roof, x, z), footAt(x, z) {
    let low = Infinity;
    for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) { const h = at(foot, x + u, z + v); if (h < low) low = h; }
    return low;
  } };
}

const { heights: terrain } = unpack(gunzipSync(read("public/terrain.bin")));
export function groundGrid(column, row) {
  const grid = [];
  for (let j = 0; j <= subdivisions; j++) for (let i = 0; i <= subdivisions; i++)
    grid.push(terrain[((row - bounds.north) * subdivisions + j) * columns + (column - bounds.west) * subdivisions + i] * 0.1);
  return Float32Array.from(grid);
}
// The floor on which extrude() stands a footprint.
const floorOf = (ring, grid) => Math.round(ring.reduce((sum, [x, z]) => sum + localHeight(grid, x, z), 0) / ring.length * 2) / 2;

// What is known about the height of each footprint, in metres above its floor.
export async function surveyFootprints(surface) {
  // props/levels.json, where it exists, evens out the floors of houses that a
  // tile edge cuts. They count from there, so bake it first.
  const recorded = await registerRecords(), levels = topics().includes("levels") ? readTopic("levels") : {};
  return tileKeys().flatMap((key) => surveyTile(key, tileLayers(key).building, surface, recorded, levels[key]));
}
export function surveyTile(key, layer, surface, recorded = () => ({}), levels) {
  const [column, row] = localTile(key), grid = groundGrid(column, row), x0 = column * tileSize, z0 = row * tileSize, own = [];
  for (const f of buildingFootprints(layer)) {
    const k = tileSize / f.feature.extent, rings = f.rings.map((ring) => ring.map((p) => [p.x * k, p.y * k])), xs = rings[0].map((p) => p[0]), zs = rings[0].map((p) => p[1]);
    const { record, area } = recorded(key, f, column, row);
    own.push({ ...f, key, rings, record, area, x: x0 + (Math.min(...xs) + Math.max(...xs)) / 2, z: z0 + (Math.min(...zs) + Math.max(...zs)) / 2,
      box: [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)], floor: levels?.[f.id] ?? floorOf(rings[0].slice(0, -1), grid) });
  }
  for (const house of own) {
    const [left, start, right, end] = house.box, samples = [], near = own.filter((o) => o !== house && (o.base > 0 || o.height > house.height) &&
      o.box[0] < right && o.box[2] > left && o.box[1] < end && o.box[3] > start);
    let open = 0;
    for (let z = Math.ceil(start - 0.5) + 0.5; z < end; z++) for (let x = Math.ceil(left - 0.5) + 0.5; x < right; x++) {
      if (!within(house.rings, x, z)) continue;
      // Under a part that the map draws on top the model shows that part.
      const above = near.find((o) => within(o.rings, x, z));
      if (above) { house.under ||= above.base > 0; continue; }
      open++;
      const h = surface.roofAt(x0 + x, z0 + z);
      if (Number.isFinite(h)) samples.push(h - house.floor);
    }
    if (samples.length < 4 || samples.length < 0.5 * open) continue;
    house.samples = samples.sort((a, b) => a - b);
    const feet = house.rings[0].slice(0, -1).map(([x, z]) => surface.footAt(x0 + x, z0 + z)).filter(Number.isFinite);
    house.foot = feet.length >= 3 ? median(feet) - house.floor : undefined;
  }
  return own;
}

// At this share of the roof: 0.5 for a flat one, 0.97 for the ridge of a gable.
export function modelHeight({ samples, foot }, share) {
  const top = samples[Math.min(samples.length - 1, Math.floor(samples.length * share))];
  // The ground grid has 16 m steps. On a slope a shed can sink into it, so give
  // it back what its own walls measure, up to the height of a door.
  return Math.max(0.5, top, Math.min(2.2, foot === undefined ? top : top - foot));
}

// What a storey is worth, measured on the buildings that have both: the median
// height for each number of storeys, apart for houses, flats, sheds, works and
// the rest. Where fewer than 20 can be measured nothing is said.
const sort = ({ c_kayttark: use, tyyppi_koodi: type } = {}) => use && use !== "999"
  ? /^0[12]/.test(use) ? "houses" : /^(0|13)/.test(use) ? "flats" : /^[67]/.test(use) ? "works" : /^[89]/.test(use) ? "yard" : "public"
  : { 1: "flats", 13: "flats", 10: "yard", 2: "yard", 3: "yard", 4: "yard", 5: "yard", 8: "yard", 9: "works", 27: "works" }[type] ?? "public";
export function storeyTable(houses) {
  const whole = new Map(), groups = {};
  for (const { record, area, base } of houses) if (record && !base) whole.set(record.tietopalvelu_id, (whole.get(record.tietopalvelu_id) ?? 0) + area);
  // A low wing carries the storeys of the tower it belongs to.
  const main = (house) => !house.base && !house.under && house.record?.i_kerrlkm > 0 && house.area >= 0.4 * whole.get(house.record.tietopalvelu_id);
  for (const house of houses) if (main(house) && house.samples) ((groups[sort(house.record)] ??= {})[house.record.i_kerrlkm] ??= []).push(modelHeight(house, 0.5));
  const table = Object.fromEntries(Object.entries(groups).map(([name, rows]) =>
    [name, Object.fromEntries(Object.entries(rows).filter(([, list]) => list.length >= 20).map(([n, list]) => [n, median(list)]))]));
  return { table, of: (house) => main(house) ? table[sort(house.record)]?.[house.record.i_kerrlkm] : undefined };
}

export function packHeights(count, tops) {
  let letters = "";
  for (let id = 0; id < count; id++) letters += heightLetters(tops.get(id) ?? 0);
  return letters;
}
