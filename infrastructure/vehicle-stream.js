import { project, limits } from "../domain/grid.js";
import { modes } from "../domain/transit-modes.js";
import { deckHeading } from "../simulation/ferry-motion.js";

// The packed reader calls these directly without allocating a row per fix.
// Live history rolls forward. Recorded history must remain seekable.
export const appendLive = append.bind(null, true);
export const appendRecorded = append.bind(null, false);

function append(live, store,
  time, mode, id, line, to, lat, lon, angle, speed, delay, nextStop, doors, acceleration, routeId, ais,
) {
  if (!Number.isFinite(time) || !Number.isFinite(lat) || !Number.isFinite(lon) || !id ||
      !modes.includes(mode) || !line || line === "000" || !lat || !lon) return;
  const [x, z] = project(lat, lon);
  if (x < limits[0] || x > limits[1] || z < limits[2] || z > limits[3]) return;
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

  if (v && v.mode !== mode) {
    // A replay cursor must remain seekable in both directions. Its mode
    // is fixed by the recording. A new live assignment gets a fresh pose.
    if (!live) return;
    v = undefined;
  }
  if (!v) {
    // Keep a common pose layout for all five modes. Track alignment and
    // ferry motion can fill their optional channels without changing the
    // object shape used by sampling, projection and label placement.
    const pose = { id, mode, line, to, x, z, time, angle: -0, speed, delay,
      bend: -0, hinges: undefined, railOffsets: undefined };
    v = { mode, id, source: live ? "live" : "recorded", points: [], pose,
      from: null, until: null, dx: -0, dz: -0, turn: -0, duration: -0 };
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
  return true;
}
