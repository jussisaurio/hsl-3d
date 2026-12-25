import * as T from "three";
import { lampsLit, daylight, sky, skyEpoch } from "./lighting.js";
import { atmosphereGLSL, domeGLSL, skyUniforms, wakeUniforms } from "./look.js";
import { litAlone } from "./lit-shader.js";
import { skyMirrorEdge, skyMirrorSize } from "./sea-shader.js";
import { placed } from "./weather-air.js";
import { cloudSky } from "./cloud-sky.js";
import { linkPasses } from "./presentation/program-ready.js";

// The sky that water mirrors: gradient, glow round the sun and clouds, for every
// direction above the horizon. It is the same for all water, so it is painted
// into a small image a few times a second, and each pixel of the sea needs one
// lookup. At dusk the sea is computed by day and by night and then dissolved,
// so the image has a half for each.
const vertexShader = `varying vec2 at;void main(){at=position.xy*${(0.5 / skyMirrorEdge).toFixed(8)};gl_Position=vec4(position.xy,0.,1.);}`;
const fragmentShader = `
uniform bool daylight;
uniform vec4 bankTone;
varying vec2 at;
${atmosphereGLSL}
${domeGLSL}
void main(){
 // The zenith is in the middle. The horizon is the rim, and goes on outwards for the filter.
 vec2 q=at/max(1.,length(at));
 float up=(1.-dot(q,q))/(1.+dot(q,q));
 gl_FragColor=vec4(photographedSky(normalize(vec3(q.x*(1.+up),max(.0005,up),q.y*(1.+up))),2.8),1.);
 // Under a bank of fog the water mirrors the bank.
 gl_FragColor.rgb=mix(gl_FragColor.rgb,bankTone.rgb,bankTone.a*(1.-.35*up));
 // What the bank leaves of the far lamps, for their streaks on the water.
 gl_FragColor.a=1.-.92*bankTone.a;
}`;
// Not more often than this, in milliseconds.
const pause = 200, longest = 2000;
// Clouds creep, and here they are blurred. The usual wind takes two seconds over a
// quarter of a texel. `then` is where they stood in the last image.
const quarter = 0.25 * 4 / skyMirrorSize;
// A bank of fog comes and goes, also as one walks into it.
export const toneMoved = (tone, then) => tone.some((v, i) => Math.abs(v - then[i]) > .01);
export function cloudsMoved({ cloudDrift: { value: drift }, cloudBlend: { value: blend }, cloudNext }, then) {
  return cloudNext.value !== then.map || Math.hypot(drift.z - then.x, drift.w - then.z) > quarter ||
    Math.abs(blend.y - then.strength) > .02 || Math.abs(blend.w - then.mist) > .01;
}
const cloudsNow = ({ cloudDrift: { value: drift }, cloudBlend: { value: blend }, cloudNext }) =>
  ({ map: cloudNext.value, x: drift.z, z: drift.w, strength: blend.y, mist: blend.w });

export function seaSky(renderer) {
  const triangle = new T.BufferGeometry(), camera = new T.Camera(), half = { value: true };
  triangle.setAttribute("position", new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const material = new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...skyUniforms, bankTone: placed.bankTone }, depthTest: false, depthWrite: false });
  litAlone(material, half);
  const mesh = new T.Mesh(triangle, material);
  mesh.frustumCulled = false;
  const image = new T.WebGLRenderTarget(2 * skyMirrorSize, skyMirrorSize, { depthBuffer: false, type: T.HalfFloatType });
  image.scissorTest = true;
  wakeUniforms.skyMirror.value = image.texture;
  let ready = false, drawn = -Infinity, state, then;
  const tone = placed.bankTone.value.slice();
  linkPasses(renderer, [mesh], camera, image).then(() => { ready = true; });
  function paint(day) {
    half.value = day;
    image.viewport.set(day ? 0 : skyMirrorSize, 0, skyMirrorSize, skyMirrorSize);
    image.scissor.copy(image.viewport);
    renderer.setRenderTarget(image);
    renderer.render(mesh, camera);
  }
  return function follow(now) {
    const day = daylight.value || sky.dayMix.value > 0, night = !daylight.value || lampsLit(), next = `${day} ${night} ${skyEpoch()}`;
    if (!ready) return;
    const age = Math.abs(now - drawn);
    if (next === state && (age < pause || age < longest && !cloudsMoved(cloudSky, then) && !toneMoved(placed.bankTone.value, tone))) return;
    drawn = now;
    then = cloudsNow(cloudSky);
    tone.set(placed.bankTone.value);
    state = next;
    const before = renderer.getRenderTarget(), clear = renderer.autoClear;
    renderer.autoClear = false;
    if (day) paint(true);
    if (night) paint(false);
    renderer.autoClear = clear;
    renderer.setRenderTarget(before);
  };
}
