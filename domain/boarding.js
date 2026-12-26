import { speedOf, stoppedSpeed } from "./vehicle-instruments.js";
import { vehicleClearance, nearBody } from "./vehicle-footprint.js";
import { central, atCentralPlatform } from "./rail-network.js";
import { deepFloor } from "./indoors.js";
import { isOn, platformOf } from "./platforms.js";
import { locate, trackPoint } from "./metro-line.js";

// Distances in metres from the body, platform pole and route stop respectively.
const access = {
  bus: { reach: 6, poleRadius: 27, routeRadius: 18 },
  tram: { reach: 6, poleRadius: 32, routeRadius: 18 },
  train: { reach: 6, routeRadius: 90 },
  ferry: { reach: 15, routeRadius: 50 },
  metro: { reach: 12, routeRadius: 45 },
};

// HFP replay has speed and position, not door state. Require both a
// stationary report and a stop served by the vehicle's line.
// Boarding and alighting share an identity independent of translated names
// and of the safe foot position. Route-only stops have no pole code.
export function servedStop(v, stops, route) {
  const { mode, x, z } = v;
  const { poleRadius, routeRadius } = access[mode];
  if (poleRadius) {
    let name,
      best = poleRadius;
    for (const row of stops) {
      const { x: u, z: w, name: label, services } = row;
      if (row.mode !== mode) continue;
      const d = Math.hypot(u - x, w - z);
      if (d < best && services.includes(v.line)) {
        best = d;
        name = { label, row, station: "pole:" + row.code };
      }
    }
    if (name) return name;
  }
  // The GTFS point for Helsinki Central can be over a train length
  // from the actual buffers. Use the same platform limits as alignTrain.
  if (atCentralPlatform(v))
    return {
      label: central.label,
      central: true,
      station: "rail:" + central.code,
    };
  // The poles of the metro lie up to 157 m from where its trains stop, so the stations on
  // our rails answer. Without the rails, or off them, the route does.
  if (mode === "metro") {
    const { track, s } = locate(v) ?? {}, stop = track?.stations.find((one) => Math.abs(one.s - s) < routeRadius);
    if (stop) return { label: stop.name, station: "metro:" + stop.name };
    if (track) return;
  }
  let best = routeRadius;
  let name;
  for (const [u, w, label] of route(v)?.stops ?? []) {
    const d = Math.hypot(u - x, w - z);
    if (d < best) {
      best = d;
      name = { label, point: [u, w], station: "route:" + u + "," + w };
    }
  }
  return name;
}

export function stationary(v, time) {
  return (
    stoppedSpeed(speedOf(v)) &&
    (v.reportedSpeed === undefined || stoppedSpeed(v.reportedSpeed)) &&
    time >= v.time &&
    (time - v.time <= 10 || (v.mode === "ferry" && time < v.mooredUntil))
  );
}

// Nobody boards through the ground: under the street only from the platform that the
// train stands at. `eye` is the height of a walker's eyes, `below` is set by metro.js.
// Until that is here nobody knows that a train runs in the open.
// Of two platforms with the rails between them only the one beside the train counts. In
// the rock a report lies metres off its track, so our rails say where the train is.
function beside(v, platform, u, w) {
  const spot = locate(v), [x, z] = spot ? trackPoint(spot.track, spot.s, [0, 0]) : [v.x, v.z], a = v.angle * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), out = 3.2 * Math.sign((u - x) * c + (w - z) * s);
  const along = Math.max(-36, Math.min(36, (w - z) * c - (u - x) * s));
  return platform.floor(x - s * along + c * out, z + c * along + s * out) > -Infinity;
}
function onLevel(v, stop, x, z, eye) {
  const { mode, below } = v;
  const deep = deepFloor(x, z, eye) > -Infinity, platform = mode === "metro" ? platformOf(stop.label) : undefined;
  return platform ? isOn(platform, x, z, eye) && deep === !!platform.deep && beside(v, platform, x, z) : !deep && (mode !== "metro" || below === false);
}

export function boardingOption(v, time, x, z, stops, route, eye = Infinity) {
  if (!stationary(v, time)) return;
  const { reach } = access[v.mode];
  if (!nearBody(v, x, z, reach)) return;
  const distance = vehicleClearance(v, x, z);
  if (!(distance <= reach)) return;
  const stop = servedStop(v, stops, route);
  if (!stop || eye < Infinity && !onLevel(v, stop, x, z, eye)) return;
  return {
    v,
    stop: stop.label,
    pole: stop.row,
    station: stop.station,
    distance,
  };
}

export function boardingOptions(vehicles, time, x, z, stops, route, filter, eye) {
  const options = [];
  for (const v of vehicles) {
    // The second half of a metro is no train of its own, see metro-pairs.js.
    if (filter && v.mode !== filter || v.trails) continue;
    const option = boardingOption(v, time, x, z, stops, route, eye);
    if (option) options.push(option);
  }
  return options.sort(
    (a, b) => a.distance - b.distance || a.v.id.localeCompare(b.v.id),
  );
}
