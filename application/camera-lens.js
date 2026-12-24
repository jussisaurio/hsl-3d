import { mapLens } from "../domain/projection.js";
// The input accumulator and the actual zoom operation must agree on units.
export const mapRange = Object.freeze({ min: 5.5, max: 32000 });
export const flightHeight = Object.freeze({ min: 1.4, max: 32000 });
const walkLens = Object.freeze({ min: 0.45, max: 1.3 });
const rideLens = Object.freeze({ min: 0.45, max: 1.25 });
const walkFov = 68;
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));

export function zoomTarget(session, targets) {
  if (session.walking) return targets.walk;
  if (session.chasing) return targets.ride;
  return session.view === "fly" ? targets.fly : targets.map;
}

class Lens {
  value = 1;
  constructor(limits) {
    this.limits = limits;
  }
  zoom(factor) {
    this.value = clamp(this.value * factor, this.limits.min, this.limits.max);
  }
}

export class WalkLens extends Lens {
  pitch = 0;
  constructor() {
    super(walkLens);
  }
  reset({ pitch = 0, fov = walkFov } = {}) {
    this.value = fov / walkFov;
    this.pitch = pitch;
  }
  faceStop(followingPath) {
    this.pitch = followingPath ? -0.24 : 0;
  }
  turn(up) {
    this.pitch = clamp(this.pitch + up, -1.45, 1.45);
  }
  get fov() {
    return walkFov * this.value;
  }
}

export class RideLens extends Lens {
  yaw = 0;
  pitch = 0;
  constructor() {
    super(rideLens);
  }
  centre() {
    this.yaw = this.pitch = 0;
    this.value = 1;
  }
  turn(left, up) {
    this.yaw += left;
    this.pitch = clamp(this.pitch + up, -1.18, 1.18);
    return Math.abs(this.yaw) + Math.abs(this.pitch) > 0.08;
  }
  // Apply head motion after computing the moving mount's orientation.
  orient(head) {
    head.y += this.yaw;
    head.x = clamp(head.x + this.pitch, -1.52, 1.52);
  }
}

// The active mount can differ from the requested one while assets load.
export function projectLens(
  camera,
  session,
  targets,
  mount,
  distance,
  portrait,
) {
  const lens = mount?.lens ?? mapLens;
  let fov,
    // Among people the lens is as close as an eye, whatever moves it.
    near = !mount && distance < 30 ? 0.12 : lens.near;
  if (session.walking) {
    fov = targets.walk.fov;
    near = 0.12;
  } else if (session.view === "fly") {
    fov = targets.fly.fov;
    near = distance < 30 ? 0.12 : mapLens.near;
  } else {
    fov =
      (portrait ? (lens.portrait ?? lens.fov) : lens.fov) *
      (session.chasing ? targets.ride.value : 1);
  }
  if (camera.fov === fov && camera.near === near) return;
  camera.fov = fov;
  camera.near = near;
  camera.updateProjectionMatrix();
}
