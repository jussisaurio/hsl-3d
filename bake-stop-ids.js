import "./tools/in-turn.js";
import { transitMode } from "./domain/transit-modes.js";
import { stopId } from "./domain/gtfs.js";
import { project } from "./domain/grid.js";
import { decodeStops } from "./street-stop-codec.js";
import { readFileSync, writeFileSync } from "node:fs";
process.loadEnvFile(".env.local");
const response = await fetch(
  "https://api.digitransit.fi/routing/v2/hsl/gtfs/v1",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "digitransit-subscription-key": process.env.DIGITRANSIT_KEY,
    },
    body: JSON.stringify({ query: "{stops{code gtfsId lat lon vehicleMode}}" }),
  },
);
if (!response.ok) throw Error("Stops HTTP " + response.status);
const { data } = await response.json();
const codes = new Map();
for (const s of data.stops) {
  if (!s.code || !stopId(s.gtfsId)) continue;
  if (!codes.has(s.code)) codes.set(s.code, []);
  codes.get(s.code).push(s);
}
const ids = {};
for (const { x, z, mode, code } of decodeStops(JSON.parse(
  readFileSync("public/stops.json"),
))) {
  const matches = codes.get(code)?.filter((s) => {
    if (transitMode(s.vehicleMode) !== mode) return false;
    const [u,v] = project(s.lat,s.lon);
    // The pole bake accepts a 60 m platform offset and shifts at most 3.5 m.
    return Math.hypot(u - x, v - z) < 64;
  });
  if (matches?.length === 1) ids[code] = stopId(matches[0].gtfsId);
}
const count = Object.keys(ids).length;
console.log(
  count,
  "matched poles",
  new Set(Object.values(ids)).size,
  "distinct IDs",
);
if (count < 6000 || new Set(Object.values(ids)).size !== count)
  throw Error("Unexpected stop ID coverage");
writeFileSync("public/stop-ids.json", JSON.stringify(ids));
