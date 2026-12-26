import { wallClock } from "./wall-clock.js";
import { loadPackedReplay } from "./infrastructure/packed-replay.js";
import { liveSubscription } from "./infrastructure/live-subscription.js";
import { createReplay } from "./application/replay.js";
import { replaySpan, recordingStart, rideSpan, crossingChapter } from "./domain/replay.js";
import { sampleTelemetry } from "./domain/observation.js";
import { appendLive, appendRecorded } from "./infrastructure/vehicle-stream.js";
import { onSuspension } from "./suspension.js";
import { warmRoutes } from "./route-data.js";
import { primeHours } from "./prime-hours.js";
import files from "./asset-index.js";
import { createFleetSampler } from "./infrastructure/fleet-sampler.js";
import { farMotion } from "./infrastructure/far-motion.js";
import { assetFetch as fetch } from "./asset-url.js";
import { interpolate } from "./timeline.js";
import { sampleFerry } from "./simulation/ferry-motion.js";
import { alignStream } from "./tram.js";
const live = new Map(),
  recorded = new Map();
const replay = createReplay(recorded);
// Whose reports came since the fleet was last sampled.
const reported = new Set();
let liveBatch = 0,
  last = -Infinity,
  receivedAt = -Infinity;
let prune = 0;
// With live reports the recording stays packed until they are missing, or somebody
// is to be offered a recorded ride.
const patience = 8000;
let unpack, unpackAfter = Infinity;
function receiveReports(data) {
  const seconds = Date.now() / 1000;
  let fresh = false;
  for (const row of data) {
    const stream = appendLive(live, ...row);
    if (!stream) continue;
    reported.add(stream);
    if (Math.abs(seconds - row[0]) < 30) fresh = true;
  }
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
}
const subscription = liveSubscription(
  () => new Worker(new URL("./hfp.worker.js", import.meta.url), { type: "module" }),
  receiveReports,
);
export const watchEvents = subscription.watch;
export function hasReports() {
  return recorded.size>0 || live.size>2;
}
export async function connect(crossing = false, ride = null, chapter) {
  onSuspension(
    () => replay.pause(performance.now()),
    () => replay.resume(performance.now()),
  );
  const lively = !crossing && !ride && !globalThis.__HSL_REPLAY__ &&
      !new URLSearchParams(globalThis.location?.search).has("recording");
  if (lively) subscription.connect();
  const primeReplay = primeHours();
  if (!crossing && files?.["/replay-start.pack"]) {
    if (lively) {
      const wanted = new Promise((resolve) => { unpack = resolve; });
      unpackAfter = performance.now() + patience;
      loadPackedReplay(recorded, replay, false, primeReplay, wanted)
        .catch((error) => console.error("Recording unavailable", error));
    } else await loadPackedReplay(recorded, replay, !!ride, primeReplay);
  } else {
    const data = await (await fetch(crossing ? "/crossing.json" : "/replay.json")).json();
    const rows = data.rows ?? data;
    rows.forEach((row) => appendRecorded(recorded, ...row));
    const playback = replaySpan(recordingStart(rows), rows.at(-1)[0]);
    // Keep the general recording usable even if a chapter is unavailable.
    replay.start(playback, performance.now());
    if (crossing) {
      const voyage = crossingChapter(data.rows ? data : { rows, approach: playback.start }, chapter);
      replay.start(voyage.span, performance.now(), voyage);
      primeReplay?.(voyage.span.start, voyage.span.end);
      return voyage;
    }
    primeReplay?.(playback.start, playback.end);
  }
  if (ride) {
    const span = rideSpan(ride, recorded);
    if (!span) throw Error("Requested ride unavailable in this recording");
    replay.start(span, performance.now());
    return ride;
  }
}
// Render state belongs to each stream. Search handlers retain the vehicle
// identity, while the history and its recorded coordinates stay immutable.
const sampleFleet = createFleetSampler(farMotion(observe));
const wallTime = wallClock();
export const replayWindow = replay.window;
export function canReplayIntro() {
  unpack?.();
  return replay.canReplayIntro();
}
export const replayIntro = replay.replayIntro;
export function watchArrival(cue) {
  return replay.watchArrival(cue, performance.now());
}
export function read(now, view) {
  const { rideSource, ferry } = view;
  // A followed vehicle belongs to one timeline. In particular a recording
  // can contain the very same fleet number on a completely different trip.
  // On some devices performance.now() pauses during system sleep.
  // Poses expire against wall time, so reports must be fresh in both clocks.
  const seconds = wallTime(now) / 1000;
  const connected = now - last < 12000 && live.size > 2 && Math.abs(seconds - receivedAt) < 12;
  if (!connected && now > unpackAfter) unpack();
  const online = rideSource ?? connected;
  const time = online
    ? seconds - 3
    : replay.time(now);
  const fleet = sampleFleet(online ? live : recorded, {
    online, connected, time, seconds, ferry, batch: online ? liveBatch : 0, reported: online ? reported : undefined, eye: view.eye ?? view,
  }, view);
  reported.clear();
  return fleet;
}

// One interpolation and alignment per stream, shared by every consumer.
function observe(v, { online, connected, time, seconds, ferry }) {
  if (v.mode === "ferry" && connected && online && ferry) {
    const fix = ferry(v, seconds);
    if (fix) {
      const {line, to, routeId} = v.hfp;
      appendLive(live, fix.time, "ferry", v.id, line, to, fix.lat, fix.lon,
        fix.heading, fix.speed, null, null, null, null, routeId, true);
    }
  }
  const vehicle = interpolate(v, time, online);
  if (!vehicle) return;
  // Doors belong to the report that the picture is at, also when it runs late.
  sampleTelemetry(vehicle, v.points[v.cursor], time - (v.shown?.late ?? 0));
  if (v.mode === "ferry")
    sampleFerry(v, vehicle, time, online, replay.crossingFor(v.id));
  if (v.mode === "tram" || v.mode === "train")
    alignStream(v, vehicle, time);
  return vehicle;
}

// Requested by open vehicle and stop cards at feed-second cadence.
export function history(id, online) {
  return (online ? live : recorded).get(id);
}
