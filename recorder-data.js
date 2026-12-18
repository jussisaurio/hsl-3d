// Take a snapshot before the live queue evicts its oldest samples. Positions
// are the measured fixes, never the interpolated or rail-snapped model pose.
export function reports({ points, cursor }, now) {
  const end = points[cursor],
    rows = [];
  for (let i = cursor; i >= 0; i--) {
    const p = points[i];
    if (p.time < now - 40 || p.line !== end.line || p.to !== end.to) break;
    if (p.time <= now && Number.isFinite(p.x) && Number.isFinite(p.z))
      rows.push(p);
  }
  return rows.reverse();
}
export function linked(a, b) {
  if (!a || !b) return false;
  const dt = b.time - a.time;
  return dt > 0 && dt <= 5 && Math.hypot(a.x - b.x, a.z - b.z) <= 25 + dt * 65;
}
export function plot(rows) {
  const xs = rows.map((p) => p.x),
    zs = rows.map((p) => p.z);
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    z0 = Math.min(...zs),
    z1 = Math.max(...zs);
  const scale = Math.min(
    300 / Math.max(100, x1 - x0),
    150 / Math.max(60, z1 - z0),
  );
  const map = (x, z) => [
    170 + (x - (x0 + x1) / 2) * scale,
    103 + (z - (z0 + z1) / 2) * scale,
  ];
  const step =
    [5, 10, 20, 50, 100, 200, 500, 1000, 2000].find((n) => n * scale >= 24) ||
    5000;
  return { map, step, spacing: step * scale };
}

// Limit the chart scale without altering the readings in the scrubber.
export function instrumentTrace(rows) {
  const x = (t) =>
    10 +
    (320 * (t - rows[0].time)) / Math.max(1, rows.at(-1).time - rows[0].time);
  const y = (a) => 24 - Math.max(-3, Math.min(3, a)) * 6;
  let acceleration = "",
    doors = "";
  for (let i = 0; i < rows.length; i++) {
    const p = rows[i],
      prev = rows[i - 1];
    if (Number.isFinite(p.acceleration)) {
      const join = linked(prev, p) && Number.isFinite(prev.acceleration);
      acceleration += (join ? "L" : "M") + x(p.time) + " " + y(p.acceleration);
      if (!join) acceleration += "h0.01";
    }
    if (p.doors === 1) {
      doors += "M" + x(p.time) + " 51";
      doors +=
        prev?.doors === 1 && linked(prev, p) ? "H" + x(prev.time) : "h0.01";
    }
  }
  return { x, y, acceleration, doors };
}
