import { serviceIdentity } from "../domain/service.js";

// The sampler mutates the same pose and articulation arrays in place.
// Preserve the last accepted transform independently of the feed.
function copyArray(previous, values) {
  if (!values) return;
  const copy = previous ?? [];
  for (let i = 0; i < values.length; i++) copy[i] = values[i];
  copy.length = values.length;
  return copy;
}

// A retained transform is a rendering fallback, not another observation.
// Explicit fields keep report metadata and mutable source records out.
export function rememberPose(out, pose) {
  serviceIdentity(pose, out);
  out.time = pose.time;
  out.routeId = pose.routeId;
  out.x = pose.x;
  out.z = pose.z;
  out.angle = pose.angle;
  out.reverse = pose.reverse;
  out.hinges = copyArray(out.hinges, pose.hinges);
  out.railOffsets = copyArray(out.railOffsets, pose.railOffsets);
  out.speed = out.delay = out.doors = out.acceleration = null;
}
