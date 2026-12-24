import { Euler, Vector3 } from "three";
import { projectLens } from "../application/camera-lens.js";
import { clearView, landmarkAim, slideEye } from "../domain/camera.js";
import { walkingProfile } from "../domain/street.js";
import { mountView, rideAim, rideAimHeight, rideBoom } from "../ride-framing.js";

function compose(camera, session, mount, regional, width, height) {
  // Leave the selected subject above the portrait panel without moving
  // its anchor. A fixed seat always uses the entire viewport.
  const shift =
    !session.steering &&
    !mount?.fixed &&
    session.selected &&
    !regional &&
    width < 660 &&
    height > width
      ? Math.min(height * 0.19, 154)
      : 0;
  const view = camera.view;
  if (!shift) {
    if (view?.enabled) camera.clearViewOffset();
  } else if (
    !view?.enabled ||
    view.offsetY !== shift ||
    view.fullWidth !== width ||
    view.fullHeight !== height
  ) {
    camera.setViewOffset(width, height, 0, shift, width, height);
  }
}

export function sightline(camera) {
  const { x, y, z } = camera.position;
  const forward = camera.getWorldDirection(camera.position.clone());
  const horizontal = Math.hypot(forward.x, forward.z);
  return {
    x,
    y,
    z,
    fov: camera.fov,
    yaw: horizontal > 1e-8 ? Math.atan2(-forward.x, -forward.z) : undefined,
    elevation: Math.atan2(-forward.y, horizontal),
  };
}

// Only poses on one continuous camera path may share a collision sweep,
// easing or an elevated sightline. The output is borrowed for this frame.
export function cameraRig(camera, { terrain, ground, roof, entrance }) {
  const gaze = new Euler(0, 0, 0, "YXZ");
  const frame = {};
  // Where the eye belongs, without a change of view that is still under way.
  const eye = new Vector3();
  let previous, aimHeight, freeEye, owner, mode, lastMount;
  function cut() {
    previous = aimHeight = undefined;
    freeEye = false;
  }
  function place({
    session,
    targets,
    mount,
    vehicle,
    subject,
    regional,
    travelling,
    x,
    z,
    yaw,
    distance,
    targetDistance,
    elevation,
    pitch,
    width,
    height,
    time,
    elapsed,
    ahead,
    motion,
  }) {
    const selection = session.follow ? session.selection : null;
    const changed = selection !== owner || mode !== session.view || lastMount !== mount;
    if (changed) cut();
    owner = selection;
    mode = session.view;
    lastMount = mount;
    const portrait = width < height;
    projectLens(camera, session, targets, mount, distance, portrait);
    compose(camera, session, mount, regional, width, height);

    const free =
      !session.steering && !session.follow && !travelling && distance < 600;
    if (freeEye && free && distance * Math.sin(elevation) < 70) {
      const reach = Math.max(
        0,
        distance * Math.cos(elevation) - (previous?.retraction ?? 0),
      );
      const ex = x + reach * Math.sin(yaw),
        ez = z + reach * Math.cos(yaw);
      if (
        Math.abs(ex - eye.x) + Math.abs(ez - eye.z) >
        1e-5
      ) {
        const safe = slideEye(eye, ex, ez, roof, entrance);
        if (safe) {
          x += safe.x - ex;
          z += safe.z - ez;
        }
      }
    }
    // A destination can spend many frames approaching its final zoom.
    freeEye = free && (freeEye || Math.abs(targetDistance - distance) < 0.01);
    const surface = regional ? 0 : terrain(x, z);
    const cab = mountView(mount, vehicle, terrain, portrait, time, surface);
    if (cab) yaw = cab.yaw;
    const ride = session.request;
    if (session.walking) {
      const y = ground(x, z), head = motion?.walk(x, z, y, yaw, elapsed);
      camera.position.set(x, y + walkingProfile.eyeHeight, z);
      camera.rotation.set(targets.walk.pitch, yaw, 0, "YXZ");
      if (head) {
        camera.position.x += head.x;
        camera.position.y += head.y - y;
        camera.position.z += head.z;
        camera.rotation.x += head.pitch;
        camera.rotation.z = head.roll;
        if (head.lens !== 1) {
          camera.fov *= head.lens;
          camera.updateProjectionMatrix();
        }
      }
    } else if (session.view === "fly") {
      camera.position.copy(targets.fly.eye);
      camera.rotation.set(-elevation, yaw, 0, "YXZ");
    } else {
      const follow = session.follow;
      const orbitPitch = cab?.pitch ?? pitch;
      const orbitRange = cab?.distance ??
        distance + (motion && ride?.bearing === "chase" ? motion.trail(vehicle, elapsed) : 0);
      previous = mount?.fixed
        ? { angle: orbitPitch, range: orbitRange, lift: 0 }
        : clearView(
            x,
            z,
            yaw,
            orbitPitch,
            orbitRange,
            follow,
            (a, b) => Math.max(0, roof(a, b, follow) - surface),
            previous ?? { angle: orbitPitch, lift: 0 },
            elapsed,
            (a, b) => (follow ? terrain : ground)(a, b) - surface,
            free,
            rideBoom(ride, distance),
            follow ? ahead : undefined,
            targetDistance,
          );
      const { range, angle } = previous;
      const reach = range * Math.cos(angle);
      camera.position.set(
        x + reach * Math.sin(yaw),
        surface + range * Math.sin(angle),
        z + reach * Math.cos(yaw),
      );
      if (cab) camera.lookAt(x + cab.aim.x, surface + cab.aim.y, z + cab.aim.z);
      else {
        const target = landmarkAim(subject, x, z, range);
        aimHeight ??= target;
        aimHeight +=
          (target - aimHeight) * -Math.expm1(-10.46 * Math.min(0.09, elapsed));
        if (Math.abs(aimHeight - target) < 0.001) aimHeight = target;
        const offset = rideAim(
          ride?.bearing,
          vehicle,
          yaw,
          reach,
          width / height,
        );
        const heading = offset ? (-vehicle.angle * Math.PI) / 180 : 0;
        camera.lookAt(
          x + Math.sin(heading) * offset,
          surface + rideAimHeight(ride, vehicle, aimHeight),
          z + Math.cos(heading) * offset,
        );
      }
    }
    if (session.chasing && (targets.ride.yaw || targets.ride.pitch)) {
      gaze.setFromQuaternion(camera.quaternion, "YXZ");
      targets.ride.orient(gaze);
      camera.quaternion.setFromEuler(gaze);
    }
    camera.updateMatrixWorld();
    eye.copy(camera.position);
    motion?.blend.apply(changed, elapsed, mount?.fixed);
    frame.x = x;
    frame.z = z;
    frame.yaw = yaw;
    frame.range = previous?.range ?? distance;
    frame.lift = previous?.lift ?? 0;
    frame.cab = cab;
    frame.bearing =
      (cab
        ? Math.atan2(
            camera.position.x - x - cab.aim.x,
            camera.position.z - z - cab.aim.z,
          )
        : yaw) + (session.chasing ? targets.ride.yaw : 0);
    return frame;
  }
  return { cut, place };
}
