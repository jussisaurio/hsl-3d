// node tools/building-kinds.js [--register[=file]] [--without] [--list]
// Draws every wall of the bundled area as the tile worker does, and lists the
// buildings whose known use disagrees with the front they get. The known use is
// the one baked into the tiles, or with --register that of the city register (the
// extract in the repository, or a saved response) and the places of the map. --without leaves the kinds out
// of the drawing, which is how the city looked before they were baked.
import { readFileSync as read } from "node:fs";
import { gunzipSync } from "node:zlib";
import { pathToFileURL } from "node:url";
import { bounds, latitude, localTile, longitude, tileSize } from "../domain/grid.js";
import { buildingFootprints } from "../building-footprints.js";
import { uses } from "../building-kind.js";
import { buildingRegister, wallOutlook } from "../building-register.js";
import { knownUses, photograph, surveySheet, tileKeys, tileLayers } from "../building-survey.js";
import { extrude } from "../buildings.js";
import { replaced, plainWall } from "../domain/monuments.js";
import { localHeight, subdivisions } from "../surface.js";
import { columns, unpack as unpackTerrain } from "../terrain-grid.js";
import { groundWalls, houseBehind, wallFrames } from "../wall-frames.js";
import { recordFloats, rooms, styles, unpack } from "../wall-layout.js";

const nameOf = (table, value) => Object.keys(table).find((name) => table[name] === value);
const { heights: terrain } = unpackTerrain(gunzipSync(read("public/terrain.bin")));
function ground(column, row) {
  const grid = [];
  for (let j = 0; j <= subdivisions; j++) for (let i = 0; i <= subdivisions; i++)
    grid.push(terrain[((row - bounds.north) * subdivisions + j) * columns + (column - bounds.west) * subdivisions + i] * 0.1);
  return Float32Array.from(grid);
}

// Every wall of a tile as it is drawn: its record and the mapped house behind it.
export async function drawnWalls(key, kinds = true) {
  const [column, row] = localTile(key), layers = tileLayers(key), props = JSON.parse(read("public/props/" + key + ".json"));
  const canopies = JSON.parse(read("public/canopies.json"))[key], grid = ground(column, row), x = column * tileSize, z = row * tileSize;
  const at = buildingRegister(layers.building, props.finishes, kinds ? props.kinds : undefined);
  let mask;
  try { mask = new Uint8Array(gunzipSync(read("public/city/" + key + ".mask"))); } catch (error) { if (error.code === "Z_DATA_ERROR") mask = new Uint8Array(read("public/city/" + key + ".mask")); }
  const owners = [], model = extrude(layers.building, key, grid, mask, canopies, props.finishes, props.ridges, props.roofs,
    { x, z, owners, kinds: kinds ? props.kinds : undefined, outlook: (heights) => wallOutlook(layers.transportation, heights, at) });
  const facing = wallOutlook(layers.transportation, model.heights, at), walls = [];
  const add = (r, count, ox, oz, source) => {
    for (let i = 0; i < count; i++) {
      const o = i * recordFloats;
      if (!r[o + 6]) continue;
      const wall = { x: r[o] + ox, z: r[o + 1] + oz, tx: r[o + 4], tz: r[o + 5], u0: 0, u1: r[o + 6] };
      const id = source === "map" ? owners[i] : houseBehind(wall, (a, b) => at(a - x, b - z))?.id;
      if (id !== undefined) walls.push({ key, id, r: r.subarray(o, o + recordFloats), source, x: wall.x + wall.tx * wall.u1 / 2, z: wall.z + wall.tz * wall.u1 / 2 });
    }
  };
  add(model.frames, model.frames.length / recordFloats, x, z, "map");
  for (let i = 0, sheet; mask && (sheet = surveySheet(key, i)); i++) {
    const part = wallFrames(sheet, await photograph(key, i), (a, b) => at(a - x, b - z));
    groundWalls(part, (a, b) => localHeight(grid, a - x, b - z), (a, b, ...rest) => facing(a - x, b - z, ...rest));
    add(part.records, part.whole.length, 0, 0, "survey");
  }
  return walls;
}

// What is wrong with a wall of a building with this use, if anything is.
export function fault(use, r) {
  if (r[7] < 2.6 || unpack(r[22], "material") === 7 && r[11] % 32 === styles.blank || r[18] <= 0) return;
  const rail = r[23] % 2048 >= 512, room = rail ? rooms.home : r[23] % 2048, floors = r[13], wide = 2 * r[18], tall = 2 * r[19], sill = r[20];
  if (rail) return "balconies of flats";
  if (use === uses.blank) return "windows in a closed building";
  if (room === rooms.home) return use === uses.public ? "curtains of homes" : floors > 1 ? "storeys of flats" : "windows of homes";
  switch (use) {
    case uses.church: return floors > 1 ? "storeys" : wide > 1.8 || tall < wide && r[7] > 6 ? "broad windows" : undefined;
    case uses.hall: return floors > 1 ? "storeys" : undefined;
    case uses.works: return r[11] % 32 === styles.factory ? undefined : "no factory";
    case uses.store: return sill < 1 ? "low windows" : undefined;
    case uses.garage: return room === rooms.deck ? undefined : "no decks";
    case uses.glasshouse: return room === rooms.plants ? undefined : "no glass";
    case uses.shed: return wide > .9 ? "broad windows" : undefined;
  }
}

export async function auditKinds({ register, kinds = true } = {}) {
  const known = register ? await knownUses(register === true ? undefined : register) : undefined, buildings = new Map();
  for (const key of tileKeys()) {
    const of = new Map();
    if (known) for (const h of known.get(key)) of.set(h.id, h.use);
    else {
      const { finishes, kinds: rows } = JSON.parse(read("public/props/" + key + ".json"));
      for (const { id, kind } of buildingFootprints(tileLayers(key).building, { key, finishes, kinds: rows })) of.set(id, kind?.use);
    }
    for (const wall of await drawnWalls(key, kinds)) {
      const use = of.get(wall.id);
      if (!use || replaced(wall.x, wall.z) || plainWall(wall.x, wall.z, wall.r[7])) continue;
      const at = key + "/" + wall.id, house = buildings.get(at) ?? { at, use: nameOf(uses, use), source: wall.source, x: wall.x, z: wall.z, faults: new Set(), area: 0 };
      buildings.set(at, house);
      house.area += wall.r[6] * wall.r[7];
      const wrong = fault(use, wall.r);
      if (wrong) house.faults.add(wrong);
    }
  }
  return [...buildings.values()];
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const option = (name) => process.argv.find((a) => a.startsWith("--" + name))?.split("=")[1] ?? process.argv.includes("--" + name);
  const houses = await auditKinds({ register: option("register") || undefined, kinds: !option("without") }), table = {};
  for (const { use, faults, area } of houses) {
    const row = (table[use] ??= { drawn: 0, wrong: 0, "m2 wall": 0 });
    row.drawn++;
    row["m2 wall"] += Math.round(area);
    if (faults.size) row.wrong++;
    for (const f of faults) row[f] = (row[f] ?? 0) + 1;
  }
  console.table(table);
  if (option("list")) for (const h of houses.filter((h) => h.faults.size))
    console.log(h.use, h.at, latitude(h.z).toFixed(5) + "," + longitude(h.x).toFixed(5), "scene " + Math.round(h.x) + "," + Math.round(h.z), h.source, [...h.faults].join(", "));
}
