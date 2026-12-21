import { centralRideRadius } from "./street.js";
import { supportsRide } from "./fleet-assets.js";
import { sameService } from "./service.js";

// A suggestion can stay visible at a red light. Only moving reports can
// introduce a new service. Walk has separate stationary boarding rules.
export function recentRide(v, second) {
  return supportsRide(v.mode) && second >= v.time && second - v.time <= 9;
}

function moving(v, second, retained = false) {
  return (retained || v.speed > 1.5) && recentRide(v, second);
}

// Prefer surveyed central streets within each mode, then sample modes
// uniformly so that buses do not crowd out less frequent services.
export function pickRide(vehicles, time, current, random = Math.random) {
  const groups = new Map();
  for (const v of vehicles) {
    if (v.id === current?.id || !moving(v, time)) continue;
    const d = Math.hypot(v.x, v.z);
    if (d > 5500) continue;
    const central = d < centralRideRadius;
    let group = groups.get(v.mode);
    if (!group || (central && !group.central)) {
      group = { central, vehicles: [] };
      groups.set(v.mode, group);
    }
    if (central === group.central) group.vehicles.push(v);
  }
  if (groups.size > 1) groups.delete(current?.mode);
  if (!groups.size) return;
  const choose = (list) => list[Math.floor(random() * list.length)];
  return choose(choose([...groups.values()]).vehicles);
}

export function lineKey(v) {
  return v.mode + "/" + v.line;
}

// The idle sampler must cover an already offered service even when
// the camera faces away from it.
export const hopRange = {
  first: { acquire: 1250, retain: 1800 },
  aboard: { acquire: 110, retain: 165 },
};

// A jump is a camera cut. Distance is measured from the current vehicle
// after boarding, or from the centre of the map before the first ride.
export function hopCandidate(fleet, time, x, z, filter, lines, previous) {
  const aboard = lines.size > 0;
  const range = aboard ? hopRange.aboard : hopRange.first;
  let best,
    score = Infinity;
  for (const v of fleet) {
    if (!v.line || (filter && v.mode !== filter)) continue;
    const keep = previous && sameService(v, previous);
    if (!moving(v, time, keep)) continue;
    const d = Math.hypot(v.x - x, v.z - z);
    if (!(d <= (keep ? range.retain : range.acquire))) continue;
    if (aboard && lines.has(lineKey(v))) continue;
    if (keep) return v;
    // Prefer a tram for the introduction in the city centre.
    const rank = d - (!aboard && v.mode === "tram" ? 260 : 0);
    if (rank < score) {
      best = v;
      score = rank;
    }
  }
  return best;
}
