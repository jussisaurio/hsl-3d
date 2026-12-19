import { servedStop, stationary } from "./boarding.js";
import outlines from "./central-platforms.json" with { type: "json" };
import { section } from "./platform-profile.js";

// Bench and pole coordinates come from the same register as stops.js.
function furniture(x, z, rows) {
  for (const [a, b, angle, flags, , , , sx, sz] of rows) {
    if (Math.abs(x - a) > 9 || Math.abs(z - b) > 9) continue;
    if ((a - x) ** 2 + (b - z) ** 2 < 1.45 ** 2) return true;
    if (flags & 2) {
      const c = Math.cos(angle),
        s = Math.sin(angle);
      if (
        Math.abs((x - sx) * c + (z - sz) * s) < 2.7 &&
        Math.abs((z - sz) * c - (x - sx) * s) < 1.32
      )
        return true;
    }
  }
  return false;
}
function clearance(v, x, z, dimensions) {
  const [length, width] = dimensions(v.mode);
  const a = (v.angle * Math.PI) / 180,
    c = Math.cos(a),
    s = Math.sin(a);
  const u = x - v.x,
    w = z - v.z;
  return Math.hypot(
    Math.max(0, Math.abs(u * s - w * c) - length / 2),
    Math.max(0, Math.abs(u * c + w * s) - width / 2),
  );
}

// Only offer a landing on known geometry. The GTFS point alone can be in
// the middle of a road, in the sea, or between two railway tracks.
export function landing(
  v,
  time,
  vehicles,
  rows,
  route,
  dimensions,
  clear,
  island,
) {
  if (!stationary(v, time)) return;
  const stop = servedStop(v, rows, route);
  if (!stop) return;
  let best,
    score = Infinity;
  function tryPoint(x, z, maxDistance) {
    const d = clearance(v, x, z, dimensions);
    if (
      !(d >= 1.15 && d <= maxDistance) ||
      d >= score ||
      furniture(x, z, rows) ||
      !clear(x, z)
    )
      return;
    for (const other of vehicles) {
      if (
        other === v ||
        other.mode === "metro" ||
        Math.abs(other.x - x) > 43 ||
        Math.abs(other.z - z) > 43
      )
        continue;
      if (!(clearance(other, x, z, dimensions) >= 1)) return;
    }
    score = d;
    best = { x, z, yaw: Math.atan2(x - v.x, z - v.z), stop: stop.label };
  }
  if (stop.central) {
    for (const dz of [0, 7, -7, 16, -16, 26, -26]) {
      const z = v.z + dz;
      for (const polygon of Object.values(outlines)) {
        const span = section(polygon, z);
        if (!span || span[1] - span[0] < 1.4) continue;
        const x = (span[0] + span[1]) / 2;
        if (Math.abs(v.x - x) < 7) tryPoint(x, z, 5);
      }
      if (best) break;
    }
  } else if (stop.row) {
    const [x, z, a] = stop.row;
    const c = Math.cos(a),
      s = Math.sin(a);
    const raised = island(x, z);
    for (const shift of [1.65, -1.65, 3, -3, 4.5, -4.5, 6, -6]) {
      for (const inset of [0, 0.65, -0.65]) {
        const u = x + c * shift - s * inset,
          w = z + s * shift + c * inset;
        if (raised && !island(u, w)) continue;
        tryPoint(u, w, v.mode === "tram" ? 17 : 22);
      }
    }
  } else if (v.mode === "ferry") {
    // Market Square ferry terminal 563881952. Place the passenger on
    // the public side of the fence, facing the vessel beyond the gate.
    if (
      Math.hypot(923.7 - stop.point[0], 777.1 - stop.point[1]) < 40 &&
      Math.hypot(v.x - 923.7, v.z - 777.1) < 30
    ) {
      tryPoint(923.7, 777.1, 25);
      if (best) {
        best.onward = rows.find(
          (row) =>
            row[4] === "H0431" && row[3] & 1 && row[6].split(" ").includes("2"),
        );
        return best;
      }
    }
    // Surveyed landing decks 443717286, 443717287 and 117426287.
    for (const [x, z] of [
      [914, 820],
      [915, 834],
      [879, 820],
      [880, 834],
      [2492, 2787],
      [2494, 2786],
    ]) {
      if (Math.hypot(x - stop.point[0], z - stop.point[1]) < 75)
        tryPoint(x, z, 32);
    }
  }
  return best;
}
