import * as T from "three";
import { veiled } from "./survey-view.js";
import { stand, leave, updateClock } from "./landmarks.js";
export { monumentMaterial } from "./monument-material.js";

const ball = new T.Sphere(), frustum = new T.Frustum(), view = new T.Matrix4();
// Sites whose full model stands, and those with a resident outline.
const modelledSites = new Set(), outlined = new Set();
let multi;
export function raise(scene, part, material, sites) {
  const geometry = new T.BufferGeometry(), { parts } = part;
  for (const [name, { array, itemSize, normalized, half }] of Object.entries(part.attributes))
    geometry.setAttribute(name, new (half ? T.Float16BufferAttribute : T.BufferAttribute)(array, itemSize, normalized));
  geometry.setIndex(new T.BufferAttribute(part.index, 1));
  geometry.boundingSphere = new T.Sphere(new T.Vector3(...part.center), part.radius);
  const mesh = new T.Mesh(geometry, material);
  mesh.name = parts.map(({ site }) => site).join();
  mesh.rotation.y = part.yaw;
  mesh.position.set(part.x, part.y, part.z);
  mesh.layers.enable(1);
  // Each monument picks its own range: a light copy beyond 420 m, mouldings
  // and figures within 260 m, solid parts alone between and for shadows. Neighbouring
  // ranges join, and whatever is left follows in a single multi-draw.
  const starts = new Int32Array(parts.length), counts = new Int32Array(parts.length);
  let runs = 0;
  mesh.clusters = { refits: 0, boxes: Float32Array.from(parts.flatMap(({ centre, radius }) => [...centre.map((v) => v - radius), ...centre.map((v) => v + radius)])) };
  mesh.onBeforeRender = (renderer, _, camera) => {
    if (part.clock) updateClock();
    frustum.setFromProjectionMatrix(view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse), camera.coordinateSystem, camera.reversedDepth);
    // Shadow and reflection cameras see solid parts only.
    const solid = camera.layers.mask === 2;
    runs = 0;
    for (let i = 0; i < parts.length; i++) {
      const { site, centre, radius, far, near, coarse } = parts[i];
      if (veiled(mesh, i)) continue;
      if (part.outline && modelledSites.has(site)) continue;
      ball.center.fromArray(centre).applyMatrix4(mesh.matrixWorld);
      ball.radius = radius;
      if (!frustum.intersectsSphere(ball)) continue;
      const e = camera.matrixWorld.elements, c = ball.center;
      const away = solid ? 0 : Math.hypot(e[12] - c.x, e[13] - c.y, e[14] - c.z);
      const range = away > 420 ? far : near, size = away > 420 ? far[1] : solid || away > 260 ? coarse : near[1];
      if (runs && starts[runs - 1] + counts[runs - 1] === range[0]) counts[runs - 1] += size;
      else { starts[runs] = range[0]; counts[runs++] = size; }
    }
    geometry.setDrawRange(starts[0], runs ? counts[0] : 0);
  };
  mesh.onAfterRender = (renderer) => {
    if (runs < 2 || renderer.missed) return;
    const gl = renderer.getContext(), size = part.index.BYTES_PER_ELEMENT, type = size > 2 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
    for (let i = 1; i < runs; i++) starts[i] *= size;
    // Asking the context itself would wait for the driver.
    multi ??= renderer.extensions.has("WEBGL_multi_draw") && renderer.extensions.get("WEBGL_multi_draw");
    if (multi) multi.multiDrawElementsWEBGL(gl.TRIANGLES, counts, 1, type, starts, 1, runs - 1);
    else for (let i = 1; i < runs; i++) gl.drawElements(gl.TRIANGLES, counts[i], type, starts[i]);
    let total = 0;
    for (let i = 1; i < runs; i++) total += counts[i];
    renderer.info.update(total, gl.TRIANGLES, 1);
  };
  for (const { id } of sites) (part.outline ? outlined : modelledSites).add(id);
  mesh.userData.first = true;
  scene.add(mesh);
  stand(sites);
  return mesh;
}
export function raze(mesh, sites) {
  mesh.removeFromParent();
  mesh.geometry.dispose();
  for (const { id } of sites) modelledSites.delete(id);
  // An outline still stands there, so surveyed walls stay away.
  leave(sites.filter(({ id }) => !outlined.has(id)));
}
