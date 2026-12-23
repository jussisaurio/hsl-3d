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
  // The farthest corner of any clearing, so most triangles leave early.
  const { min, max } = geometry.boundingBox, reach = Math.max(0, ...clearing.map(([a, b, c, d]) => Math.hypot(Math.max(-a, b), Math.max(-c, d))));
  if (min.x > survey.x + reach || max.x < survey.x - reach || min.z > survey.z + reach || max.z < survey.z - reach) return;
  const { array } = geometry.index, points = geometry.attributes.position.data.array;
  const c = Math.cos(survey.yaw), s = Math.sin(survey.yaw), p = new Float64Array(9);
  let cut = false;
  for (let i = 0; i < array.length; i += 3) {
    const first = array[i] * 5;
    if (Math.hypot(points[first] - survey.x, points[first + 2] - survey.z) > reach) continue;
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
export function stand(sites) {
  for (const site of sites) {
    standing.add(site);
    for (const survey of surveys) clear(survey, site);
  }
  invalidateSun();
}
export const leave = (sites) => sites.forEach((site) => standing.delete(site));
function finishTexture(data) {
  // The uniform-array variant changed clock tower shading on Apple GPUs.
  const finishes = new T.DataTexture(data, data.length / 4, 1, T.RGBAFormat, T.FloatType);
  finishes.needsUpdate = true;
  return { value: finishes };
}

export async function landmarks(scene, generate) {
  const grid = sampleTile(0, 0, heightAt, new Float64Array((subdivisions + 1) ** 2));
  const drawing = import("./monument-draw.js");
  const { mesh, finishes } = (await generate?.(grid)) ??
    (await import("./landmark-meshes.js")).landmarkMeshes(grid);
  const { monumentMaterial, raise } = await drawing;
  await uploadSlot(32);
  const shared = { aerial: aerialSlot ?? orthoSlot(), grain: minerals, hands: stationHands };
  stationMaterial = monumentMaterial({ ...shared, landmarkFinishes: finishTexture(finishes.palette) });
  raise(scene, mesh, stationMaterial, stationSites);
  performance.mark("hsl-landmarks");
  // The other monuments show their outlines at once and follow in full
  // with their tiles.
  if (typeof Worker === "function") import("./monuments.js").then((m) => {
    gather = m.gatherMonuments(scene, stationMaterial, finishes);
    gather(wanted);
  }).catch((error) => console.warn("Monuments unavailable", error));
}
