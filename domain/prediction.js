import { sameService, serviceIdentity } from "./service.js";
// The finish line is a time, not a place. Score the same interpolated map
// positions the viewer sees, including turns and stops, in local metres.
export const raceSeconds = 15;
export const derbyTitle = `The ${raceSeconds}-second derby`;
const modes = new Set(["bus", "tram", "train", "ferry"]);
const lost = "A signal has gone missing. The inquiry will be held on a bus.";

function fresh(v, time) {
  return (
    v &&
    Number.isFinite(v.x) &&
    Number.isFinite(v.z) &&
    time >= v.time &&
    time - v.time <= 9
  );
}

// The feed reuses vehicle objects in place, so never retain a live pose.
function side(v) {
  return { ...serviceIdentity(v), x: v.x, z: v.z, speed: v.speed, distance: 0 };
}

export function createRace({ vehicles, time, online }, random = Math.random) {
  const candidates = [];
  const ids = new Set();
  for (const v of vehicles) {
    if (
      !fresh(v, time) ||
      time - v.time > 5 ||
      !modes.has(v.mode) ||
      !v.id ||
      !v.line ||
      !Number.isFinite(v.speed) ||
      v.speed < 1.5 ||
      v.x * v.x + v.z * v.z > 3000 ** 2 ||
      ids.has(v.id)
    )
      continue;
    ids.add(v.id);
    candidates.push(v);
  }
  if (candidates.length < 2) return null;

  // One random anchor, then one linear pass. Prefer distinct services
  // close enough to watch together, with comparable starting speeds.
  const a = candidates[Math.floor(random() * candidates.length)];
  let b,
    best = Infinity;
  for (const v of candidates) {
    if (v === a) continue;
    const gap = Math.hypot(v.x - a.x, v.z - a.z);
    const cost =
      gap / 400 +
      (gap < 65 ? 3 : 0) +
      Math.abs(v.speed - a.speed) / 2 +
      (v.mode !== a.mode ? 0 : v.line === a.line ? 5 : 1) +
      random() * 1.5;
    if (cost < best) {
      best = cost;
      b = v;
    }
  }
  return {
    online,
    a: side(a),
    b: side(b),
    start: time,
    last: time,
    started: false,
    elapsed: 0,
    result: null,
    comment: "",
  };
}

function find(vehicles, entry, time) {
  const v = vehicles.find((v) => sameService(v, entry));
  return fresh(v, time) ? v : null;
}

function sourceChanged(race, online) {
  if (race.online === online) return false;
  cancel(race, "The feed changed mid-race. Nobody has been disqualified.");
  return true;
}

function cancel(race, reason) {
  race.result = "void";
  race.comment = reason;
  return race;
}

// A spectator can take time to pick a favourite. Refresh both positions
// on the same tick, without scoring the trip made while they deliberated.
export function previewRace(race, { vehicles, time, online }) {
  if (!race || race.result || race.started || sourceChanged(race, online))
    return false;
  const a = find(vehicles, race.a, time),
    b = find(vehicles, race.b, time);
  if (!a || !b || time < race.last) {
    cancel(race, lost);
    return false;
  }
  for (const [entry, v] of [
    [race.a, a],
    [race.b, b],
  ]) {
    entry.x = v.x;
    entry.z = v.z;
    entry.speed = v.speed;
  }
  race.last = time;
  return true;
}

export function startRace(race, sample) {
  if (!previewRace(race, sample)) return false;
  const { time } = sample;
  race.started = true;
  race.start = race.last = time;
  return true;
}

function advance(entry, v, metres, fraction) {
  entry.x += (v.x - entry.x) * fraction;
  entry.z += (v.z - entry.z) * fraction;
  entry.distance += metres * fraction;
  entry.speed = v.speed;
}

function finish(race) {
  const gap = race.a.distance - race.b.distance;
  // Give GPS noise a vote in close finishes.
  if (Math.abs(gap) <= 3) {
    race.result = "tie";
    race.comment =
      Math.max(race.a.distance, race.b.distance) < 3
        ? "Both vehicles have successfully remained in Helsinki."
        : "Within three metres. The photo finish was taken by a satellite.";
    return;
  }
  race.result = gap > 0 ? "a" : "b";
  const winner = race[race.result];
  const other = gap > 0 ? race.b : race.a;
  if (other.distance < 5)
    race.comment =
      "A bold strategy from the runner-up. Almost no travel expenses.";
  else if (Math.abs(gap) < 12)
    race.comment = "A narrow margin. Please stand clear of it.";
  else if (winner.mode === "ferry")
    race.comment = "The sea has won. An awkward day for the roads department.";
  else if (winner.mode === "tram" && other.mode === "bus")
    race.comment = "The tram stuck to its original plan. It had little choice.";
  else if (winner.mode === "train")
    race.comment =
      "The train will celebrate by continuing to the next station.";
  else if (Math.abs(gap) > 85)
    race.comment = "A comfortable lead. Seating availability may vary.";
  else race.comment = "No medals today. The podium is in a bus lane.";
}

export function updateRace(race, { vehicles, time, online }) {
  if (!race?.started || race.result || sourceChanged(race, online)) return race;
  const dt = time - race.last;
  if (dt === 0) return race;
  if (!(dt > 0 && dt <= 2))
    return cancel(race, "The clock skipped a stop. This round is void.");
  const a = find(vehicles, race.a, time),
    b = find(vehicles, race.b, time);
  if (!a || !b) return cancel(race, lost);
  const da = Math.hypot(a.x - race.a.x, a.z - race.a.z);
  const db = Math.hypot(b.x - race.b.x, b.z - race.b.z);
  // Reject implausible steps before changing either score. A few metres
  // of slack allow for map matching at junctions.
  if (Math.max(da, db) > 45 * dt + 4)
    return cancel(
      race,
      "Teleportation detected. Outside the scope of public transport.",
    );

  const end = race.start + raceSeconds;
  const fraction = Math.min(1, (end - race.last) / dt);
  advance(race.a, a, da, fraction);
  advance(race.b, b, db, fraction);
  race.last = Math.min(time, end);
  race.elapsed = race.last - race.start;
  if (time >= end) finish(race);
  return race;
}
