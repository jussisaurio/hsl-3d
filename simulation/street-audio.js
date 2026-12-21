import { isCoach, onLand, vehicleProfiles } from "../domain/fleet-assets.js";
import { serviceIdentity } from "../domain/service.js";
import { continuousReport, doorChange } from "../domain/vehicle-instruments.js";

// Listen to the simulation before selecting engine voices. The history is
// independent of channel count, render mesh allocation and viewing direction.
// Car instances are stable objects. Transit poses are reused across services.
const ranges = {
  engine: 50,
  door: 25,
  brake: 30,
  bell: Math.sqrt(1200),
  horn: 35,
};
const cooldown = { door: 0.45, brake: 3, bell: 16, horn: 22 };

export function streetAudio(random = Math.random) {
  let previous = new Map();
  const next = new Map();

  function sample(time, listener, vehicles, cars) {
    const { x, z, height } = listener;
    const history = new Map(),
      engines = [],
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
      const dx = v.x - x,
        dz = v.z - z;
      const d2 = dx * dx + dz * dz + height * height;
      if (
        !(d2 < ranges.engine ** 2) ||
        (v.mode && !onLand(v.mode))
      )
        return;
      const id = v.mode ? (v.id ?? v) : v;
      const speed = v.speed || 0;
      const level = (v.alpha ?? 1) / (1 + d2 / 270);
      const source = { id, v, speed, dx, dz, d2, level };
      const road = !v.mode || vehicleProfiles[v.mode].surface === "road";
      if (road) engines.push(source);
      if (v.mode && !isCoach(v.mode)) return;

      const prior = previous.get(id);
      const connected = prior && (!v.mode || continuousReport(prior, v));
      const moving = connected ? prior.moving : undefined;
      const state = v.mode ? serviceIdentity(v) : {};
      state.moving = speed > 2 || (!!moving && speed > 0.5);
      history.set(id, state);

      if (v.mode) {
        state.time = v.time;
        if (d2 < ranges.door ** 2 && v.doors != null) {
          state.doors = v.doors;
          const change = doorChange(prior, v);
          if (change) offer("door", source, change);
        }
      }
      if (moving && speed <= 0.5) {
        if (v.mode && road) offer("brake", source);
        else if (!v.mode && v.braking && level > 0.15) offer("horn", source);
      }
      if (!road && moving === false && speed > 2)
        offer("bell", source);
    }

    if (height < ranges.engine) {
      vehicles.forEach(visit);
      cars?.forEach(visit);
    }
    previous = history;
    for (const kind of candidates.keys())
      next.set(
        kind,
        time + cooldown[kind] + (kind === "horn" ? random() * 28 : 0),
      );
    return {
      engines: engines.sort((a, b) => a.d2 - b.d2),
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
