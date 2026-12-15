import { faceNormals } from "./survey-normals.js";
import { unpackSurvey } from "./survey-codec.js";

export const magic = 0x31445348; // HSD1
export const headerSize = 96;

// HSD1 stores the corrected triangle stream and precomputed visibility
// bounds. Flat normals are cheaper to reconstruct than to transfer.
export async function preparePage({ source }) {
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
  const vertices = new Float32Array(unpackSurvey(bytes, offset));
  return {
    vertices,
    normals: faceNormals(vertices),
    // Transfer a compact slice, never retain the compressed vertex stream.
    boxes: new Float32Array(bytes, headerSize, length).slice(),
    bookshop: !!flags,
    min: [b[0], b[1], b[2]],
    max: [b[3], b[4], b[5]],
    center: [b[6], b[7], b[8]],
    radius: b[9],
  };
}
