import { clamp, orbitOf } from "../simulation/film-path.js";
import { createDirector } from "../simulation/film-director.js";

// Plays the shots of the director. A shot stays until the next one is ready to
// be seen: its streets stand, nothing is in the way of the camera and its
// subject is on its mark. The camera belongs to the film between show() and
// end(), and ends where it stands.
// Without motion each shot is one still picture in which only the city moves.
// `dissolve` leads from one shot to the next. It calls back once it has a copy
// of the picture that is about to go, which hides the first drawings of the next.
// Behind the `curtain` the next place gets ready to be drawn. It only shuts for a
// shot that would make the picture stand still.
export function createFilm({ world, stand, cut, title, still, dissolve, curtain, compact, random = Math.random }) {
  const director = createDirector({ world, still, compact, random });
  const pose = { eye: { x: 0, y: 0, z: 0 }, aim: { x: 0, y: 0, z: -1 }, fov: 45 };
  const view = { x: 0, z: 0, distance: 0, elevation: 0, yaw: 0 };
  const unseen = { eye: { x: 0, y: 0, z: 0 }, aim: { x: 0, y: 0, z: -1 }, fov: 45 };
  const log = [];
  let shot, last, started, coming, shape, over = false;

  function frame(width, height) {
    const { eye, aim } = pose, focus = shot.focus?.() ?? aim;
    const dx = aim.x - eye.x, dy = aim.y - eye.y, dz = aim.z - eye.z;
    view.x = focus.x;
    view.z = focus.z;
    // The map measures from the ground in the middle of the picture.
    view.distance = clamp(Math.hypot(focus.x - eye.x, focus.z - eye.z, eye.y - world.ground(focus.x, focus.z)), 6, 3400);
    view.elevation = clamp(Math.atan2(-dy, Math.hypot(dx, dz)), 0.02, 1.57);
    view.yaw = Math.atan2(-dx, -dz);
    return view;
  }
  function sample(now, feed, width, height) {
    if (over) return;
    const dt = last === undefined ? 0 : clamp((now - last) / 1000, 0, 0.1);
    last = now;
    const aspect = width / height;
    curtain?.step(now, coming?.shot ?? director.armed);
    let next;
    if (!coming) next = director.step({ dt, now, feed, aspect, night: world.night(), shot, age: shot ? (now - started) / 1000 : 0, pose: shot && pose });
    else if (coming.copied || (coming.dark && curtain.ready) || (coming.first && !curtain.warming)) {
      next = coming.shot;
      coming = undefined;
    }
    if (next && !next.shown) {
      next.shown = true;
      if (!shot && curtain?.warming) {
        coming = { shot: next, first: true };
        next = undefined;
      } else if (shot && curtain?.due) {
        curtain.shut();
        coming = { shot: next, dark: true };
        next = undefined;
      } else if (dissolve && shot) {
        const waiting = coming = { shot: next, copied: false };
        next = undefined;
        dissolve(() => { waiting.copied = true; });
      }
    }
    if (next) {
      shot = next;
      started = now;
      cut(shot);
      curtain?.open();
      title(shot.caption);
      log.push({ kind: shot.kind, name: shot.name, at: now });
    }
    if (!shot) return;
    if (!still) shot.pose(pose, (now - started) / 1000, next ? 0 : dt, feed, aspect, now);
    else {
      // The picture stands still, but the shot has to know when its subject has gone.
      const fresh = next || aspect !== shape;
      shot.pose(fresh ? pose : unseen, shot.seconds * 0.55, fresh ? 0 : dt, feed, aspect, now);
    }
    shape = aspect;
    pose.near = shot.near;
    return frame(width, height);
  }
  // Leaves the map with the same eye. Returns what it looks at above the ground.
  function end() {
    if (over) return;
    over = true;
    title();
    if (!shot) return;
    const { subject, ...orbit } = orbitOf(pose, world.ground);
    stand(orbit);
    return subject;
  }
  return {
    sample, end, log, director,
    get lens() { return shot && !over ? pose : undefined; },
    get shot() { return shot; },
    // The vehicle whose passenger holds the camera.
    get aboard() { return over ? undefined : shot?.aboard; },
    get age() { return (last - started) / 1000; },
    // What the light of the next shot is solved for.
    get next() { return over ? undefined : (coming?.shot ?? director.armed)?.first; },
    get ahead() { return over ? undefined : director.ahead; },
  };
}
