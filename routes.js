import { routeKey, routePath } from "./domain/route-assets.js";
import { transitMode } from "./domain/transit-modes.js";
import fs from "node:fs";
process.loadEnvFile(".env.local");
const res = await fetch("https://api.digitransit.fi/routing/v2/hsl/gtfs/v1", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "digitransit-subscription-key": process.env.DIGITRANSIT_KEY,
  },
  body: JSON.stringify({
    query:
      "{routes{shortName mode patterns{directionId headsign geometry{lat lon} stops{name lat lon}}}}",
  }),
});
const result = await res.json();
if (!result.data) throw Error(JSON.stringify(result.errors).slice(0, 250));
const output = {};
const inside = (p) =>
  p.lat > 60.07 && p.lat < 60.42 && p.lon > 24.43 && p.lon < 25.32;
const coords = (p) => [+p.lat.toFixed(5), +p.lon.toFixed(5)];
for (const r of result.data.routes) {
  const key = routeKey(transitMode(r.mode), r.shortName);
  if (!key) continue;
  for (const p of r.patterns) {
    if (!p.geometry?.some(inside)) continue;
    const paths = (output[key] ??= []);
    const stops = p.stops.filter(inside).map((s) => [...coords(s), s.name]);
    const line = p.geometry.map(coords);
    paths.push({ to: p.headsign, line, stops });
  }
}
console.log(Object.keys(output).length);
fs.mkdirSync("public/routes", { recursive: true });
for (const [key, paths] of Object.entries(output))
  fs.writeFileSync("public" + routePath(key), JSON.stringify(paths));
