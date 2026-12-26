// Where the baked tours have to stay clear: other lanes that cross them and
// the yellow box. bake-traffic.js does the same for new tours. This alone keeps
// the tours, their cars and lights, and takes seconds instead of minutes.
import "./tools/in-turn.js";
import { readFile, writeFile } from "node:fs/promises";
import { laneCrossings } from "./domain/lane-crossings.js";
import { areaPath, packTour, unpackTour } from "./domain/traffic-area.js";
import { yellowBox } from "./domain/yellow-box.js";

const keys = Object.keys(JSON.parse(await readFile("public/traffic.json")));
const files = await Promise.all(keys.map(async (key) => JSON.parse(await readFile("public" + areaPath(key))).map(unpackTour)));
const tours = files.flat();
const found = laneCrossings(tours.map(([, xy, , , , bridges]) => {
  const line = [];
  // The last point of a closed tour is its first.
  for (let i = 0; i < xy.length - 2; i += 2) line.push([xy[i] / 10, xy[i + 1] / 10]);
  return { line, level: (at) => bridges.some(([from, until]) => at > from && at < until) };
}), [yellowBox]);
let changed = 0;
tours.forEach((tour, i) => {
  if (JSON.stringify(tour[6]) !== JSON.stringify(found[i])) changed++;
  tour[6] = found[i];
});
for (const [i, key] of keys.entries()) await writeFile("public" + areaPath(key), JSON.stringify(files[i].map(packTour)));
console.log("Tours", tours.length, "stretches to keep clear", found.reduce((sum, list) => sum + list.length, 0), "tours changed", changed);
