import { Mesh, Texture, Sphere, Vector3 } from "three";
import { tileSize } from "../domain/grid.js";
import { regionSheets, regionSpan } from "../domain/region-grid.js";
import { terrainMesh } from "../terrain-mesh.js";
import { clipRelief } from "../relief-view.js";
import { flatRegion, flatSteps, mapRegion } from "../opening-region.js";
import { regionSteps, regionGrid, terrainPending } from "../terrain.js";
import { takeBoot } from "../boot-assets.js";
import { decodeTexture } from "../decode-map.js";
import { uploadSlot } from "../uploads.js";

const retryDelay = 15000;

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
    const trim = clipRelief(geo, values, regionSteps, regionSpan);
    return { geo: reachOut(geo, sheet), trim };
  } catch (error) {
    geo.dispose();
    throw error;
  }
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
      retryAt = 0;
    const { geo, trim } = flat
      ? { geo: reachOut(flatRegion(regionSpan), sheet) }
      : relief(sheet);
    const map = new Texture();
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
    if (trim) ground.onBeforeRender = trim;
    ground.renderOrder = 2;
    ground.visible = false;

    function install(image, small) {
      if (signal.aborted) return image.close();
      if (small || preview) {
        preview = small ? key : undefined;
        mapRegion(ground.geometry, flat ? flatSteps : regionSteps, preview);
      }
      if (map.image) {
        map.dispose();
        map.image.close();
      }
      map.image = image;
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
          if (signal.aborted || (image && !small)) return;
        }
        if (preview) await imagery;
        if (signal.aborted) return;
        const full = await decode(path, signal);
        if (signal.aborted) return full.close();
        pending = full;
        await upload();
        if (signal.aborted) return;
        install(full, false);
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
    function refresh() {
      if (flat && !partial()) {
        const { geo, trim } = relief(sheet, preview);
        const old = ground.geometry;
        ground.geometry = geo;
        ground.onBeforeRender = trim;
        flat = false;
        old.dispose();
        invalidate();
      }
      if (!loading && (!map.image || preview) && now() >= retryAt) stream();
    }
    function dispose() {
      controller.abort();
      pending?.close();
      pending = undefined;
      layer.remove(ground);
      map.image?.close();
      map.dispose();
      ground.material.dispose();
      ground.geometry.dispose();
    }
    try {
      ground.userData.first = true;
      layer.add(ground);
    } catch (error) {
      dispose();
      throw error;
    }
    return { refresh, dispose };
  }
  return function update(x, z, dist) {
    const margin = dist * 1.6;
    for (const sheet of sheets) {
      const range = Math.hypot(
        sheet.dx * tileSize + regionSpan / 2 - x,
        sheet.dz * tileSize + regionSpan / 2 - z,
      );
      if (range > 12000 + margin) {
        sheet.patch?.dispose();
        sheet.patch = undefined;
      } else {
        if (sheet.retryAt && sheet.retryAt > now()) continue;
        try {
          if (range < 9000 + margin) sheet.patch ??= create(sheet);
          sheet.patch?.refresh();
        } catch (error) {
          // A failed attachment or relief upgrade must not prevent the
          // rest of the city from loading. Keep any existing flat mesh.
          sheet.retryAt = now() + retryDelay;
          failed(sheet.key, error);
        }
      }
    }
  };
}
