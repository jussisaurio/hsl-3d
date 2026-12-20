import { workerErrors } from "./infrastructure/worker-errors.js";
import { introRide, replaySpan, replaySecond, recordingStart, rideSpan, crossingChapter } from "./domain/replay.js";
import { sampleTelemetry } from "./domain/observation.js";
export { modes } from "./domain/observation.js";
import { appendLive, appendRecorded } from "./infrastructure/vehicle-stream.js";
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
import { mooredUntil, sailing, wakeBend } from "./ferry-motion.js";
import { alignStream } from "./tram.js";
const live = new Map(),
  recorded = new Map();
let liveBatch = 0,
  last = -Infinity,
  receivedAt = -Infinity,
  playback,
  origin;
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
    workerErrors(source, () => {
      if (worker !== source) return;
      stop();
      timer = setTimeout(start, 15000);
    });
    source.onmessage = ({ data }) => {
      if (worker !== source) return;
      if (!Array.isArray(data)) {
        if (request && data.token === request.token) notify(data);
        return;
      }
      const seconds = Date.now() / 1000;
      let fresh = false;
      for (const row of data)
        if (appendLive(live, ...row) && Math.abs(seconds - row[0]) < 30) fresh = true;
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
export async function connect(crossing = false, ride = null, chapter) {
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
  if (!crossing && !ride) subscribe();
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
    const add = appendRecorded.bind(null, recorded);
    primeReplay?.(first.start,first.end);
    // Deep links seek beyond the first window. Don't publish the fleet
    // until their requested departure is available.
    if (!ride) {
      head.read(add);
      playback = replaySpan(first.start, first.cutoff);
      origin = performance.now();
    }
    const tail = await pending;
    if (tail.error) throw tail.error;
    const detail = await extendReplay(recorded, ride ? head : null, openReplay(tail.bytes), appendRecorded);
    performance.mark("hsl-replay-ready", { detail });
    if (!ride) {
      // Preserve the clock if a slow fetch already looped the short replay.
      if (playback.period) origin = expandedOrigin(origin, playback.period * 1000, hiddenAt ?? performance.now());
      playback = replaySpan(first.start, first.end);
      return;
    }
    playback = replaySpan(first.start, first.end);
  } else {
    const data = await (await fetch(crossing ? "/crossing.json" : "/replay.json")).json();
    const rows = data.rows ?? data;
    rows.forEach((row) => appendRecorded(recorded, ...row));
    playback = replaySpan(recordingStart(rows), rows.at(-1)[0]);
    origin = performance.now();
    if (crossing) {
      const voyage = crossingChapter(data.rows ? data : { rows, approach: playback.start }, chapter);
      playback = voyage.span;
      crossingReplay = true;
      reverseAt = voyage.reverse;
      primeReplay?.(playback.start, playback.end);
      return voyage;
    }
    primeReplay?.(playback.start, playback.end);
  }
  origin = performance.now();
  if (ride) {
    const span = rideSpan(ride, recorded);
    if (!span) throw Error("Requested ride unavailable in this recording");
    playback = span;
    return ride;
  }
}
// Render state belongs to each stream. Search handlers retain the vehicle
// identity, while the history and its recorded coordinates stay immutable.
const vehicles = [], nearby = idleFleet();
// Reuse the full recording already fetched for offline operation. Never seek
// while the short opening pack is still being extended.
export function replayWindow() {
  return { streams: recorded, from: playback?.from, until: playback?.until, crossing: crossingReplay };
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
  return replaySecond(playback, (now - origin) / 1000);
}
export function canReplayIntro() {
  if (!playback || playback.start > introRide.departure ||
      playback.end < introRide.departure + introRide.minimumSeconds) return false;
  const span = rideSpan(introRide, recorded);
  return !!span && span.start === introRide.departure && span.end >= span.start + introRide.minimumSeconds;
}
export function replayIntro(now) {
  if (!canReplayIntro()) return;
  origin = now - (introRide.departure - playback.start) * 1000;
  return introRide;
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
        appendLive(live, fix.time, "ferry", v.id, line, to, fix.lat, fix.lon,
          fix.heading, fix.speed, null, null, null, null, routeId, true);
      }
    }
    const vehicle = interpolate(v, time, online);
    if (!vehicle) continue;
    sampleTelemetry(vehicle, v.points[v.cursor], time);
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
      alignStream(v, vehicle, time);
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
