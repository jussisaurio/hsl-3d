import { Euler, Vector3 } from "three";
import { projectLens } from "../application/camera-lens.js";
import { mapLens } from "../domain/projection.js";
import { clearView, landmarkAim, slideEye } from "../domain/camera.js";
import { bed } from "../domain/rail-profile.js";
import { suspend } from "../domain/suspension.js";
import { isCoach } from "../domain/fleet-assets.js";
import { walkingProfile } from "../domain/street.js";
import { mountView, rideAim, rideAimHeight } from "../ride-framing.js";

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
export function cameraRig(camera, { terrain, bare = terrain, ground, roof, entrance }) {
  const gaze = new Euler(0, 0, 0, "YXZ");
  const frame = {};
  // Where the eye belongs, without a change of view that is still under way.
  const eye = new Vector3();
  let previous, aimHeight, freeEye, owner, mode, lastMount;
  // A tram, bus or train rides on the bridge that runs its way. Ferries have
  // a level of their own.
  // Without a heading it is the upper of two levels.
  let turn;
  const road = (a, b, level) => terrain(a, b, -Math.sin(turn), Math.cos(turn), 4, level);
  let lift;
  function cut() {
    previous = aimHeight = undefined;
    freeEye = false;
  }
  // A film knows where its camera stands and what it looks at.
  function shoot({ eye: from, aim, fov, near }, x, z, yaw, distance, motion, elapsed) {
    camera.position.copy(from);
    camera.fov = fov;
    camera.near = near ?? (distance < 60 ? 0.25 : mapLens.near);
    camera.updateProjectionMatrix();
    camera.lookAt(aim.x, aim.y, aim.z);
    camera.updateMatrixWorld();
    eye.copy(camera.position);
    motion?.film(elapsed);
    return Object.assign(frame, { x, z, yaw, range: distance, lift: 0, cab: null, bearing: yaw });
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
    motion,
    film,
  }) {
    const selection = session.follow ? session.selection : null;
    const view = film ? "film" : session.view;
    const changed = selection !== owner || mode !== view || lastMount !== mount;
    if (changed) cut();
    owner = selection;
    mode = view;
    lastMount = mount;
    const portrait = width < height;
    projectLens(camera, session, targets, mount, distance, portrait);
    compose(camera, session, mount, regional, width, height);
    if (film) return shoot(film, x, z, yaw, distance, motion, elapsed);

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
    const riding = session.follow && vehicle;
    turn = riding ? (vehicle.angle * Math.PI) / 180 : NaN;
    const follows = riding && !isCoach(vehicle.mode) && vehicle.mode !== "train" ? bare : road;
    let surface = regional ? 0 : !riding || mount ? follows(x, z) :
      vehicle.mode === "train" ? bed(vehicle, "view", follows, x, z, -Math.sin(turn), Math.cos(turn)) : suspend(vehicle, "view", follows(x, z), 2.5, 0.15);
    // The view glides up to a bridge that comes under its centre.
    const raised = regional || riding ? 0 : surface - bare(x, z);
    const behind = changed ? 0 : (lift ?? raised) - raised;
    lift = Math.abs(behind) < 0.01 ? raised : raised + behind * Math.exp(-5 * Math.min(0.09, elapsed));
    surface += lift - raised;
    const cab = mountView(mount, vehicle, follows, portrait, time, surface);
    if (cab) yaw = cab.yaw;
    const ride = session.request;
    if (session.walking) {
      camera.position.set(x, ground(x, z, eye.y) + walkingProfile.eyeHeight, z);
      camera.rotation.set(targets.walk.pitch, yaw, 0, "YXZ");
      motion?.walk(camera, yaw, elapsed);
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
            previous ?? {},
            elapsed,
            (a, b) => (follow ? follows(a, b) : ground(a, b, surface)) - surface,
            free,
            motion?.clearance(ride, distance, targetDistance, elapsed),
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
    motion?.carry(changed, elapsed, mount?.fixed, selection);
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
