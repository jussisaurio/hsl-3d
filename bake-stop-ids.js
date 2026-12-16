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
  if (!s.code || !/^HSL:\d+$/.test(s.gtfsId)) continue;
  if (!codes.has(s.code)) codes.set(s.code, []);
  codes.get(s.code).push(s);
}
const ids = {};
for (const [x, z, , flags, code] of JSON.parse(
  readFileSync("public/stops.json"),
)) {
  const matches = codes.get(code)?.filter((s) => {
    if (s.vehicleMode !== (flags & 1 ? "TRAM" : "BUS")) return false;
    const u = ((s.lon / 360) * 16384 + 8192 - 9327) * 1216;
    const v =
      (8192 * (1 - Math.asinh(Math.tan((s.lat * Math.PI) / 180)) / Math.PI) -
        4742) *
      1216;
    // The pole bake accepts a 60 m platform offset and shifts at most 3.5 m.
    return Math.hypot(u - x, v - z) < 64;
  });
  if (matches?.length === 1) ids[code] = Number(matches[0].gtfsId.slice(4));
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
