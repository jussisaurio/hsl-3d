import { project, limits } from "../domain/grid.js";
import { modes } from "../domain/transit-modes.js";
import { deckHeading } from "../simulation/ferry-motion.js";

// The packed reader calls these directly without allocating a row per fix.
// Live history rolls forward. Recorded history must remain seekable.
export const appendLive = append.bind(null, true);
export const appendRecorded = append.bind(null, false);

// Two vehicles of one operator can report under the same number, on two lines
// in two parts of the city. The second one gets a stream of its own, or both
// would be drawn as one that leaps from place to place.
const quickest = 60, slack = 300, silence = 120;
function ownerOf(store, id, mode, line, time, x, z) {
  const second = id + "/" + line;
  if (time - (store.get(second)?.points.at(-1).time ?? -Infinity) < silence) return second;
  const first = store.get(id), last = first?.points.at(-1);
  if (!last || first.mode !== mode || last.line === line || time <= last.time) return id;
  return Math.hypot(x - last.x, z - last.z) > quickest * (time - last.time) + slack ? second : id;
}

function append(live, store,
  time, mode, id, line, to, lat, lon, angle, speed, delay, nextStop, doors, acceleration, routeId, ais,
) {
  if (!Number.isFinite(time) || !Number.isFinite(lat) || !Number.isFinite(lon) || !id ||
      !modes.includes(mode) || !line || line === "000" || !lat || !lon) return;
  const [x, z] = project(lat, lon);
  if (x < limits[0] || x > limits[1] || z < limits[2] || z > limits[3]) return;
  if (!ais && mode !== "ferry") id = ownerOf(store, id, mode, line, time, x, z);
  let v = store.get(id);
  // Supplemental positions cannot establish or reassign a service.
  if (ais && (!live || mode !== "ferry" || !v?.hfp || v.hfp.line !== line)) return;
  const latest = v?.points.at(-1);
  if (latest?.time >= time) {
    // HSL can resume just after the same sample arrived through AIS.
    // Replace the supplemental point so the new trip owns this timestamp.
    if (ais || !latest.ais || latest.time !== time || mode !== "ferry") return;
    v.points.pop();
  }

  // A unit that lost its connection repeats itself: the same speed to the digit
  // and the same heading, but hardly any way. The metro does so by design.
  if (v?.mode === mode && mode !== "metro" && mode !== "ferry" && speed > 3 && speed === latest.speed && angle === latest.angle &&
      Math.hypot(x - latest.x, z - latest.z) < 0.3 * speed * (time - latest.time)) return;
  // A fix that says neither where the vehicle heads nor how fast, and is out of
  // its reach, is an error of the receiver.
  if (v?.mode === mode && mode !== "ferry" && !Number.isFinite(angle) && !Number.isFinite(speed) && Number.isFinite(latest.speed) &&
      Math.hypot(x - latest.x, z - latest.z) > 1.5 * latest.speed * (time - latest.time) + 80) return;
  if (v && v.mode !== mode) {
    // A replay cursor must remain seekable in both directions. Its mode
    // is fixed by the recording. A new live assignment gets a fresh pose.
    if (!live) return;
    v = undefined;
  }
  if (!v) {
    // Reserve the fields written by the timeline, telemetry and rail alignment.
    // Streams seen in different orders (near, far or pinned) then keep the
    // same layout while the camera moves through the fleet.
    const pose = { id, mode, line, to, x, z, time, angle: -0, speed, delay,
      bend: -0, hinges: undefined, railOffsets: undefined,
      clock: undefined, pace: undefined, stood: undefined, goes: undefined,
      brakes: undefined, aside: undefined, signal: undefined,
      routeId: undefined, doors: undefined, acceleration: undefined };
    v = { mode, id, source: live ? "live" : "recorded", points: [], pose,
      cursor: undefined, shown: undefined, way: undefined, sixth: undefined,
      placed: undefined, drawn: undefined, drift: undefined,
      ride: undefined, lastTime: undefined, track: undefined, rail: undefined };
    store.set(id, v);
  }
  const point = {
    // Keep an orientation for interpolation without treating a missing
    // measurement as evidence of a stable north-facing doorway.
    line, to, x, z, time, angle: Number.isFinite(angle) ? angle : 0,
    headingKnown: Number.isFinite(angle), speed, delay,
    nextStop: nextStop ?? null, routeId: routeId ?? null,
    doors: doors === 0 || doors === 1 ? doors : null,
    acceleration: Number.isFinite(acceleration) ? acceleration : null,
  };
  if (live && mode === "ferry") {
    if (ais) point.ais = true;
    else v.hfp = point;
    if (Number.isFinite(angle)) deckHeading(point, v.points.at(-1));
  }
  v.points.push(point);
  if (live && v.points.length > 45) v.points.shift();
  return v;
}
