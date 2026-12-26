import { DynamicDrawUsage, InstancedBufferGeometry, InstancedInterleavedBuffer, InterleavedBufferAttribute, Mesh, Sphere } from "three";
import { touchScreen } from "../device.js";
import { skipInMirrors } from "../mirror-cull.js";
import { withinDetail } from "../domain/fleet-detail.js";

// Place, direction and height scale of a street lamp.
export const lanes = 6;
export const classic = 0.77;
// A pole of 12 cm is a seventh of a pixel wide on a phone from 600 m up. By night the
// light of the lamp is a point of its own and stays.
export const polesShow = (above, focal, touch = touchScreen) => !touch || .118 * focal > .15 * above;
export function lampBatch(material, capacity) {
  const geometry = new InstancedBufferGeometry();
  const transforms = new InstancedInterleavedBuffer(new Float32Array(capacity * lanes), lanes).setUsage(DynamicDrawUsage);
  geometry.setAttribute("anchor", new InterleavedBufferAttribute(transforms, 3, 0));
  geometry.setAttribute("yaw", new InterleavedBufferAttribute(transforms, 3, 3));
  geometry.instanceCount = 0;
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.visible = false;
  skipInMirrors(mesh);
  return { mesh, transforms };
}

// The finer models end where their edges are a third of a pixel off, and where
// the column is as wide as a pixel. In shares of the lens, whose pixels a radian
// are 1,300 on a large screen.
const fineReach = 0.036, plainReach = 0.13;
// Gives every lamp in the view to the batch that suits its size on the screen.
// The scenery of a moving map is drawn a little wider than the view and stays
// for two more pictures, so the edge of the view is taken generously.
const bounds = new Sphere();
export function lampView() {
  const planes = new Float64Array(24), eye = [Infinity, 0, 0];
  let steps = new Uint8Array(0), lens = 0, was;
  // Whether anything moved since the last call. Remembers this view.
  function moved(view, batches) {
    let same = was === batches && lens === view.focal;
    view.frustum.planes.forEach(({ normal: { x, y, z }, constant }, i) => [x, y, z, constant].forEach((v, k) => {
      if (planes[4 * i + k] !== v) same = false;
      planes[4 * i + k] = v;
    }));
    [view.eye.x, view.eye.y, view.eye.z].forEach((v, k) => { if (eye[k] !== v) same = false; eye[k] = v; });
    lens = view.focal;
    was = batches;
    return !same;
  }
  return function place(standing, count, batches, view, fresh) {
    if (!moved(view, batches) && !fresh) return;
    if (steps.length < count) steps = new Uint8Array(standing.length / lanes);
    if (fresh) steps.fill(0);
    const counts = batches.map(() => 0), { frustum: { planes: sides } } = view;
    for (let n = 0, i = 0; n < count; n++, i += lanes) {
      const { x, y, z } = bounds.center.set(standing[i], standing[i + 1] + 3.6, standing[i + 2]);
      const away = Math.hypot(x - eye[0], y - eye[1], z - eye[2]), radius = 6 + 0.05 * away;
      let seen = true;
      // The last two planes are the far and the near one.
      for (let k = 0; k < 4 && seen; k++) seen = sides[k].distanceToPoint(bounds.center) > -radius;
      if (!seen) continue;
      const before = steps[n];
      const step = withinDetail(away, fineReach * lens, before === 1, 4) ? 1 : withinDetail(away, plainReach * lens, before === 2 || before === 1, 12) ? 2 : 3;
      steps[n] = step;
      const family = standing[i + 5] < 0.9 ? 1 : 0;
      let to = 2 * (step - 1) + family;
      while (to < batches.length && counts[to] * lanes >= batches[to].transforms.array.length) to += 2;
      if (to >= batches.length) continue;
      const array = batches[to].transforms.array, at = lanes * counts[to]++;
      for (let k = 0; k < lanes; k++) array[at + k] = standing[i + k];
    }
    batches.forEach((batch, i) => show(batch, counts[i]));
  };
}
export function show({ mesh, transforms }, count) {
  mesh.geometry.instanceCount = count;
  mesh.visible = count > 0;
  transforms.clearUpdateRanges();
  if (!count) return;
  transforms.addUpdateRange(0, count * lanes);
  transforms.needsUpdate = true;
}
