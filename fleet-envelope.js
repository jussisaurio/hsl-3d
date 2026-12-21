import { leafMotion } from "./domain/coach-doors.js";

// Radius about the instance origin for reflections. Each leaf first moves
// outward and then along the vehicle. Bound both axes independently before
// allowing the outer car to rotate around the joint on its side of centre.
// Train curve and grade offsets are per instance and added at draw time.
export function mirrorRadius({ position, coat }, layout) {
  const pivot = layout?.rail?.anchors.rearJoint ?? 0;
  let squared = 0;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i);
    const leaf = layout && leafMotion(coat?.getW(i), layout);
    const lateral = leaf
      ? Math.max(Math.abs(x), Math.abs(x - leaf.unplug))
      : Math.abs(x);
    const end = leaf ? z + leaf.travel : z;
    let arm = Math.max(Math.abs(z), Math.abs(end));
    if (pivot) {
      // The centre section remains straight. Include the transition
      // through the joint and allow either direction of articulation.
      arm = pivot + Math.hypot(lateral, Math.max(pivot, arm - pivot));
      squared = Math.max(squared, y * y + arm * arm);
    } else squared = Math.max(squared, lateral * lateral + y * y + arm * arm);
  }
  // Passenger, steering, flag and running gear motion in metres.
  return Math.sqrt(squared) + 1;
}
