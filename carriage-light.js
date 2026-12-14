import { assetFetch as fetch } from "./asset-url.js";
import * as T from "three";
import { uploadSlot } from "./uploads.js";
export function decodeCarriageLight(buffer, layout) {
  const { width, height, signature } = layout;
  const header = new DataView(buffer);
  if (
    header.getUint32(0, true) !== width ||
    header.getUint32(4, true) !== height ||
    header.getUint32(8, true) !== signature ||
    buffer.byteLength !== 12 + 2 * width * height
  )
    throw Error("Lightmap and train geometry differ");
  const map = new T.DataTexture(
    new Uint8Array(buffer, 12),
    width,
    height,
    T.RGFormat,
  );
  map.minFilter = map.magFilter = T.LinearFilter;
  map.generateMipmaps = false;
  map.needsUpdate = true;
  return map;
}

export function carriageLighting(layout) {
  const uniforms = {
    carriageLight: { value: null },
    litCarriage: { value: false },
  };
  let started = false;
  async function load() {
    if (started || !layout) return;
    started = true;
    try {
      const response = await fetch("/carriage-light.bin");
      if (!response.ok) throw Error("Train lightmap unavailable");
      const buffer = await new Response(
        response.body.pipeThrough(new DecompressionStream("gzip")),
      ).arrayBuffer();
      const map = decodeCarriageLight(buffer, layout);
      await uploadSlot();
      uniforms.carriageLight.value = map;
      uniforms.litCarriage.value = true;
    } catch {
      console.warn("Using ambient carriage lighting");
    }
  }
  return { uniforms, load };
}
