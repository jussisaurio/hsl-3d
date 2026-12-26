import * as T from "three";
import { touchScreen } from "./device.js";
import { veiled } from "./survey-view.js";
import { stand, leave, updateClock } from "./landmarks.js";
import { invalidateSun } from "./sunlight.js";
import { cardOnly } from "./presentation/card-only.js";
import { castersOf } from "./presentation/mesh-bounds.js";
export { monumentMaterial } from "./monument-material.js";

// Beyond fullRange a light copy stands in, and farther on one with fewer triangles, as long
// as its surface is at most 0.7 pixels off, or 1.4 of the finer ones of a phone.
export function farRange({ far, stages = [] }, pixel, share = touchScreen ? 1.4 : .7) {
  let range = far;
  for (const stage of stages) if (stage.off <= share * pixel) ({ range } = stage);
  return range;
}
const port = new T.Vector4();
const ball = new T.Sphere(), frustum = new T.Frustum(), view = new T.Matrix4();
// Sites whose model stands, those with a resident outline, and those whose full
// form is on the card. Without it the light copy is drawn from close by too.
const modelledSites = new Set(), outlined = new Set(), fullSites = new Set();
// Up to here the full form is drawn.
export const fullRange = 420;
export function raise(scene, part, material, sites) {
  // The functions below live as long as the mesh and must not hold on to `part`,
  // which has all the arrays.
  const geometry = new T.BufferGeometry(), { parts, clock, outline, full } = part, size = part.index.BYTES_PER_ELEMENT;
  for (const [name, { array, itemSize, normalized, half }] of Object.entries(part.attributes))
    geometry.setAttribute(name, new (half ? T.Float16BufferAttribute : T.BufferAttribute)(array, itemSize, normalized));
  geometry.setIndex(new T.BufferAttribute(part.index, 1));
  geometry.boundingSphere = new T.Sphere(new T.Vector3(...part.center), part.radius);
  cardOnly(geometry);
  const mesh = new T.Mesh(geometry, material);
  mesh.name = parts.map(({ site }) => site).join();
  mesh.rotation.y = part.yaw;
  mesh.position.set(part.x, part.y, part.z);
  mesh.layers.enable(1);
  // Each monument picks its own range: a light copy beyond fullRange, mouldings
  // and figures within 260 m, solid parts alone between and for shadows. Neighbouring
  // ranges join, and whatever is left follows in a single multi-draw.
  const starts = new Int32Array(parts.length), counts = new Int32Array(parts.length);
  let runs = 0;
  mesh.clusters = { refits: 0, boxes: Float32Array.from(parts.flatMap(({ centre, radius }) => [...centre.map((v) => v - radius), ...centre.map((v) => v + radius)])) };
  if (clock) mesh.userData.tick = updateClock;
  mesh.onBeforeRender = (renderer, _, camera) => {
    if (clock) updateClock();
    frustum.setFromProjectionMatrix(view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse), camera.coordinateSystem, camera.reversedDepth);
    // Shadow and reflection cameras see solid parts only.
    const solid = camera.layers.mask === 2;
    // Metres that a pixel covers one metre away.
    const pixel = 2 / (renderer.getCurrentViewport(port).w * camera.projectionMatrix.elements[5]);
    runs = 0;
    for (let i = 0; i < parts.length; i++) {
      const { site, centre, radius, near, coarse } = parts[i];
      if (veiled(mesh, i)) continue;
      if (outline && modelledSites.has(site)) continue;
      ball.center.fromArray(centre).applyMatrix4(mesh.matrixWorld);
      ball.radius = radius;
      if (!frustum.intersectsSphere(ball)) continue;
      const e = camera.matrixWorld.elements, c = ball.center;
      const away = solid ? 0 : Math.hypot(e[12] - c.x, e[13] - c.y, e[14] - c.z);
      const close = away <= fullRange;
      if (full ? !close : close && !outline && fullSites.has(site)) continue;
      const range = !close ? farRange(parts[i], pixel * (away - radius)) : near, size = !close ? range[1] : solid || away > 260 ? coarse : near[1];
      if (runs && starts[runs - 1] + counts[runs - 1] === range[0]) counts[runs - 1] += size;
      else { starts[runs] = range[0]; counts[runs++] = size; }
    }
    geometry.setDrawRange(starts[0], runs ? counts[0] : 0);
  };
  mesh.onAfterRender = (renderer) => {
    if (runs < 2 || renderer.missed) return;
    const gl = renderer.getContext(), type = size > 2 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
    for (let i = 1; i < runs; i++) starts[i] *= size;
    renderer.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(gl.TRIANGLES, counts, 1, type, starts, 1, runs - 1);
    let total = 0;
    for (let i = 1; i < runs; i++) total += counts[i];
    renderer.info.update(total, gl.TRIANGLES, 1);
  };
  scene.add(mesh);
  for (const { id } of sites) (full ? fullSites : outline ? outlined : modelledSites).add(id);
  // Its shadow was that of the light copy. The light of the city is too coarse to tell.
  const area = castersOf(mesh);
  if (full) { invalidateSun(true, area); return mesh; }
  stand(sites, area);
  return mesh;
}
export function razeFull(mesh, site) {
  mesh.removeFromParent();
  mesh.geometry.dispose();
  fullSites.delete(site.id);
}
export function raze(mesh, sites) {
  mesh.removeFromParent();
  mesh.geometry.dispose();
  for (const { id } of sites) modelledSites.delete(id);
  // An outline still stands there, so surveyed walls stay away.
  leave(sites.filter(({ id }) => !outlined.has(id)));
}
