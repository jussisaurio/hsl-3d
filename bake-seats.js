// node bake-seats.js [answer.json] writes mapped-seats.json: the benches, bins,
// tubs and picnic tables that OpenStreetMap has on the bundled tiles.
// © OpenStreetMap contributors, ODbL 1.0. bake-street-kit.js stands them up.
// An answer saved earlier saves the question to the server.
import "./tools/in-turn.js";
import { readFileSync, writeFileSync } from "node:fs";
import { bundledKeys } from "./domain/map-source.js";
import { keyAt, localTile, tileSize, xOf, zOf } from "./domain/grid.js";
import { kit } from "./domain/street-kit.js";

const area = "(60.12,24.82,60.26,25.10)";
const wanted = [["amenity", "bench", kit.bench], ["amenity", "waste_basket", kit.bin], ["man_made", "planter", kit.planter],
  ["barrier", "planter", kit.planter], ["leisure", "picnic_table", kit.table]];
const ask = async () => (await fetch("https://overpass-api.de/api/interpreter", {
  method: "POST", headers: { "User-Agent": "map-bake/1.0" },
  body: new URLSearchParams({ data: "[out:json][timeout:120];(" + wanted.map(([k, v]) => `node["${k}"="${v}"]${area};`).join("") + ");out body;" }),
})).json();
const { elements } = process.argv[2] ? JSON.parse(readFileSync(process.argv[2])) : await ask();
if (!elements?.length) throw Error("The map server sent nothing");

// A bench without a tag has a back, as six of seven with one do.
const stuff = { stone: 1, rock: 1, concrete: 1, metal: 2, steel: 2 };
const known = new Set(bundledKeys()), tiles = {};
for (const { id, lat, lon, tags } of [...elements].sort((a, b) => a.id - b.id)) {
  const kind = wanted.find(([k, v]) => tags[k] === v)?.[2], x = xOf(lon), z = zOf(lat), key = keyAt(x, z);
  if (kind === undefined || !known.has(key) || /^-|indoor|underground/.test(tags.level ?? tags.location ?? "") || tags.indoor === "yes") continue;
  const [col, row] = localTile(key), round = (v) => Math.round(v * 10) / 10;
  const look = kind === kit.bench ? Number(tags.backrest === "no") + 2 * (stuff[tags.material] ?? 0) : id % 16;
  (tiles[key] ??= []).push([round(x - col * tileSize), round(z - row * tileSize), kind, look, ...(Number.isFinite(+tags.direction) ? [+tags.direction] : [])]);
}
writeFileSync("mapped-seats.json", "{\n" + Object.keys(tiles).sort().map((key) => JSON.stringify(key) + ":" + JSON.stringify(tiles[key])).join(",\n") + "\n}\n");
console.log("Mapped", Object.fromEntries(Object.entries(kit).map(([name, k]) => [name, Object.values(tiles).flat().filter((r) => r[2] === k).length]).filter(([, n]) => n)));
