import { walkingProfile } from "../domain/street.js";
import { mapRange } from "./camera-lens.js";

// Convert the outgoing pose before clearing selection or centring a ride
// lens. Map and Walk input may already be ahead of the displayed frame.
// Mounted views, however, include head turns and off-axis aim that are
// absent from the orbit controls.
export function navigationPose(
  mode,
  session,
  targets,
  eye,
  { terrain, ground },
  { x, z, yaw, elevation, distance, regional },
) {
  const { fly, walk } = targets;
  if (session.follow && mode !== "pan") yaw = eye.yaw ?? yaw;
  switch (mode) {
    case "walk": {
      walk.reset();
      // Land at the map centre from above, or at the existing eye nearby.
      if (
        distance < 50 ||
        (distance < 150 && eye.y - ground(eye.x, eye.z) < 15)
      ) {
        x = eye.x;
        z = eye.z;
      }
      distance = mapRange.min;
      break;
    }
    case "fly":
      elevation = fly.enter(eye, distance, session.walking ? walk : null);
      break;
    case "pan":
      if (session.walking) {
        distance = mapRange.min;
        elevation = Math.asin(walkingProfile.eyeHeight / distance);
        const reach = distance * Math.cos(elevation);
        x -= Math.sin(yaw) * reach;
        z -= Math.cos(yaw) * reach;
      } else if (session.view === "fly" && !regional) {
        ({ elevation, distance } = fly.orbit(
          terrain(x, z),
          distance,
          elevation,
        ));
      }
      break;
    default:
      throw new Error("Unknown navigation mode");
  }
  return { x, z, yaw, elevation, distance };
}
