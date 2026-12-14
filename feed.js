import { assetFetch as fetch } from "./asset-url.js";
import { sample } from "./timeline.js";
import { sailing, wakeBend } from "./ferry-motion.js";
import { alignRailway, alignTram } from "./tram.js";
import mqtt from "mqtt";
import { alignTrain } from "./station.js";
import { project, platforms, limits } from "./world.js";
const live = new Map(),
  recorded = new Map();
let last = -Infinity,
  start,
  end,
  origin;
export const modes = ["bus", "tram", "train", "metro", "ferry"];
function append(
  store,
  [time, mode, id, line, to, lat, lon, angle, speed, delay],
) {
  if (!modes.includes(mode) || !line || line === "000" || !lat || !lon) return;
  const [x, z] = project(lat, lon);
  if (x < limits[0] || x > limits[1] || z < limits[2] || z > limits[3]) return;
  let v = store.get(id);
  if (!v) {
    v = { mode, id, points: [] };
    store.set(id, v);
  }
  if (v.points.at(-1)?.time >= time) return;

  v.points.push({ line, to, x, z, time, angle: angle || 0, speed, delay });
  if (store === live && v.points.length > 45) v.points.shift();
}
function subscribe() {
  const client = mqtt.connect("wss://mqtt.hsl.fi/", {
    reconnectPeriod: 10000,
    connectTimeout: 9000,
  });
  client.on("connect", () => client.subscribe("/hfp/v2/journey/ongoing/vp/#"));
  client.on("message", (topic, message) => {
    const v = JSON.parse(message.toString()).VP,
      t = topic.split("/");
    if (!v) return;
    append(live, [
      v.tsi,
      t[6],
      v.oper + "-" + v.veh,
      v.desi,
      t[11],
      v.lat,
      v.long,
      v.hdg,
      v.spd,
      v.dl,
    ]);
    if (Math.abs(Date.now() / 1000 - v.tsi) < 30) last = performance.now();
  });
}
export async function connect(crossing = false, rideId = null) {
  if (!crossing && !rideId) subscribe();
  const rows = await (
    await fetch(crossing ? "/crossing.json" : "/replay.json")
  ).json();
  rows.forEach((row) => append(recorded, row));
  start = rows[Math.floor(rows.length * 0.005)][0];
  end = rows.at(-1)[0];
  // Keep the surrounding fleet on the original timeline for side views.
  if (rideId) {
    const points = recorded.get(rideId).points;
    // Begin at the bus departure, skipping the initial terminal layover.
    const from =
      rideId === "90-1020"
        ? 1797190573
        : rideId === "6-1082"
          ? 1797190558
          : 1797190533;
    start = points.find((p) => p.time >= from).time;
    end = points.at(-1).time;
  }
  origin = performance.now();
}
// Render state belongs to each stream. Search handlers retain the vehicle
// identity, while the history and its recorded coordinates stay immutable.
const vehicles = [];
export function read(now) {
  const online = now - last < 12000 && live.size > 2;
  const time = online
    ? Date.now() / 1000 - 3
    : start + 4 + (((now - origin) / 1000) % (end - start - 5));
  vehicles.length = 0;
  for (let v of (online ? live : recorded).values()) {
    const vehicle = sample(v, time, online, (v.pose ??= {}));
    if (!vehicle) continue;
    if (v.mode === "ferry") {
      const p = v.points,
        i = v.cursor;
      if (online) v.sailing = sailing(vehicle, v.sailing, p[i], time, p.at(-1));
      vehicle.bend = wakeBend(vehicle, p, i);
    }
    if (v.mode === "tram") {
      vehicle.hinges = undefined;
      v.rail = alignTram(
        vehicle,
        time >= v.lastTime && time - v.lastTime < 4 ? v.rail : null,
      );
      v.lastTime = time;
    }
    if (v.mode === "train") {
      vehicle.railOffsets = undefined;
      const previous =
        time >= v.lastTime && time - v.lastTime < 5 ? v.track : undefined;
      v.track = alignTrain(vehicle, platforms, previous);
      v.rail = v.track
        ? { x: vehicle.x, z: vehicle.z }
        : alignRailway(
            vehicle,
            time >= v.lastTime && time - v.lastTime < 5 ? v.rail : null,
          );
      v.lastTime = time;
    }
    vehicles.push(vehicle);
  }
  return { online, time, vehicles };
}

// Requested once per feed second, only for the open vehicle card.
export function history(id, online) {
  return (online ? live : recorded).get(id);
}
