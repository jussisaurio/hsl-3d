import { connectionRadius } from "./domain/street.js";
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
export function measureRoute({ line, stops }) {
  if (line.length < 2 || stops.length < 2) return;
  const metres = new Float64Array(line.length);
  for (let i = 1; i < line.length; i++)
    metres[i] =
      metres[i - 1] +
      Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
  const total = metres.at(-1),
    shape = { line, metres, total, stops };
  if (!total) return;
  const marks = new Float64Array(stops.length);

  // On a loop the closest segment for one stop can be on the way back.
  // Minimize total squared error across the ordered sequence. A later
  // candidate that costs more can never improve the remaining stops.
  let frontier = [{ at: -1, cost: 0 }];
  for (let j = 0; j < stops.length; j++) {
    const [x, z] = stops[j],
      next = [];
    let k = -1;
    for (let i = 1; i < line.length; i++) {
      const [a, b] = line[i - 1],
        [u, w] = line[i],
        len = metres[i] - metres[i - 1];
      if (
        !len ||
        x < Math.min(a, u) - 100 ||
        x > Math.max(a, u) + 100 ||
        z < Math.min(b, w) - 100 ||
        z > Math.max(b, w) + 100
      )
        continue;
      const t = Math.max(
        0,
        Math.min(1, ((x - a) * (u - a) + (z - b) * (w - b)) / (len * len)),
      );
      const at = metres[i - 1] + t * len;

      while (k + 1 < frontier.length && frontier[k + 1].at < at) k++;
      if (k < 0) continue;
      const error = (x - a - (u - a) * t) ** 2 + (z - b - (w - b) * t) ** 2;
      if (error > 100 ** 2) continue;
      const prev = frontier[k],
        cost = prev.cost + error;
      if (!next.length || next.at(-1).cost > cost)
        next.push({ at, cost, prev });
    }
    if (!next.length) return;
    frontier = next;
  }
  let best = frontier.at(-1);
  for (let j = stops.length - 1; j >= 0; j--) {
    marks[j] = best.at;
    best = best.prev;
  }
  shape.marks = marks;
  return shape;
}

export function progressTracker() {
  let current,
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
      current = undefined;
      return;
    }
    if (path !== current) {
      current = path;
      if (shape?.line !== path.line || shape.stops !== path.stops)
        shape = measureRoute(path);
      served = -1;
      previous = undefined;
    }
    if (!shape) return;
    const { stops, marks, total } = shape;
    let min = 0,
      max = total;
    if (v.mode === "train" && stops[0][2] === stops.at(-1)[2]) {
      const airport = stops.findIndex((s) => s[2] === "Lentoasema");
      if (airport > 0) {
        if (v.to === "Lentoasema") max = marks[airport];
        else if (v.to === stops.at(-1)[2]) min = marks[airport];
      }
    }
    if (time < last || time - last > 12) {
      previous = undefined;
      served = -1;
    }
    last = time;
    const angle = (v.angle * Math.PI) / 180;
    const heading = v.speed > 1 && { x: Math.sin(angle), z: -Math.cos(angle) };
    const { at, error } = locate(shape, v.x, v.z, min, max, previous, heading);
    if (!(error < 100 ** 2)) {
      previous = undefined;
      return;
    }
    const distance =
      previous !== undefined && previous > at && previous - at < 30
        ? previous
        : at;
    previous = distance;
    let next = 0;
    while (next < marks.length && marks[next] <= distance + 3) next++;
    // A vehicle can dwell short of the GTFS point. Keep the just-served
    // stop behind us even after it starts rolling towards that marker.
    if (
      point &&
      next < marks.length &&
      marks[next] - distance < 120 &&
      (point.stop === stops[next][2] ||
        (point.stop === "Helsinki Central" && stops[next][2] === "Helsinki"))
    )
      served = next;
    if (next === served && marks[next] - distance < 120) next++;
    if (!includeEnd && next === marks.length) return;
    return { next, distance, marks, stops };
  };
}

// Same-name stops on different sides of a street can have different services.
// The local register only covers road modes. Don't infer timetabled connections.
export function connectingPoles([x,z,name], rows) {
  return rows.filter(({ x: a, z: b, name: label })=>label === name && (a-x)**2 + (b-z)**2 <= connectionRadius**2);
}

export function connectingLines(stop, rows, v) {
  const bus = new Set(),
    tram = new Set();
  for (const { mode, services } of connectingPoles(stop,rows)) {
    for (const line of services)
      if (line && !(mode === v.mode && line === v.line))
        (mode === "bus" ? bus : tram).add(line);
  }
  const ordered = (lines) =>
    [...lines].sort(
      (a, b) =>
        (parseInt(a) || Infinity) - (parseInt(b) || Infinity) ||
        a.localeCompare(b),
    );
  return { bus: ordered(bus), tram: ordered(tram) };
}
