// Each renderer remembers its own detail thresholds. The records live only
// as long as their actors, even when tiles leave the simulation.
export function createCrowdDrawList() {
  const records = new WeakMap();
  const visible = [];
  return function select(actors, limit, filter, eye, pinned) {
    visible.length = 0;
    for (const actor of actors) {
      if (
        filter &&
        actor.vehicleMode &&
        actor.vehicleMode !== filter &&
        !(
          pinned &&
          actor.vehicleId === pinned.id &&
          actor.vehicleMode === pinned.mode
        )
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
      visible.push(record);
    }
    visible.sort(byDistance);
    if (visible.length > limit) visible.length = limit;
    return visible;
  };
}

function byDistance(a, b) {
  return a.distance - b.distance;
}
