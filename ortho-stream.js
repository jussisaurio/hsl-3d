import { paddedWidth, pageId, pagePath, pageSize, pagesAcross, tableIndex } from "./domain/ortho-pages.js";
import { groundPack } from "./ground-grid.js";
import {
  Texture,
  DataArrayTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  Vector3,
} from "three";
import { assetFetch } from "./asset-url.js";
import { decodeMap } from "./decode-map.js";
import { uploadSlot } from "./uploads.js";

import files from "./asset-index.js";
import { detailLoader } from "./detail-index.js";
const regions = new Map();
export function prepareGround(x = 0, y = 0) {
  const pack = groundPack(x, y);
  if (!files || !pack) return;
  if (!regions.has(pack))
    regions.set(pack, detailLoader(files, assetFetch, pack));
  return regions.get(pack)();
}
let pending = 0;
// A global 2×2 window straddles tile boundaries. Keep a little hysteresis
// so a stopped camera on the midpoint cannot churn two whole rows.
export function windowStart(value, previous) {
  return Math.abs(value - previous - 1) < 0.57
    ? previous
    : Math.round(value) - 1;
}


// Each physical layer has one owner even while the old tile is still
// resident. Unpublish the old mapping before overwriting any of its pixels.
const owners = [null, null, null, null];
let atlas, worldX, worldZ, retire;
function disposeArray() {
  atlas.dispose();
  atlas = null;
  retire = undefined;
}
const layer = new Vector3();
function upload(renderer, i, bitmap) {
  if (retire !== undefined) {
    clearTimeout(retire);
    retire = undefined;
  }
  if (!atlas) {
    atlas = new DataArrayTexture(null, bitmap.width, bitmap.height, 4);
    atlas.source.dataReady = false;
    atlas.magFilter = LinearFilter;
    atlas.minFilter = LinearMipmapLinearFilter;
    atlas.generateMipmaps = true;
    atlas.anisotropy = 4;
    atlas.needsUpdate = true;
    renderer.initTexture(atlas);
  }
  renderer.copyTextureToTexture(
    new Texture(bitmap),
    atlas,
    null,
    layer.set(0, 0, i),
  );
}
// Keep at most four worker-decoded bitmaps. Three can recreate storage
// after context loss, but cannot replay the individual layer copies.
function restore() {
  owners.forEach((slot, i) => {
    if (slot) upload(slot.renderer, i, slot.bitmap);
  });
}
export function stream(s, renderer) {
  const u = s.ground.material.uniforms;
  const slots = [null, null, null, null];

  function release(i) {
    const slot = slots[i];
    if (!slot) return;
    slot.controller.abort();
    if (owners[i] === slot) {
      owners[i] = null;
      slot.bitmap.close();
      u.pageTable.value[slot.index] = 0;
      if (!--u.resident.value) u.patches.value = null;
      if (!owners.some(Boolean)) {
        renderer.domElement.removeEventListener(
          "webglcontextrestored",
          restore,
        );
        // A ride switch replaces all four mappings together. Keep only the
        // empty allocation briefly while the new neighbourhood decodes.
        retire = setTimeout(disposeArray, 1800);
      }
    }
    slots[i] = null;
  }
  async function load(i, id) {
    const controller = new AbortController();
    const slot = (slots[i] = { controller, id });
    let bitmap;
    pending++;
    try {
      const signal = AbortSignal.any([
        controller.signal,
        AbortSignal.timeout(14000),
      ]);
      if (files) await prepareGround(s.x, s.y);
      signal.throwIfAborted();
      const r = await assetFetch(pagePath(s.key, id), { signal });
      if (!r.ok) throw Error(r.status);
      const blob = await r.blob();
      signal.throwIfAborted();
      bitmap = await decodeMap(blob, {
        imageOrientation: "flipY",
        premultiplyAlpha: "none",
        resizeWidth: paddedWidth(s.compact ? 512 : 1024),
        resizeQuality: "high",
      }, { signal });
      signal.throwIfAborted();
      await uploadSlot();
      signal.throwIfAborted();
      owners[i]?.evict();
      upload(renderer, i, bitmap);
      renderer.domElement.addEventListener("webglcontextrestored", restore);
      slot.index = tableIndex(id);
      slot.bitmap = bitmap;
      slot.renderer = renderer;
      slot.evict = () => release(i);
      owners[i] = slot;
      u.patches.value = atlas;
      u.pageTable.value[slot.index] = i + 1;
      u.resident.value++;
      bitmap = null;
    } catch (e) {
      // Keep the low mip on a network failure. Retry on later visits.
      if (!controller.signal.aborted)
        console.warn("Ground page unavailable", s.key, id, e);
    } finally {
      bitmap?.close();
      pending--;
    }
  }
  return function update(x, z) {
    if (x === undefined) {
      for (let i = 0; i < 4; i++) release(i);
      return;
    }
    worldX = windowStart(x / pageSize, worldX);
    worldZ = windowStart(z / pageSize, worldZ);
    const left = worldX - pagesAcross * s.x,
      top = worldZ - pagesAcross * s.y;
    x = x / pageSize - pagesAcross * s.x;
    z = z / pageSize - pagesAcross * s.y;
    // Parity fixes a page's physical slot while its neighbours change.
    const firstX = x < left + 1 ? 0 : 1,
      firstZ = z < top + 1 ? 0 : 1;
    for (let n = 0; n < 4; n++) {
      const a = left + (firstX ^ (n & 1)),
        b = top + (firstZ ^ (n >> 1));
      const i = (a & 1) + 2 * (b & 1);
      const id = pageId(a, b);
      if (slots[i]?.id === id) continue;
      release(i);
      if (id >= 0 && pending < 2) load(i, id);
    }
  };
}
