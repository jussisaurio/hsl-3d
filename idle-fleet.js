import { hopRange } from "./domain/ride-candidates.js";
import { fleetHorizon, vehicleProfiles } from "./domain/fleet-assets.js";
import { outsideView } from "./visibility.js";

const motionGuard = 300;
const interactionRange = Math.max(
  hopRange.first.retain,
  hopRange.aboard.retain,
);

// Only between full fleet samples, at a stationary aerial camera. Keep
// street traffic's entire interaction area, ferry wakes and a 300 m guard
// for moving vehicles, alignment corrections, model ends and shadows.
export function outsideIdleView(v, x, z, planes) {
  return (
    vehicleProfiles[v.mode]?.surface !== "water" &&
    (v.x - x) ** 2 + (v.z - z) ** 2 > (interactionRange + motionGuard) ** 2 &&
    outsideView(planes, v.x, v.z, 2, motionGuard)
  );
}

// The active map may see far beyond its target on a shallow pitch. Use
// the same 3D horizon as fleet(), plus one camera radius and 300 m guard.
// Ferries have their own distant horizon and always stay in the set.
const horizon = (d) => fleetHorizon(d) + d;

export function idleFleet() {
  const local = [];
  let previous,
    sampled = -Infinity,
    revision,
    size,
    radius,
    cx,
    cz,
    range;
  return {
    invalidate() {
      previous = undefined;
    },
    begin(streams, time, x, z, distance, moving = false, batch = 0, told = false) {
      // `told`: the caller looks itself after whoever has reported in a new batch.
      // Reuse a moving view only while its entire horizon remains inside
      // the original disk. Reserve 180 m for transit motion and alignment.
      const margin = radius - horizon(distance) - 180;
      if (
        distance &&
        streams === previous &&
        streams.size === size &&
        (told || batch === revision) &&
        time >= sampled &&
        time - sampled < (moving ? 0.2 : 0.5) &&
        (moving
          ? margin >= 0 && (x - cx) ** 2 + (z - cz) ** 2 <= margin ** 2
          : x === cx && z === cz && distance === range)
      ) {
        revision = batch;
        return local;
      }
      previous = distance ? streams : null;
      revision = batch;
      size = streams.size;
      radius = Math.max(horizon(distance), interactionRange) + motionGuard;
      cx = x;
      cz = z;
      range = distance;
      local.length = 0;
      sampled = time;
      return null;
    },
    add(stream, vehicle) {
      if (!range) return;
      if (
        vehicleProfiles[vehicle.mode]?.surface === "water" ||
        (vehicle.x - cx) ** 2 + (vehicle.z - cz) ** 2 <= radius * radius
      ) {
        local.push(stream);
        return true;
      }
      return false;
    },
  };
}
