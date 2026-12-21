import { routeFiles } from "./tools/route-artwork.js";
import { streetMode } from "./domain/transit-modes.js";
import { parseRouteFile, routeKey } from "./domain/route-assets.js";
import { encodeGuides, printedServices } from "./presentation/stop-guide.js";
import { project } from "./domain/grid.js";
import { decodeStops } from "./street-stop-codec.js";
import fs from "node:fs";
const read = (p) => JSON.parse(fs.readFileSync("public/" + p));
const routes = new Map();
for (const name of routeFiles()) {
  const route = parseRouteFile(name);
  if (!streetMode(route?.mode)) continue;
  for (const { to, stops } of read("routes/" + name)) {
    if (!stops) continue;
    for (let i = 0; i < stops.length - 1; i++) {
      const [lat, lon, label] = stops[i];
      const [x, z] = project(lat, lon);
      const id = route.key + "|" + label;
      if (!routes.has(id)) routes.set(id, []);
      routes.get(id).push({ x, z, to, stops, i });
    }
  }
}
const boards = {};
for (const { x, z, mode, code, name: label, lines, shelter } of decodeStops(
  read("stops.json"),
)) {
  if (!shelter) continue;
  const details = [];
  for (const line of printedServices(lines)) {
    const group = routes.get(routeKey(mode, line) + "|" + label);
    if (!group) continue;
    let best = null,
      dist = 13;
    for (const item of group) {
      const d = Math.hypot(item.x - x, item.z - z);
      if (
        d < dist ||
        (best &&
          Math.abs(d - dist) < 0.01 &&
          item.stops.length - item.i > best.stops.length - best.i)
      ) {
        dist = d;
        best = item;
      }
    }
    if (best)
      details.push({
        line,
        destination: best.to,
        onward: best.stops.slice(best.i + 1).map((a) => a[2]),
      });
  }
  if (details.length) boards[code] = details;
}
fs.writeFileSync(
  "public/stop-boards.json",
  JSON.stringify(encodeGuides(boards)),
);
console.log(Object.keys(boards).length, "shelters with onward stop sequences");
