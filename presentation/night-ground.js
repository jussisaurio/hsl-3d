import { letPictureGo, pictureOnly } from "./card-only.js";
import { Box2, Texture, Vector2 } from "three";
import { tileSize } from "../domain/grid.js";
import { pixelTexture } from "./pixel-texture.js";

// The picture of one block takes 9 MB of graphics memory. A phone needs a
// whole frame to pass that on, so it goes in rows, a frame each. The picture
// may go after the last of them.
const strip = 256;
export async function uploadStrips(renderer, texture, turn) {
  const { image, source } = texture, piece = new Texture(image);
  const area = new Box2(), at = new Vector2();
  source.dataReady = false;
  texture.mipmapsAutoUpdate = false;
  try {
    renderer.initTexture(texture);
    for (let y = 0; y < image.height; y += strip) {
      if (y) await turn();
      const end = Math.min(image.height, y + strip);
      texture.mipmapsAutoUpdate = end === image.height;
      area.min.set(0, y);
      area.max.set(image.width, end);
      renderer.copyTextureToTexture(piece, texture, area, at.set(0, y));
    }
  } finally { source.dataReady = true; }
}

// Half the side is a quarter of the memory. It is enough where a point of the picture
// is hardly larger than one of the screen. `pixel` is the size of that in metres where
// the block is nearest, or 0 for always the whole picture.
export const groundPixels = 1536;
const texel = tileSize / (groundPixels / 2);
export function sideFor(pixel, held) {
  if (pixel * 1.35 >= texel) return groundPixels / 2;
  return pixel * 1.7 < texel ? groundPixels : held ?? groundPixels;
}

// A tile object is one residency. A replacement at the same address never
// inherits its predecessor's upload, retry deadline or texture.
export function createNightGround({
  decode,
  uploadSlot,
  shown = () => {},
  now = () => performance.now(),
}) {
  const tiles = new WeakMap();
  const maxUploads = 2;
  const retentionMetres = 1850;
  let pending = 0;

  async function load(tile, state, renderer, side) {
    const controller = (state.request = new AbortController());
    const { signal } = controller;
    pending++;
    let image, texture;
    try {
      image = await decode("/ground/" + tile.key + ".webp", signal, side < groundPixels ? side : undefined);
      if (signal.aborted) return;
      await uploadSlot();
      if (signal.aborted) return;
      texture = pictureOnly(pixelTexture(image));
      texture.anisotropy = 4;
      const { base } = tile.ground.material.uniforms;
      if (renderer.properties.has(base.value)) {
        await uploadStrips(renderer, texture, async () => {
          await uploadSlot(32);
          signal.throwIfAborted();
        });
        letPictureGo(texture);
      }
      if (signal.aborted) return;
      const before = state.texture;
      if (!before || base.value === before) base.value = texture;
      state.texture = texture;
      state.side = side;
      shown(texture, renderer);
      before?.dispose();
      before?.image.close?.();
    } catch (error) {
      if (!signal.aborted) {
        state.retryAt = now() + 30000;
        console.warn("Night ground detail unavailable", tile.key, error);
      }
    } finally {
      pending--;
      state.request = undefined;
      if (!texture || texture !== state.texture) {
        texture?.dispose();
        image?.close?.();
      }
    }
  }

  // The slot holds the lamps whenever any are lit, through dusk and dawn as
  // well. By day it shares the picture of the day, so nothing is uploaded.
  function lighting(tile, day, twilight = false) {
    const state = tiles.get(tile);
    day &&= !twilight;
    if (day) state?.request?.abort();
    tile.ground.material.uniforms.base.value = day ? tile.sun : state?.texture ?? tile.tex;
  }

  function release(tile) {
    const state = tiles.get(tile);
    if (!state) return;
    tiles.delete(tile);
    state.request?.abort();
    if (state.texture) {
      const { base } = tile.ground.material.uniforms;
      if (base.value === state.texture) base.value = tile.tex;
      state.texture.dispose();
      state.texture.image.close?.();
    }
  }

  function update(tile, range, quality, day, renderer, pixel = 0) {
    if (range > retentionMetres) return release(tile);
    if (day || range >= (quality < 0.8 ? 950 : 1520) || pending >= maxUploads)
      return;
    let state = tiles.get(tile);
    if (!state) tiles.set(tile, (state = {}));
    const side = sideFor(pixel, state.side);
    if (state.side === side || state.request || state.retryAt > now()) return;
    return load(tile, state, renderer, side);
  }
  return { update, lighting, release };
}
