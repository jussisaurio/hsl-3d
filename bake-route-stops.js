import "./tools/in-turn.js";
import { streetMode, transitMode } from "./domain/transit-modes.js";
import { parseRouteFile } from "./domain/route-assets.js";
import { stopId } from "./domain/gtfs.js";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
process.loadEnvFile(".env.local");
const response = await fetch(
  "https://api.digitransit.fi/routing/v2/hsl/gtfs/v1",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "digitransit-subscription-key": process.env.DIGITRANSIT_KEY,
    },
    body: JSON.stringify({
      query: "{stops{code name gtfsId lat lon vehicleMode routes{shortName}}}",
    }),
  },
);
if (!response.ok) throw Error("Stops HTTP " + response.status);
const { data } = await response.json();
const read = (path) => JSON.parse(readFileSync(path));
const ids = read("public/stop-ids.json");
const rails = read("platform-stops.json");
const known = new Set([...Object.values(ids), ...rails.map((r) => r[7])]);
const patterns = new Set();
for (const file of readdirSync("public/routes")) {
  const mode = parseRouteFile(file)?.mode;
  if (!mode) continue;
  for (const p of read("public/routes/" + file))
    for (const [a, b, n] of p.stops) patterns.add([mode, a, b, n].join(","));
}
const points = [],
  extras = [];
for (const s of data.stops) {
  const mode = transitMode(s.vehicleMode),
    lat = +s.lat.toFixed(5),
    lon = +s.lon.toFixed(5);
  if (!patterns.has([mode, lat, lon, s.name].join(","))) continue;
  const id = stopId(s.gtfsId);
  if (!id || !s.code) throw Error("Invalid route stop");
  points.push([lat, lon, id]);
  if (known.has(id)) continue;
  if (!streetMode(mode))
    throw Error("Rebuild platform-stops.json first");
  const lines = [...new Set(s.routes.map((r) => r.shortName))]
    .sort((a, b) => a.localeCompare(b, "fi", { numeric: true }))
    .join(" ");
  extras.push([s.lat, s.lon, s.code, s.name, mode, "", lines, id]);
}
points.sort((a, b) => a[2] - b[2]);
extras.sort((a, b) => a[7] - b[7]);
if (
  points.length < 6800 ||
  new Set(points.map((p) => p[2])).size !== points.length
)
  throw Error("Unexpected route coverage");
writeFileSync("public/route-points.json", JSON.stringify(points));
writeFileSync("route-extras.json", JSON.stringify(extras));
console.log(points.length, "matched IDs,", extras.length, "additional stops");
