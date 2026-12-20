// Docked AIS reports can be 12 seconds apart. A second low-speed report
// at the same berth confirms the interval. Never extend a lone fix or use
// the predicted speed, which decays to zero even during a radio outage.
export function mooredUntil(previous, current, next) {
  if (!(current.speed != null && current.speed >= 0 && current.speed <= 0.35))
    return;
  if (sameBerth(current, next)) return next.time;
  if (!next && current.ais && sameBerth(previous, current))
    return current.time + 12;
}
function sameBerth(a, b) {
  return (
    a &&
    b &&
    a.speed != null &&
    a.speed >= 0 &&
    a.speed <= 0.35 &&
    b.speed != null &&
    b.speed >= 0 &&
    b.speed <= 0.35 &&
    b.time - a.time <= 15 &&
    Math.hypot(b.x - a.x, b.z - a.z) < 4
  );
}

// A double-ended ferry changes its operating end at the berth. Preserve
// the physical axis for both the hull and the rider's camera.
export function deckHeading(point, previous) {
  if (!previous || point.line !== "19" || previous.line !== "19") return;
  const heading = (point.angle + (previous.reverse ? 180 : 0)) % 360;
  const flip =
    point.time - previous.time < 240 &&
    point.speed <= 0.5 &&
    previous.speed <= 0.5 &&
    Math.hypot(point.x - previous.x, point.z - previous.z) < 10 &&
    Math.cos(((heading - previous.angle) * Math.PI) / 180) < -0.94;
  point.reverse = flip ? !previous.reverse : !!previous.reverse;
  if (point.reverse) point.angle = (point.angle + 180) % 360;
}

// Sparse HFP samples can be 9–11 seconds apart. Preserve fixes and bridge
// late updates with bounded dead reckoning while waiting for the next GPS fix.
export function sailing(v, last, fix, time, latest) {
  const age = time - fix.time;
  if (fix === latest && age > 0 && Number.isFinite(fix.angle)) {
    const course = ((fix.angle + (fix.reverse ? 180 : 0)) * Math.PI) / 180;
    const ahead = Math.min(9, age) * Math.max(0, fix.speed ?? 0);
    v.x += Math.sin(course) * ahead;
    v.z -= Math.cos(course) * ahead;
    if (age > 9) v.speed = (fix.speed ?? 0) * Math.max(0, 10 - age);
  }
  // Release small corrections over 1.5 s starting when a new message
  // actually arrives. A large discontinuity should snap to the new fix.
  const state = { latest, time, dx: 0, dz: 0, turn: 0, start: time };
  if (last && time >= last.time && time - last.time < 0.5) {
    if (last.latest !== latest) {
      const dx = last.x - v.x,
        dz = last.z - v.z;
      if (dx * dx + dz * dz < 225) {
        state.dx = dx;
        state.dz = dz;
        state.turn = ((last.angle - v.angle + 540) % 360) - 180;
      }
    } else {
      state.dx = last.dx;
      state.dz = last.dz;
      state.turn = last.turn;
      state.start = last.start;
    }
    const f = Math.min(1, (time - state.start) / 1.5);
    const w = 1 - f * f * (3 - 2 * f);
    v.x += state.dx * w;
    v.z += state.dz * w;
    v.angle += state.turn * w;
  }
  state.x = v.x;
  state.z = v.z;
  state.angle = v.angle;
  return state;
}

// Curvature from the recent track. Fit lateral displacement in the current
// vessel frame, rejecting reversals and fixes behind a sharp turn.
export function wakeBend(v, points, index) {
  const bearing = ((v.angle + (v.reverse ? 180 : 0)) * Math.PI) / 180,
    s = Math.sin(bearing),
    c = Math.cos(bearing);
  for (let i = index; i >= 0; i--) {
    const dx = points[i].x - v.x,
      dz = points[i].z - v.z;
    const run = dz * c - dx * s;
    if (run < 35) continue;
    return Math.max(-0.003, Math.min(0.003, (dx * c + dz * s) / (run * run)));
  }
  return 0;
}

// A common waterline and local rotation for the model and deck camera.
export function ferryPose(v, time) {
  const phase = time * 1.41 + 0.012 * v.x + 0.016 * v.z;
  return {
    level: 0.065 * Math.sin(phase),
    slope: 0.004 * Math.cos(phase),
    bank: 0.011 * Math.sin(phase * 0.73),
  };
}
