import { decodedPixels } from "./infrastructure/tile-images.js";

// The worker and the local recovery must agree about the decode options.
export async function mapPixels({ source, options }) {
  if (options?.bytes) return { image: await decodedPixels(source, options.side) };
  return { image: await createImageBitmap(source, options) };
}
