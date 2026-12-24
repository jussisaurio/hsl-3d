// Everything that gives the camera weight, in one module that arrives after
// the first picture. Until then the map answers at once and stops at once.
import { createCameraMotion } from "../application/camera-motion.js";
import { createCameraBlend } from "./camera-blend.js";

const none = { apply() {}, cut() {}, active: false };
export function cameraMotion(options) {
  const { camera, roof, canvas, still, input } = options;
  const blend = still ? none : createCameraBlend(camera, roof);
  const motion = createCameraMotion(options);
  canvas.addEventListener("dblclick", (e) => {
    if (options.session.view === "pan") input.glide(0.45, e.clientX, e.clientY);
  });
  // Glide after a vehicle that hops. A seat has to stay inside it.
  const carry = (changed, dt, fixed, riding) =>
    blend.apply(changed || (riding && !fixed && motion.hopped), dt, fixed);
  return Object.defineProperties({ carry }, {
    ...Object.getOwnPropertyDescriptors(motion),
    moving: { get: () => motion.moving || blend.active },
  });
}
