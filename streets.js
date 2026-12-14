import { relight } from "./street-irradiance.js";
import { displayMaterial } from "./optics.js";
import { heightAt } from "./terrain.js";
import { daylight } from "./lighting.js";
import * as T from "three";
const props = new Map(),
  obj = new T.Object3D(),
  color = new T.Color();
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
  const batch = [];
  for (let i = 0; i < pts.length; i += 3)
    batch.push([a * 1216 + pts[i], b * 1216 + pts[i + 1], pts[i + 2] / 100]);
  props.set(key, { batch, x: (a + 0.5) * 1216, z: (b + 0.5) * 1216 });
}
let prevX = Infinity,
  prevZ = Infinity,
  range = 0,
  previousDay = false;
export function updateStreet(x, z, dist, quality, height) {
  glow.visible = !daylight.value;
  glow.material.uniforms.scale.value = height * 11;
  const radius = quality < 0.78 ? 470 : dist < 820 ? 870 : 1480;
  if (
    Math.hypot(x - prevX, z - prevZ) < 85 &&
    radius === range &&
    previousDay === daylight.value
  )
    return;
  previousDay = daylight.value;
  prevX = x;
  prevZ = z;
  range = radius;
  let n = 0,
    m = 0;
  let base = 0;
  function part(a, y, b, w, h, d, c, rot = 0) {
    if (n >= 24000) return;
    obj.position.set(a, base + y, b);
    obj.rotation.y = rot;
    obj.scale.set(w, h, d);
    obj.updateMatrix();
    objects.setMatrixAt(n, obj.matrix);
    objects.setColorAt(n++, color.set(c));
  }
  for (const tile of props.values()) {
    if (
      Math.abs(tile.x - x) > radius + 624 ||
      Math.abs(tile.z - z) > radius + 624
    )
      continue;
    const batch = tile.batch;
    for (let [a, b, r] of batch) {
      const d = (a - x) ** 2 + (b - z) ** 2;
      if (d > radius * radius || m >= 6000) continue;
      const dx = Math.cos(r),
        dz = -Math.sin(r);
      const u = a + dx * 0.92,
        v = b + dz * 0.92;
      base = heightAt(a, b);
      bulbs.setXYZ(m++, u, base + 6.99, v);
      if (d > 660 ** 2) continue;
      const steel = daylight.value ? "#939ca0" : "#596175";
      part(a, 3.56, b, 0.118, 7.12, 0.118, steel, r);
      part(
        u,
        7.12,
        v,
        0.78,
        0.135,
        0.36,
        daylight.value ? "#555e62" : "#947758",
        r,
      );
      if (d < 375 ** 2) {
        part(
          a,
          0.37,
          b,
          0.21,
          0.74,
          0.21,
          daylight.value ? "#687173" : "#404758",
          r,
        );
        part(a + dx * 0.33, 7.09, b + dz * 0.33, 0.66, 0.086, 0.086, steel, r);
        part(
          u,
          7.025,
          v,
          0.67,
          0.066,
          0.296,
          daylight.value ? "#c5ced4" : "#ffe6b2",
          r,
        );
      }
    }
  }
  if (!daylight.value) relight(x, z, bulbs.array, m);
  lights.setDrawRange(0, m);
  updatePrefix(bulbs, m);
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
