import { maxPoseAge } from "./observation.js";

// Editorial entry points into public/replay.json, expressed in HFP seconds.
// A ride may only use the contiguous run of the advertised service.
export const introRide = {
  mode: "tram", id: "40-422", line: "7", to: "Länsisatama",
  departure: 1797190533, stop: "Snellmaninkatu", minimumSeconds: 35,
};
export const recordedRides = [
  introRide,
  { mode: "tram", id: "40-649", line: "12", to: "Laajasalo", departure: 1797190534 },
  // Two minutes without a stop, over the bridges to Kruunuvuorenranta.
  { mode: "tram", id: "40-645", line: "11", to: "Kruunuvuori", departure: 1797190533 },
  { mode: "bus", id: "6-1082", line: "67", to: "Torpparinmäki", departure: 1797190558 },
  { mode: "train", id: "90-1020", line: "I", to: "Lentoasema", departure: 1797190573 },
  // Out of Kulosaari and over the strait to Kalasatama, all of it above ground.
  { mode: "metro", id: "50-319", line: "M1", to: "Kivenlahti", departure: 1797190551 },
  // From the platform of Sörnäinen out of the rock, over the streets to Kulosaari.
  { mode: "metro", id: "50-306", line: "M2", to: "Mellunmäki", departure: 1797190533 },
  { mode: "ferry", id: "60-4", line: "19", to: "Suomenlinna, päälait", departure: 1797190564 },
];

export function rideFor(mode, line, rides = recordedRides) {
  return rides.find(ride => ride.mode === mode && (!line || ride.line === line));
}

export function recordingStart(rows) {
  if (!rows.length) throw Error("Empty recording");
  return rows[Math.floor(rows.length * 0.005)][0];
}

// Leave a four-second interpolation lead and a one-second tail where
// possible. Tiny recordings hold their sole sample or loop their full span.
export function replaySpan(start, end) {
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start)
    throw Error("Invalid recording interval");
  const guarded = end - start > 5;
  const from = guarded ? start + 4 : start;
  const until = guarded ? end - 1 : end;
  return { start, end, from, until, period: until - from };
}

export function replaySecond(span, elapsed) {
  if (!span) return;
  return span.from + (span.period ? Math.max(0, elapsed) % span.period : 0);
}

export function rideSpan(ride, streams) {
  const stream = streams.get(ride.id);
  if (!stream || stream.mode !== ride.mode) return;
  const points = stream.points;
  const first = points.findIndex(p => p.time === ride.departure &&
    p.line === ride.line && p.to === ride.to);
  if (first < 0) return;
  let last = first;
  while (last + 1 < points.length) {
    const next = points[last + 1];
    if (next.line !== ride.line || next.to !== ride.to ||
        next.time - points[last].time > maxPoseAge) break;
    last++;
  }
  if (points[last].time - points[first].time <= 5) return;
  return replaySpan(points[first].time, points[last].time);
}

// Seconds on the recording clock. Leave the final approach visible.
export const arrivalSkip = Object.freeze({
  minimumWait: 60,
  lead: 25,
  approach: 40,
});

export function crossingChapter(data, chapter) {
  const { rows, arrival, approach, reverse, ferryId } = data;
  const ids = new Set();
  for (const [, mode, id] of rows) if (mode === "ferry") ids.add(id);
  const id = ferryId ?? (ids.size === 1 ? ids.values().next().value : undefined);
  if (!id || !ids.has(id)) throw Error("Missing or ambiguous crossing ferry");
  const start = chapter === "island" ? rows[0][0] : chapter === "arrival" ? arrival - 24 : approach;
  const span = replaySpan(start, rows.at(-1)[0]);
  return { id, mode: "ferry", span, reverse };
}
