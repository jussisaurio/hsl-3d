// node bake-building-kinds.js [saved register response]
// Writes what each building is for into the tile properties: from the extract
// of the city register, or a newer response of it, and where that is silent from the places on the map. Only the use,
// the material, the half of the century and a paint go into the app.
import { readFileSync as read, writeFileSync as save } from "node:fs";
import { packKind, stuffs, uses } from "./building-kind.js";
import { isOld, stuffOf } from "./building-uses.js";
import { buildingLooks, knownUses } from "./building-survey.js";
import { hash } from "./wall-frames.js";
import { kindPaints } from "./wall-kinds.js";

const tiles = await knownUses(process.argv[2]), looks = await buildingLooks(tiles);
const luma = (c) => c[0] * 0.26 + c[1] * 0.65 + c[2] * 0.09;
const counts = {}, special = new Map();
for (const [key, houses] of tiles) {
  const rows = [], many = new Map();
  for (const { id, use, record, building, height, area } of houses) {
    // Of the small ones without a kind only homes need an entry, see yardLike.
    if (use === undefined || use === uses.home && !(height < 7.5 && area < 40)) continue;
    const name = Object.keys(uses)[use];
    (counts[name] ??= [0, new Set()])[0]++;
    counts[name][1].add(building);
    if (use === uses.home || use === uses.public) {
      if (!many.has(use)) rows.push(many.set(use, [packKind(use)]).get(use));
      many.get(use).push(id);
      continue;
    }
    if (!special.has(building)) special.set(building, paint(use, record, building));
    const code = special.get(building) - (special.get(building) & 15) + use, row = key + building + use;
    if (!many.has(row)) rows.push(many.set(row, [code]).get(row));
    many.get(row).push(id);
  }
  const file = "public/props/" + key + ".json", props = JSON.parse(read(file));
  props.kinds = rows.length ? rows : undefined;
  save(file, JSON.stringify(props));
}
for (const name in counts) console.log(name, counts[name][0], "footprints", counts[name][1].size, "buildings");

// The register counts rendered brick as brick. The photographs are too coarse
// and too blue for a hue: red walls measure like grey ones. Their brightness
// can still speak against bare brick: of the six surveyed churches counted as
// brick five measure 0.37 to 0.42, red Uspenski among them, and the white
// cathedral 0.67. Among the paints of the material it picks one as bright.
function paint(use, record, building) {
  const look = looks.get(building), old = +isOld(record), seed = hash(building % 7919, building % 104729);
  let material = stuffOf(record);
  if (material === stuffs.brick && (look ? look.level > 0.52 : record.c_valmpvm?.slice(0, 4) < "1870")) material = stuffs.unknown;
  const set = kindPaints({ use, material });
  let best = Math.floor(seed * set.length), least = Infinity;
  if (look) for (const [i, c] of set.entries()) {
    const away = Math.abs(luma(c) - Math.min(0.88, look.level * 1.3)) + 0.12 * hash(seed * 91, i);
    if (away < least) { least = away; best = i; }
  }
  return packKind(use, material, old, (best + 0.1 + 0.8 * seed) / set.length);
}
