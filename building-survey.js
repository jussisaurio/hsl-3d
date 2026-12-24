import { readFileSync as read, readdirSync as ls } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { buildingFootprints } from "./building-footprints.js";
import { buildingRegister } from "./building-register.js";
import { uses } from "./building-kind.js";
import { isChurchPlace, mapUse, registerUse } from "./building-uses.js";
import { localTile, tileSize } from "./domain/grid.js";
import { polled, registerLookup, winner, within } from "./register-lookup.js";
import { readTopic } from "./tile-props.js";
import { readSheet } from "./survey-sheet.js";
import { houseBehind, segmentWalls, wallLook } from "./wall-frames.js";

// Offline: every bundled footprint with what is known about its use.
export const tileLayers = (key) => new VectorTile(new PbfReader(read("public/tiles/" + key + ".pbf"))).layers;
export const tileKeys = () => ls("public/tiles").filter((f) => f.endsWith(".pbf")).map((f) => f.slice(0, -4)).sort();

const features = function* (layer) { for (let i = 0; i < (layer?.length ?? 0); i++) yield layer.feature(i); };
// What the register says about the footprints of a tile, from the extract in
// the repository, or worked out again from a saved response of the service.
export async function registerRecords(file) {
  if (file) {
    const find = await registerLookup(file, true);
    return (key, house, a, b) => { const { votes, ...place } = polled(find, house, a, b); return { record: winner(votes), ...place }; };
  }
  const { tiles } = JSON.parse(read("register-extract.json")), text = (n) => n ? String(n) : null;
  const tables = new Map(Object.entries(tiles).map(([key, rows]) => [key, new Map(rows.map(([id, record, use, year, skin, frame, storeys, type]) =>
    [id, { tietopalvelu_id: record, c_kayttark: use || null, c_valmpvm: text(year), c_julkisivu: text(skin), c_rakeaine: text(frame), i_kerrlkm: storeys, tyyppi_koodi: type }]))]));
  return (key, house, a, b) => ({ ...polled(() => undefined, house, a, b), record: tables.get(key).get(house.id) });
}

export async function knownUses(file) {
  const recorded = await registerRecords(file), tops = readTopic("heights"), tiles = new Map();
  for (const key of tileKeys()) {
    const [a, b] = localTile(key), layers = tileLayers(key), houses = [];
    const scaled = (rings, extent) => rings.map((ring) => ring.map((p) => [(a + p.x / extent) * tileSize, (b + p.y / extent) * tileSize]));
    const places = [...features(layers.poi)].map((f) => {
      const p = f.properties, at = f.loadGeometry()[0][0];
      return { type: p.class + "/" + p.subclass, name: p.name, x: (a + at.x / f.extent) * tileSize, z: (b + at.y / f.extent) * tileSize };
    });
    const grounds = [...features(layers.landuse)].map((f) => ({ type: f.properties.class, rings: scaled(f.loadGeometry(), f.extent) }));
    for (const house of buildingFootprints(layers.building, { heights: tops[key] })) {
      const { record, x, z, area } = recorded(key, house, a, b), rings = scaled(house.rings, house.feature.extent);
      const inside = places.filter((p) => within(rings, p.x, p.z)), registered = registerUse(record, area, house.height);
      const mapped = registered === undefined ? mapUse(inside, grounds.filter((g) => within(g.rings, x, z)).map((g) => g.type), area, house.height) : undefined;
      houses.push({ id: house.id, key, height: house.height, base: house.base, area, x, z, rings, record, places: inside,
        use: registered ?? mapped, source: registered !== undefined ? "register" : mapped !== undefined ? "map" : undefined,
        building: record?.tietopalvelu_id ?? 1e6 + Math.round(x * 13 + z * 1009) });
    }
    // The map cuts a church into its nave, aisles and tower, and marks one of
    // them. The parts that stand on it are the same church.
    for (const church of houses.filter((h) => h.source === "map" && h.places.some(isChurchPlace)))
      for (const part of houses) if ((part.source !== "register") && within(church.rings, part.x, part.z)) Object.assign(part, { use: uses.church, source: "map", building: church.building, record: church.record });
    tiles.set(key, houses);
  }
  // A slender thing without a known use next to a church is its bell tower.
  // Nothing whose use is known is that slender and that close to a church, so
  // the rule has no counterexample in the bundled area, and eight followers.
  const all = [...tiles.values()].flat(), churches = all.filter((h) => h.use === uses.church);
  for (const tower of all) if (!tower.use && tower.height > 12 && tower.area > 4 && tower.height > 2.2 * Math.sqrt(tower.area)) {
    const church = churches.find((c) => Math.hypot(c.x - tower.x, c.z - tower.z) < 30 + Math.sqrt(c.area) / 2);
    if (church) for (const part of tiles.get(tower.key)) if (part.source !== "register" && Math.hypot(part.x - tower.x, part.z - tower.z) < 4)
      Object.assign(part, { use: uses.church, source: "geometry", building: church.building, record: church.record });
  }
  return tiles;
}

// Mean photograph of each building over all sheets and tiles.
export async function buildingLooks(tiles) {
  const looks = new Map();
  for (const [key, houses] of tiles) {
    const [a, b] = localTile(key), at = buildingRegister(tileLayers(key).building);
    for (let i = 0; ; i++) {
      const sheet = surveySheet(key, i);
      if (!sheet) break;
      const image = await photograph(key, i);
      for (const wall of segmentWalls(sheet).walls) {
        const house = houseBehind(wall, (x, z) => at(x - a * tileSize, z - b * tileSize)), look = house && wallLook(wall, sheet, image);
        if (!look) continue;
        const { building } = houses[house.id], sum = looks.get(building) ?? { area: 0, mean: [0, 0, 0] };
        sum.area += wall.area;
        for (let k = 0; k < 3; k++) sum.mean[k] += look.mean[k] * wall.area;
        looks.set(building, sum);
      }
    }
  }
  for (const look of looks.values()) {
    look.mean = look.mean.map((c) => c / look.area);
    look.level = look.mean[0] * 0.26 + look.mean[1] * 0.65 + look.mean[2] * 0.09;
  }
  return looks;
}

export function surveySheet(key, i) {
  const name = key + "-" + i;
  let bytes;
  try { bytes = read("public/city/" + name + ".bin"); } catch { return null; }
  if (bytes[0] === 31 && bytes[1] === 139) bytes = gunzipSync(bytes);
  return readSheet(Uint8Array.from(bytes).buffer, key, name);
}
// The thumbnail that the tile worker looks at.
export async function photograph(key, i) {
  const size = 512, canvas = createCanvas(size, size), g = canvas.getContext("2d");
  g.drawImage(await loadImage(`public/city/base/${key}-${i}.webp`), 0, 0, size, size);
  return g.getImageData(0, 0, size, size);
}
