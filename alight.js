import { shelterLayout } from "./domain/shelter.js";
import { hasBody } from "./domain/fleet-assets.js";
import { streetBlocked } from "./walk-clearance.js";
import { footprintBlocked } from "./domain/footprints.js";
import { vehicleClearance, nearBody } from "./domain/vehicle-footprint.js";
import { insideShelter } from "./domain/street-stop.js";
import { ferryAccess, resolveConnection } from "./domain/landings.js";
import { servedStop, stationary } from "./domain/boarding.js";
import { platformOf } from "./domain/platforms.js";
import { metro } from "./domain/metro.js";
import outlines from "./central-platforms.json" with { type: "json" };
import { section } from "./platform-profile.js";

// Bench and pole coordinates come from the same register as stops.js.
function furniture(x, z, rows) {
  for (const row of rows) {
    const { x: a, z: b } = row;
    if ((a - x) ** 2 + (b - z) ** 2 < 1.45 ** 2) return true;
    if (insideShelter(row, x, z, shelterLayout.landing)) return true;
  }
  return false;
}
// Beside a door of a metro, on whichever side the platform lies. The doors in the
// middle of the train come first.
const metroDoors = metro.cars.flatMap(({ doors }) => doors.map(({ z }) => z)).sort((a, b) => Math.abs(a) - Math.abs(b));
function besideDoor(v, platform) {
  const a = (v.angle * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  for (const along of metroDoors) for (const side of [1, -1]) {
    const out = side * 3.2, x = v.x - s * along + c * out, z = v.z + c * along + s * out;
    if (platform.floor(x, z) > -Infinity) return { x, z, yaw: Math.atan2(c * side, s * side) };
  }
}
// Only offer a landing on known geometry. The GTFS point alone can be in
// the middle of a road, in the sea, or between two railway tracks.
export function landing(
  { v, time, vehicles, rows, cars },
  { route, clear, island, access = ferryAccess },
) {
  if (!stationary(v, time)) return;
  const stop = servedStop(v, rows, route);
  if (!stop) return;
  const { station } = stop, platform = v.mode === "metro" && platformOf(stop.label);
  if (platform) {
    const spot = besideDoor(v, platform);
    return spot && { ...spot, stop: stop.label, station };
  }
  let best,
    score = Infinity;
  function tryPoint(x, z, maxDistance) {
    const d = vehicleClearance(v, x, z);
    if (
      !(d >= 1.15 && d <= maxDistance) ||
      d >= score ||
      furniture(x, z, rows) ||
      streetBlocked(x, z, cars) ||
      footprintBlocked(x, z) ||
      !clear(x, z)
    )
      return;
    for (const other of vehicles) {
      if (
        other === v ||
        !hasBody(other.mode) ||
        !nearBody(other, x, z, 1)
      )
        continue;
      if (!(vehicleClearance(other, x, z) >= 1)) return;
    }
    score = d;
    best = { x, z, yaw: Math.atan2(x - v.x, z - v.z), stop: stop.label, station };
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
    const { x, z, angle: a } = stop.row;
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
    for (const { x, z, connection } of access.gates) {
      if (Math.hypot(x - stop.point[0], z - stop.point[1]) >= 40 ||
          Math.hypot(v.x - x, v.z - z) >= 30) continue;
      tryPoint(x, z, 25);
      if (best) {
        best.onward = resolveConnection(connection, rows);
        return best;
      }
    }
    for (const deck of access.decks) {
      for (const [x, z] of deck.points) {
        if (Math.hypot(x - stop.point[0], z - stop.point[1]) < 75)
          tryPoint(x, z, 32);
      }
    }
  }
  return best;
}
