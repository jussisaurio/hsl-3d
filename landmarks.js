import { localHour } from "./helsinki-time.js";
import { invalidateSun } from "./sunlight.js";
import * as T from "three";
import { surveyClusterIndices } from "./survey-bounds.js";
import { clearings } from "./domain/monuments.js";
import { cardOnly } from "./presentation/card-only.js";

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
// A survey keeps its arrays on the page only as long as a model may still come.
const standing = new Set(), surveys = new Map(), blocks = new Set();
// How many surveyed sheets each block has whose landmarks are asked for.
const wanted = new Map();
const placeOf = ({ survey: { x, z } }) => x + "," + z;
// The farthest corner of any clearing, so most triangles leave early.
function reachOver({ boundingBox: { min, max } }, { survey, clearing }) {
  const reach = Math.max(0, ...clearing.map(([a, b, c, d]) => Math.hypot(Math.max(-a, b), Math.max(-c, d))));
  return reach && min.x <= survey.x + reach && max.x >= survey.x - reach && min.z <= survey.z + reach && max.z >= survey.z - reach ? reach : 0;
}
function give(geometry, site) {
  const state = surveys.get(geometry);
  clear(geometry, site, state.boxes);
  state.coming.delete(placeOf(site));
  if (state.coming.size) return;
  surveys.delete(geometry);
  state.release();
}
function clear(geometry, { survey, clearing }, boxes) {
  const reach = reachOver(geometry, { survey, clearing });
  if (!reach) return;
  const { array } = geometry.index, points = geometry.attributes.position.array;
  const c = Math.cos(survey.yaw), s = Math.sin(survey.yaw), p = new Float64Array(9);
  let cut = false;
  // The drawing already has padded bounds for groups of 32 triangles. A
  // clearing only collapses triangles onto one of their own corners, so those
  // bounds stay conservative when the next landmark arrives on the same sheet.
  const west = survey.x - reach, east = survey.x + reach, north = survey.z - reach, south = survey.z + reach;
  for (let start = 0, box = 0; start < array.length; start += surveyClusterIndices, box += 6) {
    if (boxes && (boxes[box] > east || boxes[box + 3] < west || boxes[box + 2] > south || boxes[box + 5] < north)) continue;
    const end = Math.min(start + surveyClusterIndices, array.length);
    for (let i = start; i < end; i += 3) {
      const first = array[i] * 3;
      if (points[first] < west || points[first] > east || points[first + 2] < north || points[first + 2] > south) continue;
      for (let k = 0; k < 3; k++) {
        const o = array[i + k] * 3, x = points[o] - survey.x, z = points[o + 2] - survey.z;
        p[k * 3] = c * x - s * z;
        p[k * 3 + 1] = points[o + 1];
        p[k * 3 + 2] = s * x + c * z;
      }
      const left = Math.min(p[0], p[3], p[6]), right = Math.max(p[0], p[3], p[6]);
      const top = Math.min(p[2], p[5], p[8]), bottom = Math.max(p[2], p[5], p[8]);
      for (let j = 0; j < clearing.length; j++) {
        const r = clearing[j];
        if (left > r[0] && right < r[1] && top > r[2] && bottom < r[3] && (!r[4] || upright(p))) {
          array[i + 1] = array[i + 2] = array[i];
          cut = true;
          break;
        }
      }
    }
  }
  if (cut) geometry.index.needsUpdate = true;
}
function upright(p) {
  const ux = p[3] - p[0], uy = p[4] - p[1], uz = p[5] - p[2], vx = p[6] - p[0], vy = p[7] - p[1], vz = p[8] - p[2];
  const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
  return Math.abs(y) < 0.3 * Math.hypot(x, y, z);
}
export function claimSurvey(geometry, key, boxes) {
  const coming = new Set(clearings.filter((site) => reachOver(geometry, site)).map(placeOf));
  const release = cardOnly(geometry, true);
  if (coming.size) surveys.set(geometry, { coming, release, boxes });
  else release();
  if (key) wanted.set(key, (wanted.get(key) ?? 0) + 1);
  geometry.addEventListener("dispose", () => {
    surveys.delete(geometry);
    // Monuments leave with the last surveyed sheet of their tile.
    if (key && !wanted.set(key, wanted.get(key) - 1).get(key)) { if (!blocks.has(key)) wanted.delete(key); gather?.(wanted); }
  });
  for (const site of standing) if (surveys.has(geometry)) give(geometry, site);
  gather?.(wanted);
}
// A block that stands brings its landmarks, also while its surveyed houses are late or
// never come. Zero sheets keep back the models that only dress such a house.
export function landmarksOf(key, here) {
  if (here) blocks.add(key); else blocks.delete(key);
  if (here && !wanted.has(key)) wanted.set(key, 0);
  if (!here && !wanted.get(key)) wanted.delete(key);
  gather?.(wanted);
}
let gather;
// In every picture: whose full form is worth its memory.
export const landmarksFrom = (eye) => gather?.approach(eye);
// A flight begins that ends with the eye there.
export const landmarksAt = (eye) => gather?.heads(eye);
export const landmarksComing = () => !!gather?.coming();
// `area` is the box of the models. Houses that give way to them add theirs.
export function stand(sites, area) {
  for (const site of sites) {
    standing.add(site);
    for (const survey of [...surveys.keys()]) {
      const reach = reachOver(survey, site), { x, z } = site.survey, { min, max } = survey.boundingBox;
      if (reach) area?.union(new T.Box3(new T.Vector3(x - reach, min.y, z - reach), new T.Vector3(x + reach, max.y, z + reach)));
      give(survey, site);
    }
  }
  invalidateSun(false, area);
}
export const leave = (sites) => sites.forEach((site) => standing.delete(site));
// The uniform-array variant changed clock tower shading on Apple GPUs.
function finishTexture(data) {
  const finishes = new T.DataTexture(data, data.length / 4, 1, T.RGBAFormat, T.FloatType);
  finishes.needsUpdate = true;
  return { value: finishes };
}
export const landmarkUniforms = (palette) =>
  ({ grain: minerals, hands: stationHands, landmarkFinishes: finishTexture(palette) });

// The landmarks show their outlines at once. Their models follow with their
// tiles, after `opened`.
export async function landmarks(scene, opened) {
  const [{ monumentMaterial }, { gatherMonuments }] = await Promise.all([import("./monument-draw.js"), import("./monuments.js")]);
  gather = gatherMonuments(scene, monumentMaterial(landmarkUniforms(new Float32Array(256 * 4))), opened);
  gather(wanted);
}
