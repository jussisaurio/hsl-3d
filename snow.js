import { bumpSky } from "./lighting.js";

// Depth of lying snow as a share of full cover. Materials that can carry
// snow compile a separate variant while this is above zero, so a clear day
// runs none of it.
export const snowCover = { value: 0 };
export const snowing = () => snowCover.value > 0;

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
export function followSnow(now) {
  const dt = Math.min(100, Math.max(0, now - last)) / 1000;
  last = now;
  const gap = target - snowCover.value;
  if (!gap) return;
  const step = dt / (gap > 0 ? 8 : 3);
  publish(Math.abs(gap) <= step ? target : snowCover.value + Math.sign(gap) * step);
}

export const snowGLSL = `
#ifdef SNOW
// Patches join up as the cover grows. \`at\` is in metres.
float snowPatch(vec2 at){
 float drift=.5+.25*sin(dot(at,vec2(.41,.23))+1.3*sin(at.y*.17))+.25*sin(dot(at,vec2(-.19,.37))+1.7*sin(at.x*.11));
 return smoothstep(0.,.35,snowCover*1.35-drift);
}
// Colour under the current rig. At night snow returns the lamp light that
// already reached the surface below it.
vec3 snowTone(vec3 below,float sun){
 return daylight?mix(vec3(.60,.69,.82),vec3(.93,.92,.90),sun)
   :vec3(.125,.165,.255)+below*vec3(1.30,1.16,1.02);
}
vec3 snowOn(vec3 c,vec3 n,float sun,vec2 at){
 float lie=smoothstep(.45,.80,n.y);
 if(lie<=0.)return c;
 return mix(c,snowTone(c,clamp(sun,0.,1.)),lie*snowPatch(at)*.94);
}
#endif
`;
