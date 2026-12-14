import { readFileSync, readdirSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { createHash } from "node:crypto";
import { tramTile, alignTram, alignRailway } from "./tram.js";
const keys = new Set();
let count = 0;
for (const f of readdirSync("public/tiles")) {
  if (!/^\d+-\d+\.pbf$/.test(f)) continue;
  const key = f.slice(0, -4),
    [a, b] = key.split("-").map(Number);
  const layer = new VectorTile(new PbfReader(readFileSync("public/tiles/" + f)))
    .layers.transportation;
  const tram = [],
    rail = [];
  for (let i = 0; i < layer?.length; i++) {
    const way = layer.feature(i),
      p = way.properties;
    if (way.type !== 2 || p.brunnel === "tunnel") continue;
    const dest =
      p.class === "transit" && ["tram", "light_rail"].includes(p.subclass)
        ? tram
        : p.class === "rail" && p.subclass === "rail"
          ? rail
          : null;
    if (!dest) continue;
    for (const line of way.loadGeometry())
      for (let j = 1; j < line.length; j++) {
        for (const point of [line[j - 1], line[j]])
          dest.push(
            (point.x * 1216) / way.extent,
            (point.y * 1216) / way.extent,
          );
      }
  }
  keys.add(key);
  count += (tram.length + rail.length) / 4;
  tramTile(
    { key, x: a - 9327, y: b - 4742 },
    new Float32Array(tram),
    new Float32Array(rail),
  );
}
const samples = [];
for (const [, mode, id, , , lat, lon, angle] of JSON.parse(
  readFileSync("public/replay.json"),
)) {
  if (!["train", "tram"].includes(mode)) continue;
  const a = 8192 + (lon * 16384) / 360,
    b = 8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI);
  if (keys.has(Math.floor(a) + "-" + Math.floor(b)))
    samples.push({
      x: (a - 9327) * 1216,
      z: (b - 4742) * 1216,
      angle: angle || 0,
      id,
      mode,
    });
}
function run(hash) {
  const positions = new Map();
  let hits = 0;
  for (const p of samples) {
    const v = {
      x: p.x,
      z: p.z,
      angle: p.angle,
      railOffsets: null,
      hinges: null,
    };
    const snap = p.mode === "train" ? alignRailway : alignTram;
    const next = snap(v, positions.get(p.id));
    positions.set(p.id, next);
    if (next) hits++;
    if (hash) hash.update(JSON.stringify(v));
  }
  return hits;
}
const hash = createHash("sha256");
console.log({
  count,
  samples: samples.length,
  aligned: run(hash),
  digest: hash.digest("hex"),
});
const ms = [];
for (let i = 0; i < 17; i++) {
  const start = performance.now();
  run();
  ms.push(performance.now() - start);
}
console.log("Median milliseconds per replay", ms.sort((a, b) => a - b)[8]);
