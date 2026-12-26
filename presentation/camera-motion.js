// Everything that gives the camera weight, in one module that arrives after
// the first picture. Until then the map answers at once and stops at once.
import { createCameraMotion } from "../application/camera-motion.js";
import { createCameraBlend } from "./camera-blend.js";

export function cameraMotion(options) {
  const { camera, canvas, input, session } = options;
  // Reduced motion keeps what a hand or a key moves, and cuts the rest.
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const blend = createCameraBlend(camera, options.roof, options.land);
  const motion = createCameraMotion({
    ...options, still, now: () => performance.now(),
    held: () => options.gestures.held, tracked: () => options.mapFocus.tracking,
  });
  canvas.addEventListener("dblclick", (e) => {
    if (session.view === "pan") input.glide(0.45, e.clientX, e.clientY);
  });
  // Glide after a vehicle that hops. A seat has to stay inside it.
  function carry(changed, dt, fixed, riding) {
    if (!still) blend.apply(changed || (riding && !fixed && motion.hopped), dt, fixed);
  }
  // A film moves the camera itself. Only remember where it is and how fast, so
  // that whoever takes over starts from there.
  function film(dt) {
    if (blend.active) blend.cut();
    blend.apply(false, dt);
  }
  return Object.defineProperties({ carry, film }, {
    ...Object.getOwnPropertyDescriptors(motion),
    moving: { get: () => motion.moving || blend.active },
    waiting: { get: () => blend.waiting },
  });
}
