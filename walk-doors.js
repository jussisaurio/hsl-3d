import { doorLabel } from "./domain/vehicle-instruments.js";

// Only use observations on the displayed side of the three-second buffer.
// HFP says at least one door was open, without identifying a particular leaf.
export function boardingDoors(v, stream, time) {
  const label = doorLabel(v.doors);
  if (!label || !stream) return label;
  const { points, cursor } = stream;
  let p = points[cursor];
  if (
    !p ||
    p.time !== v.time ||
    p.line !== v.line ||
    p.to !== v.to ||
    p.doors !== v.doors ||
    !(time >= p.time && time - p.time < 4)
  )
    return "";
  const latest = p.time;
  for (let i = cursor - 1; i >= 0; i--) {
    const prev = points[i];
    if (
      prev.line !== v.line ||
      prev.to !== v.to ||
      !(p.time > prev.time && p.time - prev.time <= 2) ||
      !Number.isFinite(prev.speed) ||
      prev.speed < 0 ||
      prev.speed > 0.35 ||
      Math.hypot(prev.x - v.x, prev.z - v.z) > 5
    )
      break;
    if (prev.doors !== v.doors) {
      if (v.doors === 0 && prev.doors === 1 && time - p.time < 3)
        return "Just closed";
      break;
    }
    p = prev;
  }
  const elapsed = Math.floor(latest - p.time);
  return v.doors === 1 && elapsed > 0 ? "Door open · " + elapsed + "s+" : label;
}
