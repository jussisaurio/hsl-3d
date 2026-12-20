// The street solver owns the actors. Only the presentation list is sorted
// and truncated. Hide attached riders whenever their vehicle is hidden.
function byDistance(a, b) {
  return a.distance - b.distance;
}

export function crowdDrawList(out, actors, limit, filter, eye) {
  out.length = 0;
  for (const actor of actors) {
    if (filter && actor.vehicleMode && actor.vehicleMode !== filter) continue;
    if (actor.vehicleMode || actor.distance == null)
      actor.distance = (actor.px - eye.x) ** 2 + (actor.pz - eye.z) ** 2;
    out.push(actor);
  }
  out.sort(byDistance);
  if (out.length > limit) out.length = limit;
  return out;
}
