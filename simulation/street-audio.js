import { hasBody, vehicleProfiles } from "../domain/fleet-assets.js";
import { fleetBodies } from "../domain/fleet.js";
import {
  continuousReport,
  doorChange,
  instrumentSample,
} from "../domain/vehicle-instruments.js";

// Listen to the simulation before selecting engine voices. The history is
// independent of channel count, render mesh allocation and viewing direction.
// Car instances are stable objects. Transit poses are reused across services.
const ranges = {
  road: 60,
  rail: 190,
  water: 340,
  door: 25,
  brake: 30,
  bell: Math.sqrt(1200),
  horn: 35,
};
// A horn or a gong is an event. Heard twice a minute it would be a nuisance.
const cooldown = { door: 0.45, brake: 3, bell: 26, horn: 75 };
const carHalf = 2.1;

// From the listener to the closest point of the bodywork. A train that
// stretches along the whole platform is beside you, not at its middle.
function nearest(v, x, z, out) {
  const half = v.mode ? fleetBodies[v.mode].length / 2 : carHalf;
  let ax = v.dx, az = v.dz;
  if (v.mode) {
    const a = ((v.angle || 0) * Math.PI) / 180;
    ax = Math.sin(a);
    az = -Math.cos(a);
  }
  const dx = v.x - x, dz = v.z - z;
  const along = Math.max(-half, Math.min(half, -(dx * ax + dz * az))) || 0;
  out.dx = dx + along * (ax || 0);
  out.dz = dz + along * (az || 0);
  return out;
}
const scratch = { dx: 0, dz: 0 };

const closest = (a, b) => a.d2 - b.d2;

// Metres per second towards the listener, bend in radians per metre and
// acceleration, all measured between two samples and lightly smoothed. The
// closing speed includes the listener's own movement. A jump gives rest.
function motion(prior, v, speed, range, time) {
  const last = prior?.sound, dt = last && time - last.time;
  if (!(dt > 0.02 && dt < 0.6)) return { closing: last?.closing ?? 0, turn: last?.turn ?? 0, effort: last?.effort ?? 0 };
  const closing = (last.range - range) / dt;
  const swing = v.mode ? ((((v.angle || 0) - (last.angle || 0) + 540) % 360) - 180) * (Math.PI / 180) : 0;
  const rate = Math.abs(swing) / dt, k = 1 - Math.exp(-dt * 4);
  const bend = speed > 0.8 && rate < 1.2 ? rate / speed : 0;
  const force = v.acceleration ?? (speed - last.speed) / dt;
  return {
    closing: Math.abs(closing) < 40 ? closing : 0,
    turn: last.turn + k * (bend - last.turn),
    effort: last.effort + k * (Math.max(-2, Math.min(2, force || 0)) - last.effort),
  };
}

export function streetAudio(random = Math.random) {
  let previous = new Map();
  const next = new Map();

  function sample(time, listener, vehicles, cars) {
    const { x, z, height } = listener;
    const history = new Map(),
      engines = [],
      rails = [],
      boats = [],
      candidates = new Map();

    function offer(kind, source, change) {
      if (time < next.get(kind) || source.d2 >= ranges[kind] ** 2) return;
      const best = candidates.get(kind);
      if (
        !best ||
        source.d2 < best.d2 ||
        (source.d2 === best.d2 && source.id < best.id)
      )
        candidates.set(kind, { ...source, kind, change });
    }

    function visit(v) {
      if (v.mode && !hasBody(v.mode)) return;
      const surface = v.mode ? vehicleProfiles[v.mode].surface : "road";
      const reach = ranges[surface];
      if (Math.abs(v.x - x) > reach + 50 || Math.abs(v.z - z) > reach + 50) return;
      const { dx, dz } = nearest(v, x, z, scratch);
      const d2 = dx * dx + dz * dz + height * height;
      if (!(d2 < reach ** 2)) return;
      const id = v.mode ? (v.id ?? v) : v;
      const speed = v.speed || 0;
      const level = (v.alpha ?? 1) / (1 + d2 / 270);
      const road = surface === "road";
      const prior = previous.get(id);
      const range = Math.sqrt(d2);
      const source = { id, v, speed, dx, dz, d2, level, range, reach, ...motion(prior, v, speed, range, time) };
      (road ? engines : surface === "rail" ? rails : boats).push(source);
      const connected = prior && (!v.mode || continuousReport(prior, v));
      const moving = connected ? prior.moving : undefined;
      const state = v.mode ? instrumentSample(v) : {};
      state.moving = speed > 2 || (!!moving && speed > 0.5);
      state.sound = { time, range, speed, angle: v.angle, turn: source.turn, effort: source.effort, closing: source.closing };
      history.set(id, state);
      if (surface === "water") return;

      if (v.mode && d2 < ranges.door ** 2 && v.doors != null) {
        state.doors = v.doors;
        const change = doorChange(prior, v);
        if (change) offer("door", source, change);
      }
      if (moving && speed <= 0.5) {
        if (v.mode && road) offer("brake", source);
        else if (!v.mode && v.braking && level > 0.15) offer("horn", source);
      }
      if (!road && moving === false && speed > 2) offer("bell", source);
    }

    if (height < ranges.water) vehicles.forEach(visit);
    if (height < ranges.road) cars?.forEach(visit);
    previous = history;
    for (const kind of candidates.keys())
      next.set(
        kind,
        time + cooldown[kind] + (kind === "horn" ? random() * 28 : 0),
      );
    return {
      engines: engines.sort(closest),
      rails: rails.sort(closest),
      boats: boats.sort(closest),
      cues: candidates.values(),
    };
  }

  return {
    sample,
    reset() {
      previous.clear();
      next.clear();
    },
  };
}
