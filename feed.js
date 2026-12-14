import { seedHours } from "./helsinki-time.js";
import { takeBoot } from "./boot-assets.js";
import { primeHours } from "./prime-hours.js";
import files from "./asset-index.js";
import { extendReplay } from "./replay-stream.js";
import { openReplay } from "./replay-codec.js";
import {idleFleet} from "./idle-fleet.js";
import { assetFetch as fetch } from "./asset-url.js";
import { sample } from "./timeline.js";
import { sailing, wakeBend } from "./ferry-motion.js";
import { alignRailway, alignTram } from "./tram.js";
import { alignTrain } from "./station.js";
import { project, platforms, limits } from "./world.js";
const live = new Map(),
  recorded = new Map();
let liveBatch = 0,
  last = -Infinity,
  start,
  end,
  origin;
export const modes = ["bus", "tram", "train", "metro", "ferry"];
function append(
  store,
  time, mode, id, line, to, lat, lon, angle, speed, delay,
) {
  if (!modes.includes(mode) || !line || line === "000" || !lat || !lon) return;
  const [x, z] = project(lat, lon);
  if (x < limits[0] || x > limits[1] || z < limits[2] || z > limits[3]) return;
  let v = store.get(id);
  if (!v) {
    v = { mode, id, points: [] };
    store.set(id, v);
  }
  if (v.points.at(-1)?.time >= time) return;

  v.points.push({ line, to, x, z, time, angle: angle || 0, speed, delay });
  if (store === live && v.points.length > 45) v.points.shift();
  return true;
}
function subscribe() {
  if (globalThis.__HSL_REPLAY__) return;
  let worker,
    timer,
    prune = 0;
  function stop() {
    clearTimeout(timer);
    worker?.terminate();
    worker = undefined;
  }
  function start() {
    clearTimeout(timer);
    if (worker || document.hidden) return;
    const source = (worker = new Worker(
      new URL("./hfp.worker.js", import.meta.url),
      { type: "module" },
    ));
    source.onerror = () => {
      if (worker !== source) return;
      stop();
      timer = setTimeout(start, 15000);
    };
    source.onmessage = ({ data }) => {
      if (worker !== source) return;
      const seconds = Date.now() / 1000;
      let fresh = false;
      for (const row of data)
        if (append(live, ...row) && Math.abs(seconds - row[0]) < 30) fresh = true;
      if (fresh) {
        liveBatch++;
        last = performance.now();
      }
      if (seconds > prune) {
        for (const [id, v] of live)
          if (seconds - v.points.at(-1).time > 120) live.delete(id);
        prune = seconds + 15;
      }
    };
  }
  // Brief tab switches retain the trajectory. Do not leave a city-wide
  // subscription and a busy parser running indefinitely behind other tabs.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimeout(timer);
      timer = setTimeout(stop, 20000);
    } else start();
  });
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", start);
  start();
}
export function hasReports() {
  return recorded.size>0 || live.size>2;
}
export async function connect(crossing = false, rideId = null) {
  if (!crossing && !rideId) subscribe();
  const primeReplay = primeHours();
  if (!crossing && files?.["/replay-start.pack"]) {
    const load = async path => {
      const response = await fetch(path);
      if (!response.ok) throw Error(path+" HTTP "+response.status);
      return response.arrayBuffer();
    };
    const path = "/replay-start.pack";
    const opening = takeBoot(path) ?? load(path);
    const pending = load("/replay.pack").then(bytes=>({bytes}),error=>({error}));
    const head = openReplay(await opening ?? await load(path));
    const first = head.metadata;
    seedHours(first.hours);
    const add = append.bind(null, recorded);
    primeReplay?.(first.start,first.end);
    // Deep links seek beyond the first window. Don't publish the fleet
    // until their requested departure is available.
    if (!rideId) {
      head.read(add);
      start = first.start;
      end = first.cutoff;
      origin = performance.now();
    }
    const tail = await pending;
    if (tail.error) throw tail.error;
    const detail = await extendReplay(recorded, rideId ? head : null, openReplay(tail.bytes), append);
    performance.mark("hsl-replay-ready", { detail });
    if (!rideId) {
      // Preserve the clock if a slow fetch already looped the short replay.
      const period = 1000*(end-start-5);
      origin += Math.floor((performance.now()-origin)/period)*period;
      end = first.end;
      return;
    }
    end = first.end;
  } else {
    const rows = await (await fetch(crossing ? "/crossing.json" : "/replay.json")).json();
    rows.forEach((row) => append(recorded, ...row));
    start = rows[Math.floor(rows.length * 0.005)][0];
    end = rows.at(-1)[0];
    primeReplay?.(start,end);
  }
  // Keep the surrounding fleet on the original timeline for side views.
  if (rideId) {
    const points = recorded.get(rideId).points;
    // Begin at the bus departure, skipping the initial terminal layover.
    const from =
      rideId === "90-1020"
        ? 1797190573
        : rideId === "6-1082"
          ? 1797190558
          : 1797190533;
    start = points.find((p) => p.time >= from).time;
    end = points.at(-1).time;
  }
  origin = performance.now();
}
// Render state belongs to each stream. Search handlers retain the vehicle
// identity, while the history and its recorded coordinates stay immutable.
const vehicles = [], nearby = idleFleet();
export function read(now, x, z, localDistance=0, moving=false) {
  const online = now - last < 12000 && live.size > 2;
  const time = online
    ? Date.now() / 1000 - 3
    : start + 4 + (((now - origin) / 1000) % (end - start - 5));
  const streams=online?live:recorded;
  const local = nearby.begin(streams, time, x, z, localDistance, moving, online ? liveBatch : 0);
  if (!local) vehicles.length = 0;
  let active = 0;
  for (const v of local || streams.values()) {
    const vehicle = sample(v, time, online, (v.pose ??= {}));
    if (!vehicle) continue;
    if (v.mode === "ferry") {
      const p = v.points,
        i = v.cursor;
      if (online) v.sailing = sailing(vehicle, v.sailing, p[i], time, p.at(-1));
      vehicle.bend = wakeBend(vehicle, p, i);
    }
    if (v.mode === "tram") {
      vehicle.hinges = undefined;
      v.rail = alignTram(
        vehicle,
        time >= v.lastTime && time - v.lastTime < 4 ? v.rail : null,
      );
      v.lastTime = time;
    }
    if (v.mode === "train") {
      vehicle.railOffsets = undefined;
      const previous =
        time >= v.lastTime && time - v.lastTime < 5 ? v.track : undefined;
      v.track = alignTrain(vehicle, platforms, previous);
      v.rail = v.track
        ? { x: vehicle.x, z: vehicle.z }
        : alignRailway(
            vehicle,
            time >= v.lastTime && time - v.lastTime < 5 ? v.rail : null,
          );
      v.lastTime = time;
    }
    if (local) {
      // A stream can expire during the cache window. Do not retain its
      // previous pose in the draw list after sample() returns null.
      nearby.poses[active++] = vehicle;
    } else {
      vehicles.push(vehicle);
      nearby.add(v,vehicle);
    }
  }
  if (local) nearby.poses.length = active;
  return { online, time, vehicles, local: localDistance ? nearby.poses : vehicles };
}

// Requested once per feed second, only for the open vehicle card.
export function history(id, online) {
  return (online ? live : recorded).get(id);
}
