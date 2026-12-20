import { decodeStops } from "../street-stop-codec.js";
// Short, aggregate-only live probe. Count each bus/stop pair once at each
// eligibility stage. No passenger counts, individual records or log files.
import { readFileSync } from "node:fs";
import { listenHfp } from "../hfp-stream.js";
import { batchReports } from "../hfp-batch.js";
import { interpolate } from "../timeline.js";
import { stableOpening } from "../simulation/bus-transfer.js";
const stops = decodeStops(JSON.parse(readFileSync("public/stops.json")));
const streams = new Map(),
  near = new Set(),
  stable = new Set(),
  matched = new Set();
const open = new Set(),
  first = new Map(),
  later = new Set();
const duration = process.argv.includes("--journey") ? 180 : 45;
listenHfp(
  batchReports((rows) => {
    for (const [
      time,
      mode,
      id,
      line,
      ,
      lat,
      lon,
      angle,
      speed,
      ,
      ,
      doors,
    ] of rows) {
      if (mode !== "bus") continue;
      const x = ((lon / 360) * 16384 + 8192 - 9327) * 1216;
      const z =
        (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
          4742) *
        1216;
      if (!streams.has(id)) streams.set(id, { id, mode, pose: {}, points: [] });
      const { points } = streams.get(id);
      if (points.length && points.at(-1).time >= time) continue;
      points.push({ time, line, x, z, angle: angle || 0, speed, doors });
      if (points.length > 10) points.shift();
    }
  }),
);
setInterval(() => {
  const time = Date.now() / 1000 - 3;
  for (const stream of streams.values()) {
    const v = interpolate(stream, time, true);
    if (
      !v ||
      stream.points[stream.cursor].doors !== 1 ||
      v.time > time ||
      time - v.time >= 4
    )
      continue;
    v.doors = 1;
    open.add(v.id);
    for (const { x, z, angle: a, mode, code, services } of stops) {
      if (
        mode !== "bus" ||
        Math.abs(x - v.x) > 11 ||
        Math.abs(z - v.z) > 11 ||
        !services.includes(v.line)
      )
        continue;
      const key = v.id + ":" + code;
      near.add(key);
      if (matched.has(key) || !stableOpening(v, stream, time)) continue;
      stable.add(key);
      const yaw = (v.angle * Math.PI) / 180;
      const side = Math.cos(yaw) * (x - v.x) + Math.sin(yaw) * (z - v.z);
      if (side >= 1.8 && side < 3.5 && Math.sin(yaw - a) > 0.83) {
        matched.add(key);
        const origin = first.get(v.id);
        if (!origin) first.set(v.id, { code, line: v.line, x: v.x, z: v.z });
        else if (
          origin.code !== code &&
          origin.line === v.line &&
          Math.hypot(origin.x - v.x, origin.z - v.z) > 45
        )
          later.add(v.id);
      }
    }
  }
}, 220);
setTimeout(() => {
  console.log({
    buses: streams.size,
    openBuses: open.size,
    servedStopPairs: near.size,
    bufferedPairs: stable.size,
    alignedPairs: matched.size,
    alignedBuses: first.size,
    multipleStops: later.size,
    seconds: duration,
  });
  process.exit(streams.size ? 0 : 1);
}, duration * 1000);
