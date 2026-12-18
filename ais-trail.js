// Projected centre of the 3 km discovery circle, rounded to one map unit.
export const east = 1164,
  south = 1592,
  span = 6480;

// No camera poses or interpolated positions. Allocate only on the second
// report. Each active vessel retains at most 64 earlier antenna fixes.
const capacity = 64,
  age = 600;
export function previousFix(t) {
  const ring = (t.trail ??= {
    values: new Float64Array(4 * capacity),
    next: 0,
    size: 0,
  });
  const i = ring.next * 4;
  // AIS timestamps are positive. Reserve the sign for a subsequent disconnect.
  ring.values[i] = t.interrupted ? -t.fix.time : t.fix.time;
  t.interrupted = false;
  ring.values[i + 1] = t.gpsX;
  ring.values[i + 2] = t.gpsZ;
  ring.values[i + 3] = t.fix.speed ?? NaN;
  ring.next = (ring.next + 1) % capacity;
  if (ring.size < capacity) ring.size++;
}

// Only expanded chart views unpack these reports.
export function reports(t, now) {
  const points = [],
    ring = t.trail;
  if (ring)
    for (let k = ring.size; k > 0; k--) {
      const i = ((ring.next - k + capacity) % capacity) * 4;
      const time = Math.abs(ring.values[i]);
      if (time >= now - age && time <= now)
        points.push({
          time,
          breakAfter: ring.values[i] < 0,
          x: ring.values[i + 1],
          z: ring.values[i + 2],
          speed: Number.isFinite(ring.values[i + 3])
            ? ring.values[i + 3]
            : null,
        });
    }
  points.push({ time: t.fix.time, x: t.gpsX, z: t.gpsZ, speed: t.fix.speed });
  return points;
}

export function link(a, b) {
  const dt = b.time - a.time;
  // Allow for antenna jitter, interrupted feeds and coarse snapshots.
  return (
    !a.breakAfter &&
    dt > 0 &&
    dt <= 75 &&
    Math.hypot(a.x - b.x, a.z - b.z) <=
      30 + dt * Math.min(26, 3 + Math.max(a.speed ?? 22, b.speed ?? 22))
  );
}

export function chartFrame(focus, zoom) {
  const width = span / zoom;
  const left = Math.max(
    east - span / 2,
    Math.min(east + span / 2 - width, (focus?.x ?? east) - width / 2),
  );
  const top = Math.max(
    south - span / 2,
    Math.min(south + span / 2 - width, (focus?.z ?? south) - width / 2),
  );
  return { left, top, width };
}
