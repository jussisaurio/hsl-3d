import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { footRoute, footGraph, sheetFor } from "../foot-route.js";
const sheets = new Map();
for (const [x, z, , , code] of JSON.parse(readFileSync("public/stops.json"))) {
  const key = sheetFor(x, z).join("_");
  if (!sheets.has(key)) sheets.set(key, []);
  sheets.get(key).push([x, z, code]);
}
let tested = 0,
  connected = 0,
  crossings = 0,
  steps = 0,
  possible = 0;
const times = [];
for (const [key, poles] of sheets) {
  const file = readFileSync("footpaths/" + key + ".pack");
  const raw = gunzipSync(file);
  const g = footGraph(
    raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length),
    ...key.split("_").map(Number),
  );
  for (const [x, z, code] of poles) {
    const graphTest = footRoute(g, x, z, x, z);
    if (graphTest) possible++;
    if (!["0_0", "-1_0", "0_-1", "-1_-1"].includes(key)) continue;
    for (let i = 0; i < 8; i++) {
      const a = x + 100 * Math.sin((i * Math.PI) / 4),
        b = z + 100 * Math.cos((i * Math.PI) / 4);
      const t = performance.now(),
        route = footRoute(g, a, b, x, z);
      times.push(performance.now() - t);
      tested++;
      if (!route) continue;
      connected++;
      if (route.some((p) => p[2] & 1)) crossings++;
      if (route.some((p) => p[2] & 2)) steps++;
      if (code === "H0102" || code === "H0302")
        console.log(
          code,
          Math.round(a),
          Math.round(b),
          route.length,
          route.some((p) => p[2] & 1),
        );
    }
  }
}
times.sort((a, b) => a - b);
console.log({
  possible,
  tested,
  connected,
  crossings,
  steps,
  median: times[times.length >> 1],
  p95: times[Math.floor(times.length * 0.95)],
});
