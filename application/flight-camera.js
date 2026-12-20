import { mapLens, overheadPitch } from "../domain/projection.js";
import { flightHeight, mapRange } from "./camera-lens.js";
import { walkingProfile } from "../domain/street.js";
import { limits } from "../domain/grid.js";
import { passageCeiling } from "../domain/passage.js";
import { roofFloor, slideEye, translateGround } from "../domain/camera.js";

const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const sweepHeight = 150;
const maxSweep = 180;

// Flight owns a world-space eye. The focus is derived for streaming and
// picking, never used to steer the eye back to ground.
export class FlightCamera {
  limits = flightHeight;
  eye = { x: 0, y: 0, z: 0 };
  focus = { x: 0, z: 0, distance: 0, elevation: 0 };
  fov = mapLens.fov;
  covered = false;
  altitudeScale = 1;

  constructor({ ground, roof, walkRoof, entrance, regionalStart }) {
    this.ground = ground;
    this.roof = roof;
    this.walkRoof = walkRoof;
    this.entrance = entrance;
    this.regionalStart = regionalStart;
  }
  enter(camera, distance, walk) {
    const { x, y, z } = camera.position;
    const ground = this.ground(x, z);
    Object.assign(this.eye, { x, y, z });
    this.covered =
      !!walk && roofFloor(x, z, this.roof) > ground + walkingProfile.eyeHeight;
    this.fov = walk ? camera.fov : mapLens.fov;
    this.altitudeScale = clamp((y - ground) / distance, 0.02, 4);
    // Walk pitch is positive up. Orbit elevation is positive down.
    return walk
      ? -walk.pitch
      : -Math.asin(
          clamp(camera.getWorldDirection(camera.position.clone()).y, -1, 1),
        );
  }
  get value() {
    const { x, y, z } = this.eye;
    return Math.max(flightHeight.min, y - this.ground(x, z));
  }
  zoom(factor) {
    const { x, y, z } = this.eye;
    const ground = this.ground(x, z);
    this.eye.y = ground + (y - ground) * factor;
  }
  move(yaw, elevation, right, back, regional) {
    const { eye } = this;
    // Keep even boosted, shallow flight inside the collision sweep budget.
    if (eye.y < sweepHeight) {
      const travel = Math.hypot(right, back);
      if (travel > maxSweep) {
        const scale = maxSweep / travel;
        right *= scale;
        back *= scale;
      }
    }
    translateGround(eye, yaw, right, back * Math.cos(elevation));
    const rise = back * Math.sin(elevation);
    eye.y += rise;
    // Only an explicit zoom-out switches a 3D flight to the regional map.
    if (!regional && rise > 0)
      eye.y = Math.min(
        eye.y,
        this.ground(eye.x, eye.z) +
          (this.regionalStart - 1) * this.altitudeScale,
      );
  }
  resolve(previous, yaw, elevation) {
    const { eye, ground, roof, entrance, focus } = this;
    eye.x = clamp(eye.x, limits[0] + 100, limits[1] - 100);
    eye.z = clamp(eye.z, limits[2] + 100, limits[3] - 100);
    // Leave a shelter through the same clear corridor before rising.
    const safe = this.covered
      ? slideEye(previous, eye.x, eye.z, this.walkRoof, entrance, null, ground)
      : eye.y < sweepHeight && slideEye(previous, eye.x, eye.z, roof, entrance);
    if (safe) {
      eye.x = safe.x;
      eye.z = safe.z;
    }
    const surface = ground(eye.x, eye.z);
    const ceiling = passageCeiling(eye.x, eye.z);
    const floor = roofFloor(eye.x, eye.z, roof);
    if (
      this.covered &&
      (floor <= surface + walkingProfile.eyeHeight || ceiling >= previous.y)
    )
      this.covered = false;
    const low = surface + flightHeight.min;
    eye.y = this.covered
      ? clamp(eye.y, low, surface + 1.8)
      : previous.y <= ceiling
        ? clamp(eye.y, low, Math.min(flightHeight.max, ceiling))
        : clamp(eye.y, Math.max(low, floor), flightHeight.max);
    focus.distance = clamp(
      (eye.y - surface) / this.altitudeScale,
      mapRange.min,
      mapRange.max,
    );
    focus.elevation =
      focus.distance >= this.regionalStart ? overheadPitch : elevation;
    const reach = focus.distance * Math.cos(focus.elevation);
    focus.x = eye.x - reach * Math.sin(yaw);
    focus.z = eye.z - reach * Math.cos(yaw);
    return focus;
  }
  orbit(surface, distance, elevation) {
    const rise = Math.max(flightHeight.min, this.eye.y - surface);
    const reach = distance * Math.cos(elevation);
    return {
      elevation: Math.atan2(rise, reach),
      distance: Math.max(mapRange.min, Math.hypot(reach, rise)),
    };
  }
}
