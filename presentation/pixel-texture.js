import { Texture } from "three";

// A texture from bytes whose lowest row comes first, see infrastructure/tile-images.js.
// Three leaves an ImageBitmap as it is, but turns everything else unless it is told not to.
export function pixelTexture(pixels) {
  const texture = new Texture(pixels);
  texture.flipY = false;
  texture.needsUpdate = true;
  return texture;
}
