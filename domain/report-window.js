// Take a snapshot before the live queue evicts its oldest samples. Positions
// are the measured fixes, never the interpolated or rail-snapped model pose.
export const reportSeconds = 40;
export function reports(stream, now) {
  if (!stream?.points?.[stream.cursor]) return [];
  const { points, cursor } = stream;
  const end = points[cursor],
    rows = [];
  for (let i = cursor; i >= 0; i--) {
    const p = points[i];
    if (p.time < now - reportSeconds || p.line !== end.line || p.to !== end.to)
      break;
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
