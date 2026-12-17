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
