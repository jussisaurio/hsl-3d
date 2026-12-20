import { serviceIdentity } from "./domain/service.js";
// North is negative Z. Take a snapshot of the displayed positions since
// the renderer reuses and updates its vehicle objects between scans.
export function direction({ dx, dz }) {
  if (Math.hypot(dx, dz) < 5) return "";
  return ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][
    (Math.round((Math.atan2(dx, -dz) * 4) / Math.PI) + 8) % 8
  ];
}
export function scan({ vehicles, time }, origin, radius, mode) {
  const dots = [];
  for (const v of vehicles) {
    if (mode && mode !== v.mode) continue;
    if (!(time >= v.time && time - v.time <= 10)) continue;
    const dx = v.x - origin.x,
      dz = v.z - origin.z;
    const distance = Math.hypot(dx, dz);
    if (!(distance <= radius)) continue;
    dots.push({
      ...serviceIdentity(v),
      speed: v.speed,
      dx,
      dz,
      distance,
    });
  }
  return dots.sort((a, b) => a.distance - b.distance);
}

// Avoid showing future replay samples or joining reports across jumps.
export function trail(stream, time, dot, origin) {
  const points = stream?.points,
    path = [];
  if (!points) return path;
  for (
    let i = Math.min(stream.cursor ?? points.length - 1, points.length - 1);
    i >= 0;
    i--
  ) {
    const p = points[i];
    if (p.time > time) continue;
    if (time - p.time > 20 || p.line !== dot.line || p.to !== dot.to) break;
    const dx = p.x - origin.x,
      dz = p.z - origin.z;
    const last = path.at(-1) || dot;
    const elapsed = (last.time ?? time) - p.time;
    if (!(
      elapsed >= 0 &&
      elapsed <= 10 &&
      Math.hypot(last.dx - dx, last.dz - dz) <= 45 + elapsed * 60
    ))
      break;
    path.push({ dx, dz, time: p.time });
  }
  return path;
}
