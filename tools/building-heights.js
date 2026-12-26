// node tools/building-heights.js [--list]
// Where the heights of the bundled houses come from. Those that neither the
// city model nor the register nor the map knows are drawn 5 m high, as the map
// tiles have it. --list names them, the largest first.
import "./in-turn.js";
import { readFileSync as read } from "node:fs";
import { pathToFileURL } from "node:url";
import { buildingFootprints } from "../building-footprints.js";
import { polled } from "../register-lookup.js";
import { tileKeys, tileLayers } from "../building-survey.js";
import { latitude, localTile, longitude } from "../domain/grid.js";
import { readTopic } from "../tile-props.js";

export function heightSources() {
  const tops = readTopic("heights"), surveyed = JSON.parse(read("public/city/index.json")), houses = [];
  for (const key of tileKeys()) {
    const [column, row] = localTile(key);
    for (const house of buildingFootprints(tileLayers(key).building, { heights: tops[key] })) {
      const { id, height, base, feature: { properties: { render_height: mapped } } } = house;
      const known = tops[key].slice(2 * id, 2 * id + 2) !== "AA" ? "measured" : base || mapped && mapped !== 5 ? "map" : "none";
      const { x, z, area } = polled(() => undefined, house, column, row);
      houses.push({ key, id, height, mapped, known, x, z, area, surveyed: !!surveyed[key] });
    }
  }
  return houses;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const houses = heightSources(), table = {};
  for (const { surveyed, known, height, mapped, area } of houses) {
    const row = (table[(surveyed ? "with photographs, " : "") + known] ??= { houses: 0, "over 60 m2": 0, "was 5 m": 0, "now above 8 m": 0, "now below 4 m": 0 });
    row.houses++;
    if (area > 60) row["over 60 m2"]++;
    if (mapped === 5) { row["was 5 m"]++; if (height > 8) row["now above 8 m"]++; if (height < 4) row["now below 4 m"]++; }
  }
  console.table(table);
  if (process.argv.includes("--list")) for (const h of houses.filter((h) => h.known === "none").sort((a, b) => b.area - a.area))
    console.log(`${h.key}/${h.id}`, latitude(h.z).toFixed(5) + "," + longitude(h.x).toFixed(5), `scene ${Math.round(h.x)},${Math.round(h.z)}`, Math.round(h.area) + " m2");
}
