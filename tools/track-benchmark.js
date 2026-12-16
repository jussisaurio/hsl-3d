import { readFileSync, readdirSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { createHash } from "node:crypto";
import { tramTile, alignTram, alignRailway, alignStream } from "../tram.js";
import assert from "node:assert/strict";
import { stationTracks } from "../station.js";
import { sample } from "../timeline.js";
const keys = new Set();
let platforms;
let count = 0;
for (const f of readdirSync("public/tiles")) {
  if (!/^\d+-\d+\.pbf$/.test(f)) continue;
  const key = f.slice(0, -4),
    [a, b] = key.split("-").map(Number);
  const layer = new VectorTile(new PbfReader(readFileSync("public/tiles/" + f)))
    .layers.transportation;
  if (key === "9327-4742") platforms = stationTracks(layer, 1216);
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
const samples = [],
  streams = new Map();
for (const [time, mode, id, , , lat, lon, angle] of JSON.parse(
  readFileSync("public/replay.json"),
)) {
  if (!["train", "tram"].includes(mode)) continue;
  const a = 8192 + (lon * 16384) / 360,
    b = 8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI);
  if (keys.has(Math.floor(a) + "-" + Math.floor(b))) {
    samples.push({
      x: (a - 9327) * 1216,
      z: (b - 4742) * 1216,
      angle: angle || 0,
      id,
      mode,
      time,
    });
    if (!streams.has(id)) streams.set(id, { id, mode, points: [], pose: {} });
    streams.get(id).points.push(samples.at(-1));
  }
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
function frames(hash) {
  let matches = 0;
  for (let frame = 0; frame < 1200; frame++) {
    const time = samples[0].time + 4 + frame / 60;
    for (const v of streams.values()) {
      const vehicle = sample(v, time, false, v.pose);
      if (!vehicle) continue;
      alignStream(v, vehicle, time, platforms);
      if (v.rail) matches++;
      if (hash)
        hash.update(
          JSON.stringify([
            v.id,
            vehicle.x,
            vehicle.z,
            vehicle.angle,
            vehicle.hinges,
            vehicle.railOffsets,
          ]),
        );
    }
  }
  return matches;
}
const hash = createHash("sha256");
const fixes = {
  count,
  samples: samples.length,
  aligned: run(hash),
  digest: hash.digest("hex"),
};
console.log(fixes);
const replay = createHash("sha256");
const result = {
  streams: streams.size,
  matches: frames(replay),
  digest: replay.digest("hex"),
};
console.log(result);
// Reference output from d5e1673 on the release Mac. Include both raw
// track matching and the interpolated feed with platform continuity.
assert.equal(
  fixes.digest,
  "4614f5b76d801d3c8605e4041801fe5423455e6eb2e9634e60065b2fd5671d23",
);
assert.equal(
  result.digest,
  "75933d02691c896698eb7be02b2bf44af9647caf22227fb7d7fab2920b6ea35b",
);
assert.equal(result.matches, 92329);
if (!process.argv.includes("--check")) {
  const ms = [];
  for (let i = 0; i < 14; i++) {
    global.gc?.();
    const start = performance.now();
    frames();
    if (i >= 3) ms.push(performance.now() - start);
  }
  global.gc?.();
  console.log(
    "Median milliseconds per 1,200 ticks",
    ms.sort((a, b) => a - b)[5],
  );
}
