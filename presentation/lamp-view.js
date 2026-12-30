import { DynamicDrawUsage, InstancedBufferGeometry, InstancedInterleavedBuffer, InterleavedBufferAttribute, Mesh, Vector3 } from "three";
import { touchScreen } from "../device.js";
import { prefixStream } from "../gpu/stream-prefix.js";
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
  prefixStream(transforms);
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
export function lampView() {
  const planes = new Float64Array(24), eye = new Vector3(Infinity, 0, 0);
  const counts = [], dirty = [];
  let steps = new Uint8Array(0), lens = 0, was;
  // Whether anything moved since the last call. Remembers this view.
  function moved(view, batches) {
    let same = was === batches && lens === view.focal;
    for (let i = 0; i < view.frustum.planes.length; i++) {
      const { normal, constant } = view.frustum.planes[i], at = 4 * i;
      if (planes[at] !== normal.x || planes[at + 1] !== normal.y ||
          planes[at + 2] !== normal.z || planes[at + 3] !== constant) same = false;
      normal.toArray(planes, at);
      planes[at + 3] = constant;
    }
    if (!eye.equals(view.eye)) same = false;
    eye.copy(view.eye);
    lens = view.focal;
    was = batches;
    return !same;
  }
  return function place(standing, count, batches, view, fresh) {
    if (!moved(view, batches) && !fresh) return;
    if (steps.length < count) steps = new Uint8Array(standing.length / lanes);
    if (fresh) steps.fill(0);
    for (let i = 0; i < batches.length; i++) {
      counts[i] = 0;
      dirty[i] = false;
    }
    for (let n = 0, i = 0; n < count; n++, i += lanes) {
      const x = standing[i], y = standing[i + 1] + 3.6, z = standing[i + 2];
      const dx = x - eye.x, dy = y - eye.y, dz = z - eye.z;
      const away = Math.sqrt(dx * dx + dy * dy + dz * dz), radius = 6 + 0.05 * away;
      let seen = true;
      // The last two planes are the far and the near one.
      for (let k = 0; k < 16 && seen; k += 4)
        seen = planes[k] * x + planes[k + 1] * y + planes[k + 2] * z + planes[k + 3] > -radius;
      if (!seen) continue;
      const before = steps[n];
      const step = withinDetail(away, fineReach * lens, before === 1, 4) ? 1 : withinDetail(away, plainReach * lens, before === 2 || before === 1, 12) ? 2 : 3;
      steps[n] = step;
      const family = standing[i + 5] < 0.9 ? 1 : 0;
      let to = 2 * (step - 1) + family;
      while (to < batches.length && counts[to] * lanes >= batches[to].transforms.array.length) to += 2;
      if (to >= batches.length) continue;
      const array = batches[to].transforms.array, at = lanes * counts[to]++;
      // Camera motion often leaves an entire batch unchanged. After the
      // first difference just copy the rest, since we upload one range.
      for (let k = 0; k < lanes; k++) {
        if (!dirty[to] && array[at + k] === standing[i + k]) continue;
        dirty[to] = true;
        array[at + k] = standing[i + k];
      }
    }
    for (let i = 0; i < batches.length; i++) {
      // Never discard a pending write if a view changed twice before draw.
      if (dirty[i] || batches[i].mesh.geometry.instanceCount !== counts[i])
        show(batches[i], counts[i]);
    }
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
