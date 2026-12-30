import { visibleVehicle } from "./domain/fleet-assets.js";

// One unsigned sort key per candidate, with input order in the low bits
// to preserve ties. Larger crowds and longer distances use the general sort.
const bits = 12, slots = 1 << bits, far = 2 ** (32 - bits);

// Each renderer remembers its own detail thresholds. The records live only
// as long as their actors, even when tiles leave the simulation.
export function createCrowdDrawList() {
  const records = new WeakMap();
  const visible = [], candidates = [];
  const keys = new Uint32Array(slots);
  return function select(actors, limit, filter, eye, pinned, benchVisible) {
    let count = 0, packed = true;
    for (const actor of actors) {
      if (actor.bench && benchVisible && !benchVisible(actor.bench.row)) continue;
      if (
        actor.vehicleMode &&
        !visibleVehicle(actor.vehicleMode, actor.vehicleId, filter, pinned)
      )
        continue;
      let record = records.get(actor);
      if (!record) {
        record = { actor, distance: -0, detailed: false, fine: false };
        records.set(actor, record);
      }
      record.distance =
        (actor.px - eye.x) ** 2 +
        (actor.pz - eye.z) ** 2 +
        (actor.seated ? (actor.y - eye.y) ** 2 : 0);
      if (count >= slots || !(record.distance < far)) packed = false;
      if (packed) keys[count] = (record.distance << bits) | count;
      candidates[count++] = record;
    }
    if (packed && count > 1) {
      // Numeric sort avoids a callback for every pair. Include the whole
      // last bucket, as fractions of a square metre can decide who fits.
      keys.subarray(0, count).sort();
      let n = count > limit ? limit : count;
      while (n && n < count && (keys[n] >>> bits) === (keys[n - 1] >>> bits)) n++;
      let previous = 0, ordered = true;
      for (let i = 0; i < n; i++) {
        const record = candidates[keys[i] & (slots - 1)];
        if (record.distance < previous) ordered = false;
        previous = record.distance;
        visible[i] = record;
      }
      visible.length = n;
      if (!ordered) visible.sort(byDistance);
    } else {
      for (let i = 0; i < count; i++) visible[i] = candidates[i];
      visible.length = count;
      if (count > 1) visible.sort(byDistance);
    }
    // Only the visible list should keep references to unloaded tiles.
    candidates.fill(null, 0, count);
    if (visible.length > limit) visible.length = limit;
    return visible;
  };
}

function byDistance(a, b) {
  // Return small integers. Returning a floating-point delta through the
  // native sort callback boxed a number for almost every comparison.
  return a.distance < b.distance ? -1 : a.distance > b.distance ? 1 : 0;
}
