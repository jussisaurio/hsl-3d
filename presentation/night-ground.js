import { Texture } from "three";

// A tile object is one residency. A replacement at the same address never
// inherits its predecessor's upload, retry deadline or texture.
export function createNightGround({
  decode,
  uploadSlot,
  now = () => performance.now(),
}) {
  const tiles = new WeakMap();
  const maxUploads = 2;
  const retentionMetres = 1850;
  let pending = 0;

  function nightSlot(tile) {
    const { base, duskBase } = tile.ground.material.uniforms;
    return tile.duskNight ? duskBase : base;
  }

  async function load(tile, state, renderer) {
    const controller = (state.request = new AbortController());
    const { signal } = controller;
    pending++;
    let image, texture;
    try {
      image = await decode("/ground/" + tile.key + ".webp", signal);
      if (signal.aborted) return;
      await uploadSlot();
      if (signal.aborted) return;
      texture = new Texture(image);
      texture.anisotropy = 4;
      texture.needsUpdate = true;
      const base = nightSlot(tile);
      if (renderer.properties.has(base.value)) renderer.initTexture(texture);
      if (signal.aborted) return;
      // Dusk can hand the night texture to the other slot during the upload.
      nightSlot(tile).value = state.texture = texture;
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
        image?.close();
      }
    }
  }

  // The base slot holds the dominant lighting. Through dusk and dawn the
  // second slot holds the other side of the dissolve. Outside twilight
  // both share one texture, so nothing extra is uploaded.
  function lighting(tile, day, twilight = false) {
    const state = tiles.get(tile);
    const { base, duskBase } = tile.ground.material.uniforms;
    tile.duskNight = twilight && day;
    if (day && !twilight) state?.request?.abort();
    const night = state?.texture ?? tile.tex;
    base.value = day ? tile.sun : night;
    if (duskBase) duskBase.value = !twilight ? base.value : day ? night : tile.sun;
  }

  function release(tile) {
    const state = tiles.get(tile);
    if (!state) return;
    tiles.delete(tile);
    state.request?.abort();
    if (state.texture) {
      const { base, duskBase } = tile.ground.material.uniforms;
      for (const slot of [base, duskBase])
        if (slot?.value === state.texture) slot.value = tile.tex;
      state.texture.dispose();
      state.texture.image.close();
    }
  }

  function update(tile, range, quality, day, renderer) {
    if (range > retentionMetres) return release(tile);
    if (day || range >= (quality < 0.8 ? 950 : 1520) || pending >= maxUploads)
      return;
    let state = tiles.get(tile);
    if (!state) tiles.set(tile, (state = {}));
    if (state.texture || state.request || state.retryAt > now()) return;
    return load(tile, state, renderer);
  }
  return { update, lighting, release };
}
