import * as T from "three";
import { drawOrder } from "./domain/draw-order.js";
import { floods, roofOver, wetAt } from "./water-view.js";
import { seaWind } from "./sea-wind.js";
import { heightAt } from "./terrain.js";
import { invalidateReflection } from "./reflection.js";

// The path of light that a lamp lays on the waves. In the small picture that
// the sea mirrors a far lamp is thinner than a pixel, so its path is drawn
// there whole: narrow at the far shore, wider and weaker towards the viewer.
// The waves of the sea shader break it up. Only lamps that nothing hides from
// the water have one, and nothing of this is drawn by day.
const most = 1600, lanes = 7, reach = 150, step = 10, compass = 12;
const data = new Float32Array(most * lanes);
const buffer = new T.InstancedInterleavedBuffer(data, lanes);
buffer.setUsage(T.DynamicDrawUsage);
const geometry = new T.InstancedBufferGeometry();
geometry.setAttribute("position", new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0], 3));
geometry.setIndex([0, 1, 2, 2, 1, 3]);
geometry.setAttribute("head", new T.InterleavedBufferAttribute(buffer, 3, 0));
geometry.setAttribute("shore", new T.InterleavedBufferAttribute(buffer, 4, 3));
geometry.instanceCount = 0;
const material = new T.ShaderMaterial({
  uniforms: { seaWind },
  vertexShader: `
 uniform vec4 seaWind;
 attribute vec3 head;
 attribute vec4 shore;
 varying vec3 glow;
 varying vec2 at;
 void main(){
 vec2 to=cameraPosition.xz-head.xz;
 float away=max(1.,length(to)),spread=.24*sqrt(max(.12,seaWind.z));
 to/=away;
 // A lamp on a pier has water on both sides, one on a quay only before it.
 float open=smoothstep(.15,.65,dot(to,shore.xy)+1.-length(shore.xy))*abs(shore.z);
 // Seen steeply, water gives back less than at a glance and from all around.
 float steep=smoothstep(.06,.42,abs(cameraPosition.y)/away);
 open*=1.-.45*steep;
 at=vec2(position.x,position.y*2.4*spread);
 float wide=.005+.06*at.y+.022*steep;
 vec3 p=head+vec3(-to.y,0.,to.x)*(position.x*wide*away);
 p.y+=(at.y-.004)*away;
 at.y/=spread;
 // White light keeps a trace of warmth: the sea takes blue for snow on a roof.
 glow=(shore.w>0.?vec3(1.,.96,.89):vec3(1.,.69,.36))*(open*min(.95,19./sqrt(away))*lampMix);
 gl_Position=open>.01&&away>14.?projectionMatrix*viewMatrix*vec4(p,1.):vec4(2.,2.,2.,1.);
 // The mirror picture ends behind the first houses, some lamps stand further.
 gl_Position.z=min(gl_Position.z,.9999*gl_Position.w);
 }`,
  fragmentShader: `
 varying vec3 glow;
 varying vec2 at;
 void main(){
 gl_FragColor=vec4(glow*exp(-.5*at.y*at.y-3.*at.x*at.x)/(1.+.6*at.y),0.);
 }`,
  transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
  // The brightest wins: a row of lamps seen from its end is no searchlight.
  blending: T.CustomBlending, blendEquation: T.MaxEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor,
});
const mesh = new T.Mesh(geometry, material);
mesh.frustumCulled = false;
mesh.layers.set(2);
mesh.renderOrder = drawOrder.lampPaths;

// Where water lies open before a light, as a mean direction, and how near.
export function openWater(x, y, z, far = reach) {
  let sumX = 0, sumZ = 0, count = 0, near = 0;
  for (let i = 0; i < compass; i++) {
    const a = i * 2 * Math.PI / compass, dx = Math.cos(a), dz = Math.sin(a);
    for (let t = step; t <= far; t += step) {
      const u = x + dx * t, v = z + dz * t;
      if (wetAt(u, v)) {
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
let scene, seenFloods, left = [], parts = [];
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
  mesh.visible = n > 0;
  buffer.clearUpdateRanges();
  buffer.addUpdateRange(0, n);
  buffer.needsUpdate = true;
}
// Lamps of the tiles around, in the lanes of streets.js. One tile a frame.
export function lampPaths(layer, batches, width) {
  if (!scene) {
    (scene = layer).add(mesh);
    // Its program links beside the frame loop, like those of the banks.
    invalidateReflection();
  }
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
