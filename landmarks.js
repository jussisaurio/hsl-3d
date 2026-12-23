import { uploadSlot } from "./uploads.js";
import { localHour } from "./helsinki-time.js";
import { invalidateSun } from "./sunlight.js";
import { stationSites } from "./domain/landmarks.js";
import { orthoSlot } from "./ortho.js";
import { heightAt } from "./terrain.js";
import * as T from "three";
import { sampleTile, subdivisions } from "./surface.js";

// A mipmapped grain field supplies stone aggregate, weather stains and
// brushed metal variation without introducing subpixel noise.
const grains = new Uint8Array(256 * 256);
let seed = 574;
for (let i = 0; i < grains.length; i++) {
  seed = (seed * 16807) % 2147483647;
  grains[i] = seed >>> 23;
}
const grain = new T.DataTexture(grains, 256, 256, T.RedFormat);
grain.wrapS = grain.wrapT = T.RepeatWrapping;
grain.minFilter = T.LinearMipmapLinearFilter;
grain.magFilter = T.LinearFilter;
grain.generateMipmaps = true;
grain.needsUpdate = true;

export const stationHands = { value: new T.Vector4() };
export const minerals = { value: grain };
let minute = -1;
export function updateClock() {
  const now = Date.now();
  if (minute === Math.floor(now / 60000)) return;
  minute = Math.floor(now / 60000);
  const {h} = localHour(now);
  const m = minute % 60;
  const hour = ((h + m / 60) * Math.PI) / 6,
    min = (m * Math.PI) / 30;
  stationHands.value.set(
    Math.sin(hour),
    Math.cos(hour),
    Math.sin(min),
    Math.cos(min),
  );
}

// Surveyed walls give way to a model once it stands. Either can arrive
// first, and a tile can be evicted and return during a ride.
const standing = new Set(), surveys = new Set(), wanted = new Map();
function clear(geometry, { survey, clearing }) {
  const { min, max } = geometry.boundingBox, reach = 100;
  if (min.x > survey.x + reach || max.x < survey.x - reach || min.z > survey.z + reach || max.z < survey.z - reach) return;
  const { array } = geometry.index, points = geometry.attributes.position.data.array;
  const c = Math.cos(survey.yaw), s = Math.sin(survey.yaw), p = new Float64Array(9);
  let cut = false;
  for (let i = 0; i < array.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      const o = array[i + k] * 5, x = points[o] - survey.x, z = points[o + 2] - survey.z;
      p[k * 3] = c * x - s * z;
      p[k * 3 + 1] = points[o + 1];
      p[k * 3 + 2] = s * x + c * z;
    }
    if (clearing.some(([west, east, north, south, roof]) =>
      Math.min(p[0], p[3], p[6]) > west && Math.max(p[0], p[3], p[6]) < east &&
      Math.min(p[2], p[5], p[8]) > north && Math.max(p[2], p[5], p[8]) < south && !(roof && !upright(p)))) {
      array[i + 1] = array[i + 2] = array[i];
      cut = true;
    }
  }
  if (cut) geometry.index.needsUpdate = true;
}
function upright(p) {
  const ux = p[3] - p[0], uy = p[4] - p[1], uz = p[5] - p[2], vx = p[6] - p[0], vy = p[7] - p[1], vz = p[8] - p[2];
  const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
  return Math.abs(y) < 0.3 * Math.hypot(x, y, z);
}
export function claimSurvey(geometry, key) {
  surveys.add(geometry);
  if (key) wanted.set(key, (wanted.get(key) ?? 0) + 1);
  geometry.addEventListener("dispose", () => {
    surveys.delete(geometry);
    // Monuments leave with the last surveyed sheet of their tile.
    if (key && !wanted.set(key, wanted.get(key) - 1).get(key)) { wanted.delete(key); gather?.(wanted); }
  });
  for (const site of standing) clear(geometry, site);
  gather?.(wanted);
}
// The square borrows its paving colours from the aerial survey.
let aerialSlot, stationMaterial, gather;
export function landmarkPhoto(aerial = orthoSlot()) {
  aerialSlot = aerial;
  if (stationMaterial) stationMaterial.uniforms.aerial = aerial;
}
const ball = new T.Sphere(), frustum = new T.Frustum(), view = new T.Matrix4();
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
  // and figures up close, solid parts alone for shadows. Neighbouring
  // ranges join, and whatever is left follows in a single multi-draw.
  const starts = new Int32Array(parts.length), counts = new Int32Array(parts.length);
  let runs = 0;
  mesh.onBeforeRender = (renderer, _, camera) => {
    if (part.clock) updateClock();
    frustum.setFromProjectionMatrix(view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse), camera.coordinateSystem, camera.reversedDepth);
    // Shadow and reflection cameras see solid parts only.
    const solid = camera.layers.mask === 2;
    runs = 0;
    for (const { centre, radius, far, near, coarse } of parts) {
      ball.center.fromArray(centre).applyMatrix4(mesh.matrixWorld);
      ball.radius = radius;
      if (!frustum.intersectsSphere(ball)) continue;
      const e = camera.matrixWorld.elements, c = ball.center;
      const range = solid ? near : Math.hypot(e[12] - c.x, e[13] - c.y, e[14] - c.z) > 420 ? far : near;
      const size = solid ? coarse : range[1];
      if (runs && starts[runs - 1] + counts[runs - 1] === range[0]) counts[runs - 1] += size;
      else { starts[runs] = range[0]; counts[runs++] = size; }
    }
    geometry.setDrawRange(starts[0], runs ? counts[0] : 0);
  };
  mesh.onAfterRender = (renderer) => {
    if (runs < 2) return;
    const gl = renderer.getContext(), size = part.index.BYTES_PER_ELEMENT, type = size > 2 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
    for (let i = 1; i < runs; i++) starts[i] *= size;
    multi ??= gl.getExtension("WEBGL_multi_draw") ?? false;
    if (multi) multi.multiDrawElementsWEBGL(gl.TRIANGLES, counts, 1, type, starts, 1, runs - 1);
    else for (let i = 1; i < runs; i++) gl.drawElements(gl.TRIANGLES, counts[i], type, starts[i]);
  };
  scene.add(mesh);
  for (const site of sites) {
    standing.add(site);
    for (const survey of surveys) clear(survey, site);
  }
  invalidateSun();
  return mesh;
}
export function raze(mesh, sites) {
  mesh.removeFromParent();
  mesh.geometry.dispose();
  for (const site of sites) standing.delete(site);
}
function finishTexture(data) {
  // The uniform-array variant changed clock tower shading on Apple GPUs.
  const finishes = new T.DataTexture(data, data.length / 4, 1, T.RGBAFormat, T.FloatType);
  finishes.needsUpdate = true;
  return { value: finishes };
}

export async function landmarks(scene, generate) {
  const grid = sampleTile(0, 0, heightAt, new Float64Array((subdivisions + 1) ** 2));
  const shader = import("./monument-material.js");
  const { mesh, finishes } = (await generate?.(grid)) ??
    (await import("./landmark-meshes.js")).landmarkMeshes(grid);
  const { monumentMaterial } = await shader;
  await uploadSlot(32);
  const shared = { aerial: aerialSlot ?? orthoSlot(), grain: minerals, hands: stationHands };
  stationMaterial = monumentMaterial({ ...shared, landmarkFinishes: finishTexture(finishes.palette) });
  raise(scene, mesh, stationMaterial, stationSites);
  performance.mark("hsl-landmarks");
  // Other monuments follow their tiles once the opening has settled.
  if (typeof Worker === "function") setTimeout(() => import("./monuments.js").then((m) => {
    gather = m.gatherMonuments(scene, stationMaterial, finishes);
    gather(wanted);
  }).catch((error) => console.warn("Monuments unavailable", error)), 1200);
}
