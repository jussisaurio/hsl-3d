import { pictureOnly } from "./presentation/card-only.js";
import * as T from "three";

// The names over the shops of one tile, painted by its worker.
const blank = new T.DataTexture(new Uint8Array(4), 4, 1, T.RedFormat);
blank.needsUpdate = true;
export function signSheet(signs) {
  if (!signs) return blank;
  const map = pictureOnly(new T.DataTexture(signs.data, signs.width, signs.height, T.RedFormat));
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.generateMipmaps = map.needsUpdate = true;
  map.anisotropy = 8;
  return map;
}
