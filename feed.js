import { onSuspension } from "./suspension.js";
import { warmRoutes } from "./route-data.js";
import { seedHours } from "./helsinki-time.js";
import { takeBoot } from "./boot-assets.js";
import { primeHours } from "./prime-hours.js";
import files from "./asset-index.js";
import { extendReplay, expandedOrigin } from "./replay-stream.js";
import { openReplay } from "./replay-codec.js";
import {idleFleet, outsideIdleView} from "./idle-fleet.js";
import { assetFetch as fetch } from "./asset-url.js";
import { interpolate } from "./timeline.js";
import { deckHeading, mooredUntil, sailing, wakeBend } from "./ferry-motion.js";
import { alignStream } from "./tram.js";
import { project, platforms, limits } from "./world.js";
const live = new Map(),
  recorded = new Map();
let liveBatch = 0,
  last = -Infinity,
  receivedAt = -Infinity,
  start,
  end,
  origin;
export const modes = ["bus", "tram", "train", "metro", "ferry"];
function append(
  store,
  time, mode, id, line, to, lat, lon, angle, speed, delay, nextStop, doors, acceleration, routeId, ais,
) {
  if (!modes.includes(mode) || !line || line === "000" || !lat || !lon) return;
  const [x, z] = project(lat, lon);
  if (x < limits[0] || x > limits[1] || z < limits[2] || z > limits[3]) return;
  let v = store.get(id);
  if (!v) {
    // Keep a common pose layout for all five modes. Track alignment and
    // ferry motion can fill their optional channels without changing the
    // object shape used by sampling, projection and label placement.
    const pose = { id, mode, line, to, x, z, time, angle: -0, speed, delay,
      bend: -0, hinges: undefined, railOffsets: undefined };
    v = { mode, id, points: [], pose,
      from: null, until: null, dx: -0, dz: -0, turn: -0, duration: -0 };
    store.set(id, v);
  }
  const latest = v.points.at(-1);
  if (latest?.time >= time) {
    // HSL can resume just after the same sample arrived through AIS.
    // Replace the supplemental point so the new trip owns this timestamp.
    if (ais || !latest.ais || latest.time !== time || mode !== "ferry") return;
    v.points.pop();
  }

  const point = { line, to, x, z, time, angle: angle || 0, speed, delay, nextStop };
  if (store === live) {
    if (mode === "ferry") {
      if (ais) point.ais = true;
      else v.hfp = point;
      if (Number.isFinite(angle)) deckHeading(point, v.points.at(-1));
    }
    point.routeId = routeId;
    point.doors = doors;
    point.acceleration = acceleration;
  }
  v.points.push(point);
  if (store === live && v.points.length > 45) v.points.shift();
  return true;
}
let request, notify, watchWorker, token = 0;
export function watchEvents(stream, line, update) {
  const item = request = { id: stream.id, mode: stream.mode, line, token: ++token };
  notify = update;
  watchWorker?.postMessage(item);
  return () => {
    if (item !== request) return;
    request = notify = null;
    watchWorker?.postMessage(null);
  };
}
function subscribe() {
  if (globalThis.__HSL_REPLAY__ || new URLSearchParams(globalThis.location?.search).has("recording")) return;
  let worker,
    timer,
    hiddenSince,
    prune = 0;
  function stop() {
    hiddenSince = null;
    clearTimeout(timer);
    worker?.terminate();
    worker = watchWorker = undefined;
    notify?.({ status: "offline" });
  }
  function start() {
    clearTimeout(timer);
    if (worker || document.hidden) return;
    const source = (worker = new Worker(
      new URL("./hfp.worker.js", import.meta.url),
      { type: "module" },
    ));
    watchWorker = source;
    if (request) source.postMessage(request);
    source.onerror = () => {
      if (worker !== source) return;
      stop();
      timer = setTimeout(start, 15000);
    };
    source.onmessage = ({ data }) => {
      if (worker !== source) return;
      if (!Array.isArray(data)) {
        if (request && data.token === request.token) notify(data);
        return;
      }
      const seconds = Date.now() / 1000;
      let fresh = false;
      for (const row of data)
        if (append(live, ...row) && Math.abs(seconds - row[0]) < 30) fresh = true;
      if (fresh) {
        if (!liveBatch) warmRoutes();
        liveBatch++;
        last = performance.now();
        receivedAt = seconds;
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
      hiddenSince ??= Date.now();
      clearTimeout(timer);
      timer = setTimeout(stop, 20000);
    } else {
      // A suspended timer can still be queued on return. Do not retain
      // an expired socket until the next MQTT heartbeat.
      if (worker && hiddenSince != null && Date.now() - hiddenSince >= 20000)
        stop();
      hiddenSince = null;
      start();
    }
  });
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", start);
  start();
}
export function hasReports() {
  return recorded.size>0 || live.size>2;
}
let crossingReplay = false, reverseAt;
export async function connect(crossing = false, rideId = null, chapter) {
  // Do not race through a recorded departure while the tab is suspended.
  let hiddenAt = null;
  function pauseReplay() {
    hiddenAt ??= performance.now();
  }
  function resumeReplay() {
    if (document.hidden || hiddenAt === null) return;
    if (origin != null) origin += performance.now() - Math.max(origin, hiddenAt);
    hiddenAt = null;
  }
  onSuspension(pauseReplay, resumeReplay);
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
      origin = expandedOrigin(origin, period, hiddenAt ?? performance.now());
      end = first.end;
      return;
    }
    end = first.end;
  } else {
    const data = await (await fetch(crossing ? "/crossing.json" : "/replay.json")).json();
    const rows = data.rows ?? data;
    rows.forEach((row) => append(recorded, ...row));
    crossingReplay = crossing && !!data.rows;
    reverseAt = data.reverse;
    start = crossingReplay
      ? chapter === "island" ? rows[0][0] : chapter === "arrival" ? data.arrival - 24 : data.approach
      : rows[Math.floor(rows.length * 0.005)][0];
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
          : tramDeparture;
    start = points.find((p) => p.time >= from).time;
    end = points.at(-1).time;
  }
  origin = performance.now();
}
// Render state belongs to each stream. Search handlers retain the vehicle
// identity, while the history and its recorded coordinates stay immutable.
const vehicles = [], nearby = idleFleet();
// Reuse the full recording already fetched for offline operation. Never seek
// while the short opening pack is still being extended.
const tramDeparture = 1797190533;
export function replayWindow() {
  return { streams: recorded, from: start + 4, until: end - 1, crossing: crossingReplay };
}
// Seek the whole recording, including the vessel. Never shift Live or
// the normal offline fleet. Leave the final approach to watch in real time.
export function watchArrival(wait) {
  if (!crossingReplay || !wait || document.hidden) return;
  const now = performance.now();
  const seconds = wait(replayTime(now));
  if (!(seconds > 60)) return false;
  origin -= (seconds - 25) * 1000;
  return true;
}
function replayTime(now) {
  return start + 4 + (((now - origin) / 1000) % (end - start - 5));
}
export function canReplayTram() {
  return end >= tramDeparture + 35 && start <= tramDeparture &&
    recorded.get("40-422")?.points.at(-1)?.time >= tramDeparture + 35;
}
export function replayTram(now) {
  if (!canReplayTram()) return;
  origin = now - (tramDeparture - start) * 1000;
  return "40-422";
}
export function read(now, x, z, localDistance=0, moving=false, idlePlanes, rideSource, ferry) {
  // A followed vehicle belongs to one timeline. In particular a recording
  // can contain the very same fleet number on a completely different trip.
  // On some devices performance.now() pauses during system sleep.
  // Poses expire against wall time, so reports must be fresh in both clocks.
  const seconds = Date.now() / 1000;
  const connected = now - last < 12000 && live.size > 2 && Math.abs(seconds - receivedAt) < 12;
  const online = rideSource ?? connected;
  const time = online
    ? seconds - 3
    : replayTime(now);
  const streams=online?live:recorded;
  const local = nearby.begin(streams, time, x, z, localDistance, moving, online ? liveBatch : 0);
  let active = 0;
  for (const v of local || streams.values()) {
    if (local && idlePlanes && outsideIdleView(v.pose, x, z, idlePlanes)) continue;
    if (v.mode === "ferry" && connected && online && ferry) {
      const fix = ferry(v, seconds);
      if (fix) {
        const {line, to, routeId} = v.hfp;
        append(live, fix.time, "ferry", v.id, line, to, fix.lat, fix.lon,
          fix.heading, fix.speed, null, null, null, null, routeId, true);
      }
    }
    const vehicle = interpolate(v, time, online);
    if (!vehicle) continue;
    if (online) {
      // Discrete state follows the displayed report, never the next
      // interpolation endpoint. Drop stale readings during a dropout.
      const point = v.points[v.cursor];
      const fresh = time >= point.time && time - point.time < 4;
      vehicle.doors = fresh ? point.doors : null;
      vehicle.acceleration = fresh ? point.acceleration : null;
    }
    if (v.mode === "ferry") {
      const p = v.points,
        i = v.cursor;
      if (online) {
        vehicle.reverse = p[i].reverse;
        vehicle.ais = p[i].ais;
        v.sailing = sailing(vehicle, v.sailing, p[i], time, p.at(-1));
      }
      if (crossingReplay) vehicle.reverse = time >= reverseAt;
      if (online || crossingReplay) {
        // Live also has a three-second buffer. Only use an actual second
        // report, never a prediction, to bridge a stationary interval.
        const next = p[i + 1]?.time - p[i].time <= 25 ? p[i + 1] : null;
        vehicle.sampleUntil = next?.time;
        vehicle.reportedSpeed = p[i].speed;
        vehicle.mooredUntil = mooredUntil(p[i - 1], p[i], next);
      }
      vehicle.bend = wakeBend(vehicle, p, i);
    }
    if (v.mode === "tram" || v.mode === "train")
      alignStream(v, vehicle, time, platforms);
    if (local) {
      // A stream can expire during the cache window. Do not retain its
      // previous pose in the draw list after sample() returns null.
      nearby.poses[active++] = vehicle;
    } else {
      vehicles[active++] = vehicle;
      if (localDistance) nearby.add(v,vehicle);
    }
  }
  if (local) nearby.poses.length = active;
  else vehicles.length = active;
  return { online, connected, time, vehicles, local: localDistance ? nearby.poses : vehicles };
}

// Requested by open vehicle and stop cards at feed-second cadence.
export function history(id, online) {
  return (online ? live : recorded).get(id);
}
