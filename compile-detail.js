import { preparePage } from "./detail-mesh.js";
import { headerSize, magic } from "./compiled-detail.js";
import { packSurvey } from "./survey-codec.js";

// Run the same municipal wall fitting and site-specific openings as the
// raw-data viewer. Keep triangle order for native window and shop ranges.
export async function compileDetail(bytes, key, centre) {
  const { vertices, boxes, bookshop, min, max, center, radius } =
    await preparePage({ source: new Blob([bytes]), key, centre });
  const header = new ArrayBuffer(headerSize);
  new Uint32Array(header, 0, 4).set([
    magic,
    vertices.length / 5,
    Number(bookshop),
    boxes.length,
  ]);
  new Float64Array(header, 16).set([...min, ...max, ...center, radius]);
  return Buffer.concat([
    Buffer.from(header),
    Buffer.from(boxes.buffer),
    packSurvey(Buffer.from(vertices.buffer)),
  ]);
}
