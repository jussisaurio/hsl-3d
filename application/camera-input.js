import { groundOffset, orbitPitch } from "../domain/camera.js";
import {
  mapPitch,
  metresPerPixel,
  overheadPitch,
  regionalTiltStart,
} from "../domain/projection.js";
import { mapRange, zoomTarget } from "./camera-lens.js";

const limit = (distance) =>
  Math.max(mapRange.min, Math.min(mapRange.max, distance));

// The orbit is the live camera command, which can be several events ahead
// of the rig. The viewport includes visual viewport and off-axis lens shifts.
export function createCameraInput({
  session,
  orbit,
  viewport,
  walk,
  fly,
  ride,
  moveGround,
  shipTracked,
  lookedAround,
  gestureWork,
  zoomWork,
  now,
  motion = () => undefined,
}) {
  const targets = {
    walk,
    fly,
    ride,
    map: {
      limits: mapRange,
      get value() {
        return orbit.distance;
      },
      zoom(factor) {
        orbit.targetDistance = limit(orbit.targetDistance * factor);
      },
    },
  };
  let pinchStart,
    lastPan = -Infinity;

  function zoom(factor) {
    const target = zoomTarget(session, targets);
    if (target === targets.map || target === fly) zoomWork(now());
    target.zoom(factor);
  }
  function look(horizontal, vertical) {
    if (ride.turn(horizontal, vertical)) lookedAround();
  }

  // Pointer deltas are positive down. Keyboard commands are positive up.
  function turn(left, down) {
    session.releaseFollow();
    orbit.yaw += left;
    if (session.walking) walk.turn(-down);
    else
      orbit.elevation = Math.max(
        -overheadPitch,
        Math.min(overheadPitch, orbit.elevation + down),
      );
  }
  function rotateMap(left, down) {
    orbit.yaw += left;
    if (down) orbit.elevation = orbitPitch(orbit.elevation, down);
  }
  function turnView(left, up) {
    if (session.chasing) look(left, up);
    else if (session.steering) turn(left, -up);
    else rotateMap(left, -up);
  }
  // Commands without a hand on the map: they arrive in one smooth motion
  // once its module is here, and at once before that.
  function nudge(left, up) {
    (motion()?.turn ?? turnView)(left, up);
  }
  function centre() {
    if (!session.chasing) return nudge(-orbit.yaw, 0);
    if (!motion()) return ride.centre();
    nudge(-ride.yaw, -ride.pitch);
    glide(1 / ride.value);
  }
  function glide(factor, x, y) {
    const target = zoomTarget(session, targets), moving = motion();
    if (!moving) return zoom(factor);
    if (target === targets.map || target === fly) zoomWork(now());
    moving.zoom(factor, target, x, y);
  }
  function pan(dx, dy) {
    lastPan = now();
    if (dx * dx + dy * dy > 16) gestureWork(lastPan);
    const scale = metresPerPixel(orbit.distance, viewport.height, viewport.fov);
    const pitch = mapPitch(orbit.elevation, orbit.distance);
    moveGround(dx * scale, (dy / Math.max(0.22, Math.sin(pitch))) * scale);
  }
  function slide(dx, dz) {
    const c = Math.cos(orbit.yaw), s = Math.sin(orbit.yaw);
    moveGround(dx * c - dz * s, dx * s + dz * c);
  }
  // The street under the pointer stays under it. A flat view reaches too far
  // for that, so there and towards the horizon the ground moves less.
  const flattest = 0.222;
  function drag(fromX, fromY, toX, toY) {
    lastPan = now();
    if ((toX - fromX) ** 2 + (toY - fromY) ** 2 > 16) gestureWork(lastPan);
    const tilt = Math.max(flattest, mapPitch(orbit.elevation, orbit.distance));
    const a = offset(fromX, fromY, 0, tilt, flattest), b = offset(toX, toY, 0, tilt, flattest);
    slide((a[0] - b[0]) * orbit.distance, (a[1] - b[1]) * orbit.distance);
  }
  // Move to a distance with the point of an anchor held in place.
  function scaleTo(distance, anchor) {
    const target = limit(distance);
    zoomWork(now());
    if (anchor && !session.follow && !shipTracked()) {
      const a = offset(anchor.x, anchor.y, orbit.distance), b = offset(anchor.x, anchor.y, target);
      orbit.shift(a[0] * orbit.distance - b[0] * target, a[1] * orbit.distance - b[1] * target);
    }
    orbit.distance = target;
  }
  function offset(px, py, distance, tilt = mapPitch(orbit.elevation, distance), near) {
    return groundOffset(
      px - viewport.left + viewport.shiftX,
      py - viewport.top + viewport.shiftY,
      viewport.width,
      viewport.height,
      orbit.yaw,
      tilt,
      viewport.fov,
      near,
    );
  }
  function pinch(factor, px, py, rotation = 0, endX = px, endY = py) {
    if (session.steering) {
      zoom(factor);
      orbit.yaw += rotation;
      return;
    }
    if (session.chasing) {
      zoom(factor);
      look(rotation + (endX - px) * 0.004, (endY - py) * 0.004);
      return;
    }
    const distance = orbit.distance;
    if (factor !== 1) pinchStart ??= distance;
    if (Math.abs(factor - 1) > 0.001) zoomWork(now());
    else if (Math.abs(rotation) > 0.004) gestureWork(now());
    const anchored = !session.follow && !shipTracked();
    const before = anchored && offset(px, py, distance);
    orbit.yaw += rotation;
    const target = limit(distance * factor);
    if (anchored) {
      const after = offset(endX, endY, target);
      orbit.shift(
        before[0] * distance - after[0] * target,
        before[1] * distance - after[1] * target,
      );
    }
    orbit.distance = orbit.targetDistance = target;
  }

  return {
    targets,
    turnView,
    nudge,
    centre,
    zoom,
    glide,
    slide(dx, dz) {
      lastPan = now();
      gestureWork(lastPan);
      slide(dx, dz);
    },
    scaleTo,
    gestures: { pinch, pan, drag, zoom: glide, look, turn, orbit: rotateMap },
    // Multiple contacts can expand and contract within one rendered frame.
    // A small net scale change acts like a pan below the regional tilt.
    panning(time, travelling) {
      if (pinchStart === undefined) return travelling || time - lastPan < 55;
      return (
        orbit.distance < regionalTiltStart &&
        Math.abs(orbit.distance - pinchStart) <= 0.002 * pinchStart
      );
    },
    endFrame() {
      pinchStart = undefined;
    },
    reset() {
      lastPan = -Infinity;
      pinchStart = undefined;
    },
  };
}
