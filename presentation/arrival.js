import { Frustum, Matrix4, Sphere, Vector3 } from "three";

// The title lifts over a city without holes. `blocks()` says how many blocks the first
// picture shows and how many of them stand, undefined before the camera has asked for
// any. A lost network must not keep the title for ever: it waits as long as something
// still comes, and never longer than `most`.
export function arrival(blocks, { now = () => performance.now(), patience = 25000, most = 90000 } = {}) {
  const from = now();
  let seen = 0, since = from, over = false;
  const state = () => {
    const { here = 0, all = 0 } = blocks() ?? {}, at = now();
    if (here > seen) { seen = here; since = at; }
    over ||= all > 0 && here === all || at - since > patience || at - from > most;
    return { here, all, stands: over };
  };
  return {
    stands: () => state().stands,
    // For the line under the title.
    note() {
      const { here, all, stands } = state();
      return !stands && (all ? `loading the blocks in view, ${here} of ${all} are here` : "loading buildings");
    },
  };
}

// Where the eye stands in a view of the map, over level ground.
export function eyeOf({ x, z, distance, elevation, yaw }) {
  const flat = distance * Math.cos(elevation);
  return { x: x + flat * Math.sin(yaw), y: distance * Math.sin(elevation), z: z + flat * Math.cos(yaw) };
}

// The camera glides down from above, and where it lands it sees farther. What to ask for
// besides the present view, as detail() in world.js takes it.
export function landing(camera, view, radius) {
  const own = camera.clone(), ground = new Sphere(new Vector3(), 960), { x, z } = view, eye = eyeOf(view);
  own.position.set(eye.x, eye.y, eye.z);
  own.lookAt(x, 0, z);
  own.updateMatrixWorld();
  const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(own.projectionMatrix, own.matrixWorldInverse));
  return { x, z, radius, sees(cx, cz) { ground.center.set(cx, 25, cz); return frustum.intersectsSphere(ground); } };
}
