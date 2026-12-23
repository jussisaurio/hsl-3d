import { bumpSky } from "./lighting.js";

// Depth of lying snow as a share of full cover. Materials that can carry
// snow compile a separate variant while this is above zero, so a clear day
// runs none of it.
export const snowCover = { value: 0 };
// Shader code for lying snow, absent until the first snow needs it.
export let snowKit;
let pending;
export const loadSnow = () => pending ??= import("./snow-cover.js")
  .then((kit) => { snowKit = kit; bumpSky(); })
  .catch((error) => { pending = undefined; throw error; });
export const snowing = () => snowCover.value > 0 && !!snowKit;

let target = 0, last = 0, drawn = 0;
// Measured centimetres to cover. A dusting shows, 12 cm hides the ground.
export const coverFor = (cm) =>
  Number.isFinite(cm) && cm > 0 ? Math.min(1, 0.25 + (0.75 * cm) / 12) : 0;
export function setSnow(cover, immediate = false) {
  target = cover;
  if (immediate) publish(cover);
}
export const snowMoving = () => target !== snowCover.value;
function publish(cover) {
  snowCover.value = cover;
  // Cached aerial ground and reflections redraw in visible steps.
  if (Math.abs(cover - drawn) > 0.03 || (cover !== drawn && cover === target)) {
    drawn = cover;
    bumpSky();
  }
}
// Settle over eight seconds and melt in three.
export function followSnow(now, scene, camera, clear) {
  if (snowKit && scene) snowKit.furnish(scene, camera.position, snowCover.value, clear);
  const dt = Math.min(100, Math.max(0, now - last)) / 1000;
  last = now;
  const gap = target - snowCover.value;
  if (!gap) return;
  const step = dt / (gap > 0 ? 8 : 3);
  publish(Math.abs(gap) <= step ? target : snowCover.value + Math.sign(gap) * step);
}
