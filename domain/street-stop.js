import { streetMode } from "./transit-modes.js";
// One physical pole. The timetable may give other poles the same name.
// Local coordinates are metres. Angle is the pavement heading in radians.
export function streetStop({
  x,
  z,
  angle,
  mode,
  code,
  name,
  lines,
  shelter = null,
  bin = false,
  poleId,
  rank = 0,
}) {
  if (
    ![x, z, angle].every(Number.isFinite) ||
    typeof code !== "string" ||
    !code ||
    code.includes(" ") ||
    typeof name !== "string" ||
    !name ||
    !Number.isSafeInteger(rank) ||
    rank < 0 ||
    (poleId !== undefined && (!Number.isSafeInteger(poleId) || poleId <= 0)) ||
    !streetMode(mode) ||
    typeof lines !== "string" ||
    (shelter && ![shelter.x, shelter.z].every(Number.isFinite))
  )
    throw Error("Invalid street stop " + code);
  return {
    x,
    z,
    angle,
    mode,
    code,
    name,
    lines,
    services: lines.split(" ").filter(Boolean),
    shelter,
    bin,
    poleId,
    rank,
  };
}

export function insideShelter(stop, x, z, { halfLength, halfDepth }) {
  if (!stop.shelter) return false;
  const dx = x - stop.shelter.x,
    dz = z - stop.shelter.z;
  if (
    Math.abs(dx) > halfLength + halfDepth ||
    Math.abs(dz) > halfLength + halfDepth
  )
    return false;
  const c = Math.cos(stop.angle),
    s = Math.sin(stop.angle);
  return (
    Math.abs(dx * c + dz * s) < halfLength &&
    Math.abs(dz * c - dx * s) < halfDepth
  );
}

export function nearestStops(stops, x, z, radius) {
  const d = (p) => (p.x - x) ** 2 + (p.z - z) ** 2;
  return stops
    .filter((p) => d(p) < radius ** 2)
    .sort((a, b) => d(a) - d(b) || a.rank - b.rank);
}
