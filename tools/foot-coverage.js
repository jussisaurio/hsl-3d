import "./in-turn.js";
import { approaches } from "./foot-probes.js";
import { crossing, stairs, arrivalMetres } from "../domain/footpath.js";
import { decodeStops } from "../street-stop-codec.js";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { footRoute, footGraph, sheetFor } from "../foot-route.js";
import { followPath } from "../simulation/trail-progress.js";
// Replay a walk with a fixed lateral map offset, converging at the pole.
// Samples cover progress tracking only, without scene collisions or traffic.
function completed(path, offset) {
  const follow = followPath(path);
  const [x, z] = path[0],
    [u, v] = path.at(-1),
    d = Math.hypot(u - x, v - z);
  let cue;
  for (let i = 1; i < path.length; i++) {
    const [a, b] = path[i - 1],
      [m, n] = path[i];
    const count = Math.ceil(Math.hypot(m - a, n - b));
    for (let j = 1; j <= count; j++) {
      const px = a + ((m - a) * j) / count,
        pz = b + ((n - b) * j) / count;
      const shift =
        offset *
        Math.min(
          1,
          Math.hypot(px - x, pz - z) / 8,
          Math.hypot(px - u, pz - v) / 8,
        );
      cue = follow(px - (shift * (v - z)) / d, pz + (shift * (u - x)) / d);
      if (!cue) return false;
      if (cue.distance < arrivalMetres) return Math.hypot(px - u, pz - v) < 7;
    }
  }
  return false;
}
const offsets = [0, 2, 3, -3],
  arrivals = offsets.map(() => 0);
const sheets = new Map();
for (const { x, z, code } of decodeStops(JSON.parse(readFileSync("public/stops.json")))) {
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
    for (const [a,b] of approaches(x,z)) {
      const t = performance.now(),
        route = footRoute(g, a, b, x, z);
      times.push(performance.now() - t);
      tested++;
      if (!route) continue;
      connected++;
      offsets.forEach((offset, k) => {
        if (completed(route, offset)) arrivals[k]++;
      });
      if (route.some((p) => p[2] & crossing)) crossings++;
      if (route.some((p) => p[2] & stairs)) steps++;
      if (process.argv.slice(2).includes(code))
        console.log(
          code,
          Math.round(a),
          Math.round(b),
          route.length,
          route.some((p) => p[2] & crossing),
        );
    }
  }
}
times.sort((a, b) => a - b);
console.log({
  offsets,
  arrivals,
  possible,
  tested,
  connected,
  crossings,
  steps,
  median: times[times.length >> 1],
  p95: times[Math.floor(times.length * 0.95)],
});
