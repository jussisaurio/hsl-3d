import { roofArea } from "./domain/roof-grid.js";
import { stationTile } from "./domain/grid.js";
import { readSheet } from "./survey-sheet.js";
import files from "./asset-index.js";
import { wallFrames } from "./wall-frames.js";
import { roofFrames } from "./roof-frames.js";
import { assetFetch as fetch } from "./asset-url.js";
let manifest;
async function get(path) {
  const r = await fetch("/city/" + path, {
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw Error(path + " HTTP " + r.status);
  return r;
}
// Source datasets may also be served directly, without the Vite packer.
export async function unpackBlock(response) {
  const blob = await response.blob();
  const head = new Uint8Array(await blob.slice(0,3).arrayBuffer());
  if (head[0] !== 31 || head[1] !== 139 || head[2] !== 8) return blob.arrayBuffer();
  return new Response(blob.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
}
export async function municipal(key, compact, progress) {
  const parts = [];
  try {
    // The Pages lookup already enumerates contiguous sheet numbers.
    // Avoid a manifest round trip and overlap coverage with the first batch.
    let count = 0, mask;
    if (files) {
      while (files["/city/" + key + "-" + count + ".bin"]) count++;
    } else {
      manifest ??= get("index.json").then((r) => r.json());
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
      const small = compact && files?.["/city/compact/"+path+".webp"];
      const [sheet, blob] = await Promise.all([
        get(path + ".bin")
          .then(unpackBlock)
          .then((b) => readSheet(b, key, path)),
        get((small ? "compact/" : "base/") + path + ".webp").catch(() => get(path + ".webp")).then((r) => r.blob()),
      ]);
      progress?.();
      // The photograph only decides paint and building type. A thumbnail is
      // enough, and it never leaves this worker.
      const size = 512, bitmap = await createImageBitmap(blob, { resizeWidth: size, resizeHeight: size, resizeQuality: "medium" });
      const thumb = new OffscreenCanvas(size, size).getContext("2d", { willReadFrequently: true });
      thumb.drawImage(bitmap, 0, 0);
      bitmap.close();
      const image = thumb.getImageData(0, 0, size, size);
      const framed = { ...sheet, ...wallFrames(sheet, image) };
      parts[i] = { ...framed, ...roofFrames(framed, image), small: !!small };
    }
    // Queue all eight small station sheets before the next tile can
    // saturate the link. Retain the decode cap for larger desktop photos.
    const limit = compact && files && key === stationTile ? 8 : 4;
    for(let i=0;i<count;i+=limit){
      const batch=Array.from({length:Math.min(limit,count-i)},(_,n)=>readPart(i+n));
      if (i===0) batch.push(readMask());
      const failure=(await Promise.allSettled(batch)).find(r=>r.status==="rejected");
      if(failure) throw failure.reason;
    }
    return { mask, parts };
  } catch (error) {
    console.warn("Using mapped footprint fallback", key, error);
  }
}
