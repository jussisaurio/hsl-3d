import * as T from "three";
import { floods, lookForWater, roofOver, wetAt } from "./water-view.js";
import { seaWind } from "./sea-wind.js";
import { heightAt } from "./terrain.js";
import { compactDevice } from "./device.js";
import { wakeUniforms } from "./look.js";
import { linkPasses } from "./presentation/program-ready.js";
import { bearingsOf, farthest, stillGood } from "./domain/lamp-view.js";

// The path of light that a lamp lays on the waves, for every device. Each facet of a wave is a
// small mirror. The path is brightest where a level one shows the lamp to the eye, and as long and
// as wide as the slopes of the waves allow (Cox and Munk): at a low view far longer than wide.
//
// Seen from above, the paths are painted into a small picture around the eye: across it the
// bearing, down it the distance on a scale of octaves. So each pixel of water needs one lookup,
// however many lamps there are, and paths cross from tile to tile. The sea shader breaks them up.
const most = 4000, lanes = 7, reach = 150, step = 10, compass = 12, beyond = 40;
const high = 64, pieces = 4, across = 0.65, along = 0.6;
const data = new Float32Array(most * lanes);
const buffer = new T.InstancedInterleavedBuffer(data, lanes);
buffer.setUsage(T.DynamicDrawUsage);
const geometry = new T.InstancedBufferGeometry();
geometry.setAttribute("position", new T.Float32BufferAttribute(
  Array.from({ length: pieces + 1 }, (_, i) => [-1, i / pieces, 0, 1, i / pieces, 0]).flat(), 3));
geometry.setIndex(Array.from({ length: pieces }, (_, i) => [0, 1, 2, 2, 1, 3].map((k) => 2 * i + k)).flat());
geometry.setAttribute("head", new T.InterleavedBufferAttribute(buffer, 3, 0));
geometry.setAttribute("shore", new T.InterleavedBufferAttribute(buffer, 4, 3));
geometry.instanceCount = 0;
const eye = { value: new T.Vector3() };
const material = new T.ShaderMaterial({
  uniforms: { seaWind, eye, texel: { value: 1 / 512 }, lampView: wakeUniforms.lampView },
  vertexShader: `
 uniform vec4 seaWind,lampView;
 uniform vec3 eye;
 uniform float texel;
 attribute vec3 head;
 attribute vec4 shore;
 varying vec3 glow;
 varying vec2 at;
 varying vec4 lamp;
 void main(){
 vec2 to=head.xz-eye.xz;
 float away=length(to),height=max(1.,eye.y),rise=max(2.,head.y),slack=sqrt(.012*seaWind.z+.001);
 float bearing=atan(dot(to,vec2(-lampView.y,lampView.x)),dot(to,lampView.xy));
 // A lamp on a pier has water on both sides, one on a quay only before it.
 float open=smoothstep(.15,.65,dot(-to/max(1.,away),shore.xy)+1.-length(shore.xy))*abs(shore.z);
 // The path ends at the lamp and is looked for as far as 700 m from it.
 float first=${farthest.toFixed(1)}*exp2(-1./lampView.w),from=log2(max(first,away-700.)/first),last=log2(max(first,away)/first);
 float row=mix(from,last,position.y),range=first*exp2(row),gap=max(1.,away-range);
 float steep=height/length(vec2(height,range))+rise/length(vec2(rise,gap));
 float side=2.1*max(${across}*slack*steep*gap/max(1.,away),.7*texel/lampView.z);
 at=vec2(bearing+position.x*side,log2(range));
 lamp=vec4(bearing,away,rise,slack);
 // A landmark is many small bulbs, not one lamp.
 glow=(shore.w>0.?.17*vec3(1.,.96,.89):vec3(1.,.55,.18))*open;
 // Only by what is the same at all corners of a strip, or a slanted piece of it stays.
 gl_Position=open>.01&&away>first?vec4(2.*at.x*lampView.z,2.*row*lampView.w-1.,0.,1.):vec4(2.,2.,2.,1.);
 }`,
  fragmentShader: `
 uniform vec4 lampView;
 uniform vec3 eye;
 uniform float texel;
 varying vec3 glow;
 varying vec2 at;
 varying vec4 lamp;
 void main(){
 float height=max(1.,eye.y),range=exp2(at.y),turn=at.x-lamp.x,rest=max(1.,lamp.y-range);
 // A path thinner than a texel is spread over one, with as much light, or it would flicker.
 float narrow=${across}*lamp.w*(height/length(vec2(height,range))+lamp.z/length(vec2(lamp.z,rest)))*rest/lamp.y;
 float spread=max(1.,.7*texel/(lampView.z*narrow));
 turn/=spread;
 // From this place on the water to the lamp, along the view and across it.
 vec2 gap=vec2(lamp.y*(1.-.5*turn*turn)-range,-lamp.y*turn);
 float far=dot(gap,gap)+lamp.z*lamp.z;
 vec3 down=normalize(vec3(range,0.,height)),up=vec3(gap,lamp.z)*inversesqrt(far);
 // The facet that would show it, and how many lean that way.
 vec2 facet=(up.xy-down.xy)/(up.z+down.z);
 float lean=dot(facet,facet),square=lamp.w*lamp.w;
 // Long exposures and eyes see the paths longer and thinner than one slope for all ways makes them.
 float light=exp(-(facet.x*facet.x*${along}+facet.y*facet.y*${(across ** -2).toFixed(3)})/square)*(1.+lean)*(1.+lean)/(square*max(down.z,.5*lamp.w)*far);
 // More yellow near a street lamp, where the light is strong.
 vec3 tone=glow*(1.+step(glow.b,.5*glow.r)*exp(-rest/120.)*vec3(0.,.24,.6));
 gl_FragColor=vec4(tone*light/spread,1.);
 }`,
  transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
  blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor,
});
const mesh = new T.Mesh(geometry, material);
mesh.frustumCulled = false;

// Where water lies open before a light, as a mean direction, and how near.
export function openWater(x, y, z, far = reach) {
  let sumX = 0, sumZ = 0, count = 0, near = 0;
  for (let i = 0; i < compass; i++) {
    const a = i * 2 * Math.PI / compass, dx = Math.cos(a), dz = Math.sin(a);
    for (let t = step; t <= far; t += step) {
      const u = x + dx * t, v = z + dz * t;
      if (wetAt(u, v)) {
        // A pool is no open water.
        if (!wetAt(x + dx * (t + beyond), z + dz * (t + beyond))) break;
        sumX += dx; sumZ += dz; count++;
        near = Math.max(near, 1 - .6 * (t - step) / far);
        break;
      }
      if (roofOver(u, v) > .8 * y) break;
    }
  }
  return count ? [sumX / count, sumZ / count, near] : null;
}

// Lights that are not street lamps: the rim of the wheel at Katajanokka and
// the floodlit domes of Uspenski, as x, height, z and whether it is white.
const landmarks = [[1085, 39, 848, 1], [1075, 22, 855, 1], [1095, 22, 841, 1], [1158, 40, 644, 0], [1158, 26, 644, 0]];
const seen = new WeakMap();
let started, seenFloods, left = [], parts = [];
function look(batch, width) {
  const found = [];
  for (let i = 0; i < batch.length; i += width) {
    const x = batch[i] + batch[i + 3] * .92, y = batch[i + 1] + 7 * batch[i + 5], z = batch[i + 2] - batch[i + 4] * .92;
    const open = openWater(x, y, z);
    if (open) found.push(x, y, z, ...open, 0);
  }
  return found;
}
function publish() {
  let n = 0;
  const add = (list) => { const room = list.slice(0, most * lanes - n); data.set(room, n); n += room.length; };
  add(landmarks.flatMap(([x, y, z, white]) => {
    const open = openWater(x, y, z, 260);
    return open ? [x, y + heightAt(x, z), z, ...open, white] : [];
  }));
  for (const batch of parts) add(seen.get(batch) ?? []);
  geometry.instanceCount = n / lanes;
  painted = null;
  buffer.clearUpdateRanges();
  buffer.addUpdateRange(0, n);
  buffer.needsUpdate = true;
}
// Lamps of the tiles around, in the lanes of streets.js. One tile a frame.
export function lampPaths(batches, width) {
  if (batches) {
    parts = batches;
    left = parts.filter((batch) => !seen.has(batch));
    if (!left.length) publish();
  }
  if (seenFloods !== floods()) {
    seenFloods = floods();
    left = [...parts];
  }
  if (!left.length) return;
  const batch = left.pop();
  seen.set(batch, look(batch, width));
  if (!left.length) publish();
}

// Which part of the horizon the camera sees, and the paths in it. Only when the eye, the lamps or
// the wind have changed, and only while there is water in the picture.
let target;
const lens = new T.Camera(), water = { share: 0, reach: 0 };
let ready = false, painted = null, shot = null, shotAt = 0, moving = "", looked = -Infinity, lookedAt = "";
export function paintLampPaths(renderer, camera, lit, now) {
  const view = wakeUniforms.lampView.value;
  if (!lit || !geometry.instanceCount) { view.w = 0; painted = null; return; }
  if (!started) {
    started = true;
    const wide = compactDevice() ? 384 : 512;
    material.uniforms.texel.value = 1 / wide;
    target = new T.WebGLRenderTarget(wide, high, { depthBuffer: false, type: T.HalfFloatType });
    linkPasses(renderer, [mesh], lens, target).then(() => { ready = true; });
  }
  if (!ready) return;
  const e = camera.matrixWorld.elements, p = camera.projectionMatrix.elements, w = seaWind.value;
  const lensed = [...e, p[0], p[5]], place = [...lensed, p[8], p[9], w.x, w.y, w.z, floods()].join();
  if (place === painted) return;
  // While the camera moves on smoothly, a picture lasts a while. Once it rests, one more.
  const on = place !== moving;
  moving = place;
  if (painted && on && Math.abs(now - shotAt) < 120 && stillGood(shot, lensed)) return;
  if (place !== lookedAt && Math.abs(now - looked) > 150) {
    lookForWater(camera, 6000, water);
    looked = now;
    lookedAt = place;
  }
  if (!water.share) { view.w = 0; painted = null; return; }
  painted = place;
  shot = lensed;
  shotAt = now;
  wakeUniforms.lampEye.value.set(camera.position.x, camera.position.z);
  eye.value.copy(camera.position);
  view.set(...bearingsOf(e, p));
  const before = renderer.getRenderTarget(), clear = renderer.autoClear;
  renderer.autoClear = true;
  renderer.setRenderTarget(target);
  renderer.render(mesh, lens);
  renderer.autoClear = clear;
  renderer.setRenderTarget(before);
  wakeUniforms.lampPaths.value = target.texture;
}
