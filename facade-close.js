import { Texture } from "three";
import { decodeTexture } from "./decode-map.js";
import { stagePhoto } from "./ortho.js";

// Keep the regular sheet available through the whole transfer. Only swap
// after the final strip has landed and the GPU has built the mip chain.
export async function closeSheet(renderer, signal) {
  const image = await decodeTexture("/facades-hd.webp", signal);
  if (image.width !== 3072 || image.height !== 3072) {
    image.close();
    throw Error("Unexpected facade dimensions");
  }
  const sheet = new Texture(image);
  sheet.anisotropy = 4;
  sheet.needsUpdate = true;
  return await stagePhoto(renderer, sheet, signal, () => true) ? sheet : null;
}
