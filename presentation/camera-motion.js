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
  return Object.defineProperties({ blend }, {
    ...Object.getOwnPropertyDescriptors(motion),
    moving: { get: () => motion.moving || blend.active },
  });
}
