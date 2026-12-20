import {
  atCall,
  dwellRange,
  passedMargin,
  serviceLeg,
  measureRoute,
} from "../domain/route-stops.js";
// Project in local map metres. A repeated stretch can be kilometres apart
// along the service, so prefer continuity over a marginally closer rail.
function locate(shape, x, z, min, max, previous, heading) {
  const { line, metres } = shape;
  let score = Infinity,
    at,
    error;
  for (let i = 1; i < line.length; i++) {
    const start = metres[i - 1],
      end = metres[i];
    if (start > max) break;
    if (end < min || end === start) continue;
    const a = line[i - 1],
      b = line[i];
    const dx = b[0] - a[0],
      dz = b[1] - a[1],
      len = end - start;
    const along = Math.min(
      end,
      max,
      Math.max(start, min, start + ((x - a[0]) * dx + (z - a[1]) * dz) / len),
    );
    const t = (along - start) / len;
    const d = (x - a[0] - dx * t) ** 2 + (z - a[1] - dz * t) ** 2;
    if (d >= score) continue;
    let rank = d;
    if (previous !== undefined)
      rank += Math.min(900, ((along - previous) * 0.15) ** 2);
    if (heading && dx * heading.x + dz * heading.z < 0) rank += 196;
    if (rank < score) {
      score = rank;
      at = along;
      error = d;
    }
  }
  return { at, error };
}
export function progressTracker(loop) {
  let vehicle,
    mode,
    destination,
    serviceLine,
    line,
    stopsSource,
    leg,
    shape,
    last,
    previous,
    served = -1;
  return function progress(v, time, path, point, includeEnd = false) {
    if (
      !v ||
      !path ||
      path.id !== v.id ||
      !(time >= v.time && (time - v.time <= 10 || time < v.sampleUntil))
    ) {
      vehicle = undefined;
      return;
    }
    // Route wrappers can be re-created by unrelated lookups. Preserve
    // progress for the same ordered pattern, including a dwelling vehicle.
    const changed = line !== path.line || stopsSource !== path.stops;
    if (
      changed ||
      vehicle !== v.id ||
      mode !== v.mode ||
      serviceLine !== v.line ||
      destination !== v.to
    ) {
      vehicle = v.id;
      mode = v.mode;
      destination = v.to;
      serviceLine = v.line;
      if (changed) {
        line = path.line;
        stopsSource = path.stops;
        shape = measureRoute(path);
      }
      leg = serviceLeg(v, path.stops, loop);
      served = -1;
      previous = undefined;
    }
    if (!shape) return;
    const { stops, marks, total } = shape;
    const min = leg ? marks[leg.first] : 0;
    const max = leg ? marks[leg.last] : total;
    if (time < last || time - last > 12) {
      previous = undefined;
      served = -1;
    }
    last = time;
    const angle = (v.angle * Math.PI) / 180;
    const heading = v.speed > 1 && { x: Math.sin(angle), z: -Math.cos(angle) };
    const { at, error } = locate(shape, v.x, v.z, min, max, previous, heading);
    if (!(error < 100 ** 2)) {
      served = -1;
      previous = undefined;
      return;
    }
    const distance =
      previous !== undefined && previous > at && previous - at < 30
        ? previous
        : at;
    previous = distance;
    let next = 0;
    while (next < marks.length && marks[next] <= distance + passedMargin)
      next++;
    // A vehicle can dwell short of the GTFS point. Keep the just-served
    // stop behind us even after it starts rolling towards that marker.
    if (
      next < marks.length &&
      atCall(point, stops[next][2], marks[next] - distance)
    )
      served = next;
    if (next === served && marks[next] - distance < dwellRange) next++;
    if (!includeEnd && next === marks.length) return;
    return { next, distance, marks, stops };
  };
}
