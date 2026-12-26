import { partsOnly, pictureOnly } from "./card-only.js";
import { makeSmaller } from "./smaller-pictures.js";
import { Mesh, Texture, Sphere, Vector3 } from "three";
import { tileSize } from "../domain/grid.js";
import { groundPixel } from "../domain/ground-pixel.js";
import { regionPixels, regionSheets, regionSpan } from "../domain/region-grid.js";
import { terrainMesh } from "../terrain-mesh.js";
import { clipRelief } from "../relief-view.js";
import { surveyBounds } from "../survey-bounds.js";
import { clipSurvey, veil } from "../survey-view.js";
import { flatRegion, flatSteps, mapRegion, previewLines } from "../opening-region.js";
import { regionSteps, regionGrid, terrainPending } from "../terrain.js";
import { takeBoot } from "../boot-assets.js";
import { decodeTexture } from "../decode-map.js";
import { uploadSlot } from "../uploads.js";

const retryDelay = 15000;

// Where the haze of look.js has swallowed the ground, seen from a camera at
// this height. Up to there every patch has to stand, or the view has a hole.
export const hazeEnd = (height) => Math.max(9400, 2 * height);
// How far the nearest edge of a patch is.
export const edgeRange = ({ dx, dz }, x, z) => Math.hypot(
  Math.max(dx * tileSize - x, 0, x - dx * tileSize - regionSpan),
  Math.max(dz * tileSize - z, 0, z - dz * tileSize - regionSpan),
);
// These load at once. The rest waits for the streets and for the programs of
// the first minute, which each new material would join, then comes one by one,
// nearest first.
const near = 3000, pace = 200;
const ahead = 600, behind = 3000;
// Far patches lie flat behind haze. Half the resolution looks the same there
// and takes a quarter of the memory.
const half = regionPixels / 2;
// So it does where a pixel covers more ground than one of its points, as from a street.
// `pixel` is the size of one a metre away, or 0 not to ask.
const coarse = regionSpan / half;
function pixelsFor(range, height, held, pixel) {
  const ground = pixel && groundPixel(range, height, pixel);
  if (ground > coarse * (held === half ? .7 : .9)) return half;
  const sharp = Math.max(3500, height);
  return range < sharp ? regionPixels : range > sharp + 2000 ? half : held ?? half;
}

// The map ends at open sea ten kilometres off the harbour. Draw its southern
// strip on past the horizon, or the sea stops in a straight edge.
const beyond = 60000;
const south = Math.max(...regionSheets().map((s) => s.dz));
export function reachOut(geo, { dz }) {
  if (dz !== south) return geo;
  const at = geo.getAttribute("position").array;
  for (let i = 2; i < at.length; i += 3) if (at[i] === regionSpan) at[i] += beyond;
  const { rows } = geo.userData;
  if (rows) rows.at(-1).max.z += beyond;
  geo.computeBoundingSphere();
  return geo;
}

// Once its photo is whole, every sheet has the same texture coordinates. A sheet that
// goes leaves them on the card for the others.
let whole;
function shareUV(geo) {
  geo.setAttribute("uv", (whole ??= geo.getAttribute("uv")));
  const { dispose } = geo;
  geo.dispose = function () {
    if (this.getAttribute("uv") === whole) this.deleteAttribute("uv");
    dispose.call(this);
  };
}

function relief(sheet, preview) {
  const { dx, dz } = sheet;
  const values = regionGrid(dx, dz);
  const geo = terrainMesh(regionSpan, regionSteps, true);
  try {
    const position = geo.getAttribute("position");
    let min = Infinity,
      max = -Infinity;
    for (let i = 0; i < values.length; i++) {
      const y = values[i];
      position.setY(i, y);
      min = Math.min(min, y);
      max = Math.max(max, y);
    }
    const half = regionSpan / 2;
    geo.boundingSphere = new Sphere(
      new Vector3(half, (min + max) / 2, half),
      Math.hypot(regionSpan, regionSpan, max - min) / 2 + 0.001,
    );
    if (preview) mapRegion(geo, regionSteps, preview);
    else shareUV(geo);
    const trim = clipRelief(geo, values, regionSteps, regionSpan, previewLines(sheet.key, regionSteps));
    return { geo: reachOut(geo, sheet), trim };
  } catch (error) {
    geo.dispose();
    throw error;
  }
}

// The rows are enough from the air and in mirrors. Near the ground houses hide
// most of it, and then every piece counts.
export function cutBackdrop(ground, trim) {
  const { geometry } = ground, { index, attributes: { position }, drawRange: { count } } = geometry;
  clipSurvey(ground, surveyBounds(position.array, 3, index.array.subarray(0, count)), undefined, true);
  // The places in the photo may still change.
  partsOnly([index, position]);
  const { onBeforeRender: cut, onAfterRender: rest } = ground;
  let pieces = false;
  ground.onBeforeRender = function (...view) {
    pieces = veil.table !== null;
    if (!pieces) return trim.apply(this, view);
    geometry.setDrawRange(0, count);
    cut.apply(this, view);
  };
  ground.onAfterRender = function (...view) {
    if (pieces) rest.apply(this, view);
  };
}

// A patch owns one installed photo and at most one decoded replacement.
// Eviction releases both, even if the upload queue is paused during a pinch.
export function regionalBackdrop({
  layer,
  material,
  imagery,
  invalidate,
  decode = decodeTexture,
  upload = uploadSlot,
  boot = takeBoot,
  partial = terrainPending,
  settled = () => true,
  patience = 20000,
  failed = (key, error) =>
    console.warn("Regional photo unavailable", key, error),
  now = () => performance.now(),
}) {
  const sheets = regionSheets();
  function create(sheet) {
    const { key, dx, dz } = sheet;
    const controller = new AbortController();
    const { signal } = controller;
    let flat = partial(),
      preview,
      pending,
      loading = false,
      retryAt = 0,
      held,
      wanted;
    const { geo, trim } = flat
      ? { geo: reachOut(flatRegion(regionSpan), sheet) }
      : relief(sheet);
    const map = pictureOnly(new Texture());
    makeSmaller(map);
    let ground, shader;
    try {
      shader = material(map);
      ground = new Mesh(geo, shader);
    } catch (error) {
      shader?.dispose();
      map.dispose();
      geo.dispose();
      throw error;
    }
    ground.position.set(dx * tileSize, 0, dz * tileSize);
    if (trim) cutBackdrop(ground, trim);
    ground.renderOrder = 2;
    ground.visible = false;

    function install(image, small) {
      if (signal.aborted) return image.close();
      if (small || preview) {
        preview = small ? key : undefined;
        const uv = ground.geometry.getAttribute("uv");
        if (uv === whole) ground.geometry.setAttribute("uv", uv.clone());
        mapRegion(ground.geometry, flat ? flatSteps : regionSteps, preview);
      }
      if (map.image) {
        map.dispose();
        map.image.close?.();
      }
      map.image = image;
      map.source.dataReady = true;
      map.needsUpdate = true;
      ground.visible = true;
      invalidate();
    }
    async function stream() {
      loading = true;
      try {
        const path = "/region/" + key + ".webp";
        if (!map.image) {
          const small = boot("/opening/" + key + ".webp");
          const task = small ?? boot(path);
          // Decoded boot photos must be visible in the very first frame.
          const image = task?.image ?? (task && (await task));
          if (image) install(image, !!small);
          if (image && !small) held = regionPixels;
          if (signal.aborted || (image && !small)) return;
        }
        if (preview) await imagery;
        if (signal.aborted) return;
        const size = wanted;
        const full = await decode(path, signal, size < regionPixels ? size : undefined);
        if (signal.aborted) return full.close();
        pending = full;
        await upload();
        if (signal.aborted) return;
        install(full, false);
        held = size;
      } catch (error) {
        if (!signal.aborted) {
          retryAt = now() + retryDelay;
          failed(key, error);
        }
      } finally {
        if (pending && pending !== map.image) pending.close();
        pending = undefined;
        loading = false;
      }
    }
    function refresh(range, height, pixel) {
      wanted = pixelsFor(range, height, held ?? wanted, pixel);
      if (flat && !partial()) {
        const { geo, trim } = relief(sheet, preview);
        const old = ground.geometry;
        ground.geometry = geo;
        cutBackdrop(ground, trim);
        flat = false;
        old.dispose();
        invalidate();
      }
      if (!loading && (!map.image || preview || held !== wanted) && now() >= retryAt) stream();
    }
    function dispose() {
      controller.abort();
      pending?.close();
      pending = undefined;
      layer.remove(ground);
      map.image?.close?.();
      map.dispose();
      ground.material.dispose();
      ground.geometry.dispose();
    }
    try {
      layer.add(ground);
    } catch (error) {
      dispose();
      throw error;
    }
    return { refresh, dispose };
  }
  let started, open = false, nextAt = -Infinity;
  // `x`, `height` and `z` are those of the camera.
  return function update({ x, y: height, z }, pixel = 0) {
    const time = now(), haze = hazeEnd(height);
    started ??= time;
    open ||= settled() || time - started > patience;
    let next;
    for (const sheet of sheets) {
      const range = edgeRange(sheet, x, z);
      if (range > haze + behind) {
        sheet.patch?.dispose();
        sheet.patch = undefined;
        continue;
      }
      if (sheet.retryAt > time) continue;
      if (sheet.patch || range < near) raise(sheet, range, height, pixel);
      else if (range < haze + ahead && !(range >= next?.range)) next = { sheet, range };
    }
    if (next && open && time >= nextAt) {
      nextAt = time + pace;
      raise(next.sheet, next.range, height, pixel);
    }
  };
  function raise(sheet, range, height, pixel) {
    try {
      sheet.patch ??= create(sheet);
      sheet.patch.refresh(range, height, pixel);
    } catch (error) {
      // A failed attachment or relief upgrade must not prevent the
      // rest of the city from loading. Keep any existing flat mesh.
      sheet.retryAt = now() + retryDelay;
      failed(sheet.key, error);
    }
  }
}
