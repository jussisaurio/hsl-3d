import { faceNormals } from "./survey-normals.js";
import { indexSurvey } from "./survey-index.js";
import { surveyBounds } from "./survey-view.js";
import { unpackSurvey } from "./survey-codec.js";
import files from "./asset-index.js";
import { assetFetch as fetch } from "./asset-url.js";
import { openWestHall } from "./west-hall.js";
import { clearCanopy } from "./kiosk-footprint.js";
import { fitWalls } from "./wall-height.js";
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
      if (mask.length !== 608 * 608) throw Error("Invalid coverage mask");
    }
    // Keep the sheet order stable for detail-page triangle indices.
    async function readPart(i) {
      const path = key + "-" + i;
      const small = compact && files?.["/city/compact/"+path+".webp"];
      const [vertices, blob] = await Promise.all([
        get(path + ".bin")
          .then(unpackBlock)
          .then((b) => new Float32Array(unpackSurvey(b))),
        get((small ? "compact/" : "base/") + path + ".webp").catch(() => get(path + ".webp")).then((r) => r.blob()),
      ]);
      progress?.();
      if (!vertices.length || vertices.length % 15 !== 0)
        throw Error("Invalid municipal mesh");
      const bitmap = await createImageBitmap(blob, {
        resizeWidth: compact ? 512 : 1024,
        resizeQuality: "high",
      });
      fitWalls(vertices);
      if (key === "9327-4742") clearCanopy(vertices);
      if (key === "9327-4742") openWestHall(vertices);
      const { normals, ...bounds } = prepareMesh(vertices, true);
      const boxes = surveyBounds(vertices);
      parts[i] = { boxes, bitmap, blob, small: !!small, ...bounds,
        ...indexSurvey(vertices, normals) };
    }
    // Queue all eight small station sheets before the next tile can
    // saturate the link. Retain the decode cap for larger desktop photos.
    const limit = compact && files && key === "9327-4742" ? 8 : 4;
    for(let i=0;i<count;i+=limit){
      const batch=Array.from({length:Math.min(limit,count-i)},(_,n)=>readPart(i+n));
      if (i===0) batch.push(readMask());
      const failure=(await Promise.allSettled(batch)).find(r=>r.status==="rejected");
      if(failure) throw failure.reason;
    }
    return { mask, parts };
  } catch (error) {
    for (const part of parts) part?.bitmap.close();
    console.warn("Using mapped footprint fallback", key, error);
  }
}

export function prepareMesh(v, packed = false) {
  const normals = faceNormals(v, packed);
  const min = [Infinity, Infinity, Infinity],
    max = [-Infinity, -Infinity, -Infinity];
  for (let j = 0; j < v.length; j += 5) {
    for (let d = 0; d < 3; d++) {
      min[d] = Math.min(min[d], v[j + d]);
      max[d] = Math.max(max[d], v[j + d]);
    }
  }
  const center = min.map((a, i) => (a + max[i]) * 0.5);
  let r2 = 0;
  for (let j = 0; j < v.length; j += 5) {
    const x = v[j] - center[0],
      y = v[j + 1] - center[1],
      z = v[j + 2] - center[2];
    r2 = Math.max(r2, x * x + y * y + z * z);
  }
  return { normals, min, max, center, radius: Math.sqrt(r2) };
}
