import { decodedPixels } from "./infrastructure/tile-images.js";
import { packWords, unpackWords } from "./infrastructure/packed-words.js";

// The worker and the local recovery must agree about the decode options.
export async function mapPixels({ source, options }) {
  if (options?.pack) return { image: await packWords(source) };
  if (options?.unpack) return { image: await unpackWords(source) };
  if (options?.bytes) return { image: await decodedPixels(source, options.side) };
  return { image: await createImageBitmap(source, options) };
}
