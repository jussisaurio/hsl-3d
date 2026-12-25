import { decodeMap } from "../decode-map.js";

// The classes of the ground of a tile take 1.2 MB, and the page needs them again only
// when the camera comes back. Until then they are packed, a tenth of that. The worker
// that decodes pictures does it, one map at a time and not while the city starts.
let last = Promise.resolve();
export function keepCover(tile, { decode = decodeMap, wait = 8000 } = {}) {
  if (tile.coverKept) return;
  tile.coverKept = true;
  const due = new Promise((resolve) => setTimeout(resolve, wait));
  last = last.then(() => due).then(async () => {
    if (tile.retired) return;
    const packed = await decode(tile.cover, { pack: true });
    if (!tile.retired) Object.assign(tile, { packedCover: packed, cover: undefined });
  }).catch((error) => console.warn("Ground map stays unpacked", error));
}
export async function coverOf(tile, decode = decodeMap) {
  try {
    return await decode(tile.packedCover, { unpack: true });
  } catch (error) {
    // Not again in every picture.
    tile.packedCover = undefined;
    throw error;
  }
}
