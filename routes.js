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
  const mode = {
    SUBWAY: "metro",
    BUS: "bus",
    RAIL: "train",
    TRAM: "tram",
    FERRY: "ferry",
  }[r.mode];
  if (!mode) continue;
  for (const p of r.patterns) {
    if (!p.geometry?.some(inside)) continue;
    const key = mode + r.shortName;
    const paths = (output[key] ??= []);
    const stops = p.stops.filter(inside).map((s) => [...coords(s), s.name]);
    const line = p.geometry.map(coords);
    paths.push({ to: p.headsign, line, stops });
  }
}
console.log(Object.keys(output).length);
fs.mkdirSync("public/routes", { recursive: true });
for (const [key, paths] of Object.entries(output))
  if (/^[a-z0-9]+$/i.test(key))
    fs.writeFileSync("public/routes/" + key + ".json", JSON.stringify(paths));
