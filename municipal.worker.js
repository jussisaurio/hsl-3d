import { indexSurvey } from "./survey-index.js";
import { surveyBounds } from "./survey-view.js";
import { unpackSurvey } from "./survey-codec.js";
import files from "./asset-index.js";
import { assetFetch as fetch } from "./asset-url.js";
import { shopPage, openArcade } from "./arcade.js";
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

// Triangle soup with interleaved XYZ,UV. Compute flat normals before the
// renderer starts replacing triangle ranges with high-resolution pages.
export function prepareMesh(v, packed = false) {
  // A signed, normalized four-byte attribute keeps the base atlas aligned
  // on mobile GPUs. Close survey replacements retain full float normals.
  const normals = packed ? new Int8Array((v.length / 5) * 4) :
    new Float32Array((v.length / 5) * 3);
  const min = [Infinity, Infinity, Infinity],
    max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0, k = 0; i < v.length; i += 15) {
    const ax = v[i + 5] - v[i],
      ay = v[i + 6] - v[i + 1],
      az = v[i + 7] - v[i + 2];
    const bx = v[i + 10] - v[i],
      by = v[i + 11] - v[i + 1],
      bz = v[i + 12] - v[i + 2];
    const x = ay * bz - az * by,
      y = az * bx - ax * bz,
      z = ax * by - ay * bx;
    const length = Math.sqrt(x * x + y * y + z * z) || 1;
    const nx = packed ? Math.round(127 * x / length) : x / length;
    const ny = packed ? Math.round(127 * y / length) : y / length;
    const nz = packed ? Math.round(127 * z / length) : z / length;
    for (let j = i; j < i + 15; j += 5) {
      normals[k++] = nx;
      normals[k++] = ny;
      normals[k++] = nz;
      if (packed) k++;
      for (let d = 0; d < 3; d++) {
        min[d] = Math.min(min[d], v[j + d]);
        max[d] = Math.max(max[d], v[j + d]);
      }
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

// Keep the high-resolution replacements on the same path as the base
// mesh. The largest district page has over 56,000 unindexed vertices.
export async function preparePage({ source, key, centre }) {
  const vertices = new Float32Array(await source.arrayBuffer());
  fitWalls(vertices);
  const bookshop = key === shopPage && openArcade(vertices);
  if (centre) clearCanopy(vertices);
  if (key === "17-74616-37937") openWestHall(vertices);
  return { vertices, boxes: surveyBounds(vertices), bookshop, ...prepareMesh(vertices) };
}
