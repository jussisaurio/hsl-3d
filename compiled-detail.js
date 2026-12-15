import { faceNormals } from "./survey-normals.js";
import { unpackSurvey } from "./survey-codec.js";

export const magic = 0x31445348; // HSD1
export const headerSize = 96;

// HSD1 stores the corrected triangle stream and precomputed visibility
// bounds. Flat normals are cheaper to reconstruct than to transfer.
export async function preparePage({ source }, compact) {
  const bytes = await source.arrayBuffer();
  if (bytes.byteLength < headerSize) throw Error("Short detail header");
  const [signature, count, flags, length] = new Uint32Array(bytes, 0, 4);
  const offset = headerSize + length * 4;
  if (
    signature !== magic ||
    flags > 1 ||
    !count ||
    count % 3 ||
    length !== Math.ceil(count / 96) * 6 ||
    offset + 8 > bytes.byteLength ||
    new DataView(bytes).getUint32(offset + 4, true) !== count
  )
    throw Error("Invalid compiled detail");
  const b = new Float64Array(bytes, 16, 10);
  if (!b.every(Number.isFinite) || b[9] < 0)
    throw Error("Invalid detail bounds");
  const scratch = compact && count <= 65535 ? workspace(count) : null;
  const vertices = new Float32Array(
    unpackSurvey(bytes, offset, scratch),
    0,
    count * 5,
  );
  return {
    ...(scratch
      ? compact({ vertices }, true, scratch)
      : { vertices, normals: faceNormals(vertices) }),
    // Transfer a compact slice, never retain the compressed vertex stream.
    boxes: new Float32Array(bytes, headerSize, length).slice(),
    bookshop: !!flags,
    min: [b[0], b[1], b[2]],
    max: [b[3], b[4], b[5]],
    center: [b[6], b[7], b[8]],
    radius: b[9],
  };
}

// Synchronous from unpack to compaction. No view into this workspace
// may be posted back to the main thread. At most 26 * 65536 bytes.
let cache;
function workspace(count) {
  if (cache && count <= cache.capacity) return cache;
  const capacity = 2 ** Math.ceil(Math.log2(count));
  const buffer = new ArrayBuffer(capacity * 26);
  cache = {
    capacity,
    buffer,
    table: new Uint32Array(buffer, capacity * 20, capacity),
    keys: new Uint16Array(buffer, capacity * 20, capacity * 2),
    origins: new Uint16Array(buffer, capacity * 24, capacity),
  };
  return cache;
}
