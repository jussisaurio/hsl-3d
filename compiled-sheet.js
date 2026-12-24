import { packedFinish } from "./wall-style.js";
import { faceNormals } from "./survey-normals.js";
import { indexSurvey } from "./survey-index.js";
import { surveyBounds } from "./survey-view.js";
import { unpackSurvey } from "./survey-codec.js";
export const magic = 0x314d5348; // HSM1
export const headerSize = 96;

// Only the welded output is transferred. Reuse the expanded corners
// and dictionary between synchronous sheet reads in this worker.
let cache;
function workspace(count) {
  if (cache && count <= cache.capacity) return cache;
  const rounded = 2 ** Math.ceil(Math.log2(count));
  // Retain at most 2 MiB per worker. Size larger, one-off streams exactly.
  const capacity = count > 65536 ? count : rounded;
  const buffer = new ArrayBuffer(capacity * 24 + rounded * 8);
  const scratch = {
    capacity,
    buffer,
    table: new Uint32Array(buffer, capacity * 24),
  };
  if (capacity <= 65536) cache = scratch;
  return scratch;
}

// Recreate wall UVs from contiguous triangle ranges. The worker skips
// wall connectivity searches and the whole-sheet sphere and box scans.
export function readSheet(buffer) {
  if (buffer.byteLength < headerSize) throw Error("Short municipal header");
  const [signature, count, groups, runs] = new Uint32Array(buffer, 0, 4);
  const start = headerSize + groups * 8,
    offset = start + runs * 6;
  if (
    signature !== magic ||
    !count ||
    count % 3 ||
    count > 65535 * 3 ||
    runs > count / 3 ||
    groups > runs ||
    offset + 8 > buffer.byteLength ||
    new DataView(buffer).getUint32(offset + 4, true) !== count
  )
    throw Error("Invalid municipal header");
  const bounds = new Float64Array(buffer, 16, 10);
  if (!bounds.every(Number.isFinite) || bounds[9] < 0)
    throw Error("Invalid municipal bounds");
  const heights = new Float32Array(buffer, headerSize, groups * 2);
  const spans = new Uint16Array(buffer, start, runs * 3);
  const scratch = workspace(count);
  const vertices = new Float32Array(
    unpackSurvey(buffer, offset, scratch), 0, count * 5,
  );
  const normals = new Int8Array(scratch.buffer, count * 20, count * 4);
  let last = 0;
  for (let i = 0; i < spans.length; i += 3) {
    const from = spans[i],
      end = spans[i + 1],
      group = (spans[i + 2] & 1023) * 2,
      finish = spans[i + 2] >>> 10;
    const low = heights[group],
      height = heights[group + 1] - low;
    if (
      from < last ||
      end <= from ||
      end > count / 3 ||
      !(height >= 3) ||
      !Number.isFinite(height)
    )
      throw Error("Invalid municipal wall span");
    const style = finish ? packedFinish(finish - 1, height) : undefined;
    for (let j = from * 15; j < end * 15; j += 5) {
      vertices[j + 3] = -1 - (style ?? vertices[j + 3]);
      vertices[j + 4] = Math.max(0, (vertices[j + 1] - low) / height);
    }
    last = end;
  }
  return {
    min: [bounds[0], bounds[1], bounds[2]],
    max: [bounds[3], bounds[4], bounds[5]],
    center: [bounds[6], bounds[7], bounds[8]],
    radius: bounds[9],
    boxes: surveyBounds(vertices),
    ...indexSurvey(vertices, faceNormals(vertices, true, normals), scratch),
  };
}
