import { roofArea } from "./domain/roof-grid.js";
import { stationTile } from "./domain/grid.js";
import { readSheet } from "./survey-sheet.js";
import files from "./asset-index.js";
import { wallFrames } from "./wall-frames.js";
import { roofFrames } from "./roof-frames.js";
import { sendFor, tileFetch as fetch } from "./early-tile.js";
let manifest;
const get = (path) => fetch("/city/" + path);
// Source datasets may also be served directly, without the Vite packer.
export async function unpackBlock(response) {
  const blob = await response.blob();
  const head = new Uint8Array(await blob.slice(0,3).arrayBuffer());
  if (head[0] !== 31 || head[1] !== 139 || head[2] !== 8) return blob.arrayBuffer();
  return new Response(blob.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
}
export async function municipal(key, compact, progress, register, lacks) {
  const parts = [], sheets = (i) => ["bin", "webp"].map((kind) => "/city/" + (kind === "bin" ? "" : files ? "compact/" : "base/") + key + "-" + i + "." + kind);
  try {
    // The Pages lookup already enumerates contiguous sheet numbers.
    // Avoid a manifest round trip and overlap coverage with the first batch.
    let count = 0, mask;
    if (files) {
      while (files["/city/" + key + "-" + count + ".bin"]) count++;
    } else {
      manifest ??= get("index.json").then((r) => r.json()).catch((error) => { manifest = undefined; throw error; });
      count = (await manifest)[key]?.parts;
    }
    if (!count) return;
    async function readMask() {
      mask = new Uint8Array(await unpackBlock(await get(key + ".mask")));
      if (mask.length !== roofArea) throw Error("Invalid coverage mask");
    }
    // Keep the sheet order stable for detail-page triangle indices.
    async function readPart(i) {
      const path = key + "-" + i;
      const [sheet, blob] = await Promise.all([
        get(path + ".bin")
          .then(unpackBlock)
          .then((b) => readSheet(b, key, path)),
        get((files ? "compact/" : "base/") + path + ".webp").then((r) => r.blob()),
      ]);
      progress?.();
      // The photograph only decides paint and building type. A thumbnail is
      // enough, and it never leaves this worker.
      const size = 512, bitmap = await createImageBitmap(blob, { resizeWidth: size, resizeHeight: size, resizeQuality: "medium" });
      const thumb = new OffscreenCanvas(size, size).getContext("2d", { willReadFrequently: true });
      thumb.drawImage(bitmap, 0, 0);
      bitmap.close();
      const image = thumb.getImageData(0, 0, size, size);
      const houseAt = await register, framed = { ...sheet, ...wallFrames(sheet, image, houseAt) };
      parts[i] = { ...framed, ...roofFrames(framed, image, houseAt), small: !!(compact && files) };
    }
    // Queue all eight small station sheets before the next tile can
    // saturate the link.
    const limit = files && key === stationTile ? 8 : 4;
    for(let i=0;i<count;i+=limit){
      const batch=Array.from({length:Math.min(limit,count-i)},(_,n)=>readPart(i+n));
      if (i===0) batch.push(readMask());
      const failure=(await Promise.allSettled(batch)).find(r=>r.status==="rejected");
      if (failure) {
        // The rest sets out too, so that the block is whole the next time.
        if (failure.reason.late) sendFor(Array.from({ length: Math.max(0, count - i - limit) }, (_, n) => sheets(i + limit + n)).flat());
        throw failure.reason;
      }
    }
    return { mask, parts };
  } catch (error) {
    console.warn("Using mapped footprint fallback", key, error);
    lacks?.("houses");
  }
}
