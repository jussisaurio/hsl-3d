import { lampUniforms, relight } from "./street-irradiance.js";
import { displayMaterial } from "./optics.js";
import { heightAt } from "./terrain.js";
import { daylight } from "./lighting.js";
import * as T from "three";
const props = new Map(),
  color = new T.Color();
const palettes = [
  ["#596175", "#947758", "#404758", "#ffe6b2"],
  ["#939ca0", "#555e62", "#687173", "#c5ced4"],
].map(row => row.map(hex => new T.Color(hex)));
const box = new T.BoxGeometry();
const tones = [];
for (let i = 0; i < 24; i++) {
  const n = box.attributes.normal;
  const k = 0.48 + 0.42 * n.getY(i) + 0.19 * n.getX(i);
  tones.push(k, k, k);
}
box.setAttribute("color", new T.Float32BufferAttribute(tones, 3));
const objects = new T.InstancedMesh(
  box,
  displayMaterial({ vertexColors: true }),
  24000,
);
objects.frustumCulled = false;
objects.count = 0;
objects.visible = false;
const lights = new T.BufferGeometry();
const glow = new T.Points(
  lights,
  new T.ShaderMaterial({
    uniforms: { scale: { value: 1 } },
    vertexShader: `
 uniform float scale;
 void main(){
 vec4 v=modelViewMatrix*vec4(position,1.);
 gl_Position=projectionMatrix*v;
 gl_PointSize=clamp(scale/max(1.,-v.z),2.,48.);
 }`,
    fragmentShader: `
 void main(){
 float r=length(gl_PointCoord-.5)*2.;
 float strength=.13*pow(max(0.,1.-r),2.)+.82*exp(-20.*r);
 gl_FragColor=vec4(vec3(1.,.61,.23)*strength,1.);
 }`,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  }),
);
glow.frustumCulled = false;
const bulbs = new T.BufferAttribute(new Float32Array(18000), 3);
lights.setAttribute("position", bulbs);
lights.setDrawRange(0, 0);
export function prepareStreet(link) {
  // Avoid compiling a colourless variant for the empty opening scene.
  if (objects.instanceColor) return;
  objects.setColorAt(0, color);
  objects.visible = true;
  link(objects);
}
export function streetLights(scene) {
  scene.add(objects, glow);
}
export function setLamps(key, a, b, pts) {
  // Distant tile arrivals must not rebuild every street light near the camera.
  const old = props.get(key);
  const dx = Math.max(0, Math.abs(prevX - (old?.x ?? (a + 0.5) * 1216)) - 608);
  const dz = Math.max(0, Math.abs(prevZ - (old?.z ?? (b + 0.5) * 1216)) - 608);
  if (dx * dx + dz * dz <= (range + 100) ** 2) prevX = Infinity;
  if (!pts) {
    props.delete(key);
    return;
  }
  props.set(key, { batch: pts, x: (a + 0.5) * 1216, z: (b + 0.5) * 1216 });
}
let prevX = Infinity,
  prevZ = Infinity,
  range = 0,
  previousDay = false,
  fieldPending = false;
function updateField(eye) {
  // The light texture extends 192 m either side of the snapped focus.
  // Its shader fades to zero 96 m from the eye. Allow another 96 m
  // for snapping and prewarm before any samples can contribute.
  if (eye && (Math.abs(eye.x - prevX) > 384 || Math.abs(eye.z - prevZ) > 384)) {
    lampUniforms.lampCorner.value.set(1e6, 1e6);
    fieldPending = true;
    return;
  }
  relight(prevX, prevZ, bulbs.array, lights.drawRange.count);
  fieldPending = false;
}
export function updateStreet(x, z, dist, quality, height, eye) {
  const night = !daylight.value;
  glow.visible = night;
  glow.material.uniforms.scale.value = height * 11;
  const radius = quality < 0.78 ? 470 : dist < 820 ? 870 : 1480;
  if (
    Math.hypot(x - prevX, z - prevZ) < 85 &&
    radius === range &&
    previousDay === daylight.value
  ) {
    // A zoom or orbit can bring the camera back without moving focus.
    if (fieldPending) updateField(eye);
    return;
  }
  previousDay = daylight.value;
  prevX = x;
  prevZ = z;
  range = radius;
  let n = 0,
    m = 0;
  const [steel, casing, foot, lens] = palettes[daylight.value ? 1 : 0];
  const matrices = objects.instanceMatrix.array;
  let base, cos, sin;
  function part(a, y, b, w, h, d, c) {
    if (n >= 24000) return;
    // Every component shares the pole's yaw. The remaining elements of
    // the identity matrices never change for a Y rotation with scale.
    const i = n * 16;
    matrices[i] = cos * w;
    matrices[i + 2] = -sin * w;
    matrices[i + 5] = h;
    matrices[i + 8] = sin * d;
    matrices[i + 10] = cos * d;
    matrices[i + 12] = a;
    matrices[i + 13] = base + y;
    matrices[i + 14] = b;
    objects.setColorAt(n++, c);
  }
  for (const tile of props.values()) {
    if (
      Math.abs(tile.x - x) > radius + 624 ||
      Math.abs(tile.z - z) > radius + 624
    )
      continue;
    const batch = tile.batch;
    const left = tile.x - 608, top = tile.z - 608;
    for (let i = 0; i < batch.length; i += 3) {
      const a = left + batch[i], b = top + batch[i + 1], r = batch[i + 2] / 100;
      const d = (a - x) ** 2 + (b - z) ** 2;
      if (d > radius * radius || m >= 6000) continue;
      // Keep the 6000-lamp selection identical across lighting changes.
      // During the day only solid hardware inside 660 m contributes.
      m++;
      if (!night && d > 660 ** 2) continue;
      const dx = Math.cos(r),
        dz = -Math.sin(r);
      const u = a + dx * 0.92,
        v = b + dz * 0.92;
      base = heightAt(a, b);
      if (night) bulbs.setXYZ(m - 1, u, base + 6.99, v);
      if (d > 660 ** 2) continue;
      const q = Math.sin(r * 0.5);
      cos = 1 - 2 * q * q;
      sin = 2 * q * Math.cos(r * 0.5);
      part(a, 3.56, b, 0.118, 7.12, 0.118, steel);
      part(u, 7.12, v, 0.78, 0.135, 0.36, casing);
      if (d < 375 ** 2) {
        part(a, 0.37, b, 0.21, 0.74, 0.21, foot);
        part(a + dx * 0.33, 7.09, b + dz * 0.33, 0.66, 0.086, 0.086, steel);
        part(u, 7.025, v, 0.67, 0.066, 0.296, lens);
      }
    }
  }
  lights.setDrawRange(0, night ? m : 0);
  fieldPending = false;
  if (night) {
    updateField(eye);
    updatePrefix(bulbs, m);
  }
  objects.count = n;
  objects.visible = n > 0;
  updatePrefix(objects.instanceMatrix, n);
  if (objects.instanceColor) updatePrefix(objects.instanceColor, n);
}

function updatePrefix(attribute, count) {
  attribute.clearUpdateRanges();
  if (!count) return;
  attribute.addUpdateRange(0, count * attribute.itemSize);
  attribute.needsUpdate = true;
}
