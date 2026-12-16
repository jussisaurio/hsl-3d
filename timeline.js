// Streams are strictly ordered. Usually the last bracket still contains time.
// Recheck in both directions for live buffer eviction, clock jumps and loops.
export function sample(v, time, online, out = {}) {
  const p = v.points;
  let i = Math.min(v.cursor ?? 0, p.length - 1);
  while (i > 0 && p[i].time > time) i--;
  while (i + 1 < p.length && p[i + 1].time <= time) i++;
  v.cursor = i;
  const a = p[i],
    b = p[i + 1] || a;
  if (time - a.time > 35 || a.time - time > 4) return null;
  const f = Math.max(0, Math.min(1, (time - a.time) / (b.time - a.time || 1)));
  // Alignment changes the returned pose. Never mutate a recorded point.
  out.id = v.id;
  out.mode = v.mode;
  out.line = a.line;
  out.to = a.to;
  out.x = a.x + (b.x - a.x) * f;
  out.z = a.z + (b.z - a.z) * f;
  out.time = a.time;
  out.angle = a.angle + (((b.angle - a.angle + 540) % 360) - 180) * f;
  out.speed = v.mode === "ferry" && !online
    ? (a.speed ?? 0) * (1 - f) + (b.speed ?? 0) * f
    : a.speed;
  out.delay = a.delay;
  out.nextStop = a.nextStop;
  return out;
}
