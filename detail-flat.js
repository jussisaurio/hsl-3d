import { faceNormals } from "./survey-normals.js";
// WebGL flat varyings use the final vertex by default. Keep each triangle's
// selected corner private. Its other two corners can borrow any identical XYZUV
// in the same texture span, even across a hard edge. Never rotate triangles.
export function flatDetail({ vertices, normals }, first = false, scratch) {
  const count = vertices.length / 5;
  if (
    !count ||
    count % 3 ||
    count > 65535 ||
    (!scratch && normals.length !== count * 3)
  )
    throw Error("Invalid detail page");
  // The all-page fixture rejects any sharing across independently
  // transformed façade UV spans before new city data can be shipped.
  const words = new Uint32Array(
    vertices.buffer,
    vertices.byteOffset,
    vertices.length,
  );
  const indices = new Uint16Array(count);
  // Each hash slot holds a vertex ID plus one, including 65535 for
  // the last possible ID. Reuse the codec dictionary after unpacking.
  const length = 2 ** Math.ceil(Math.log2(count * 2));
  const table = scratch
    ? scratch.keys.fill(0, 0, length)
    : new Uint16Array(length);
  const mask = length - 1;
  const origins = scratch?.origins ?? new Uint16Array(count);
  let used = 0;
  function add(i, privateCorner) {
    const p = i * 5;
    let h =
      Math.imul(words[p] ^ words[p + 2], 0x9e3779b1) ^
      Math.imul(words[p + 1] ^ words[p + 3], 0x85ebca6b) ^
      words[p + 4];
    h = (h ^ (h >>> 16)) & mask;
    while (table[h]) {
      const id = table[h] - 1,
        j = origins[id],
        q = j * 5;
      if (
        words[p] === words[q] &&
        words[p + 1] === words[q + 1] &&
        words[p + 2] === words[q + 2] &&
        words[p + 3] === words[q + 3] &&
        words[p + 4] === words[q + 4]
      ) {
        if (!privateCorner) {
          indices[i] = id;
          return;
        }
        break;
      }
      h = (h + 1) & mask;
    }
    indices[i] = used;
    origins[used] = i;
    table[h] = ++used;
  }
  for (let i = first ? 0 : 2; i < count; i += 3) add(i, true);
  for (let i = first ? 1 : 0; i < count; i += 3) {
    add(i, false);
    add(i + 1, false);
  }
  const points = new Float32Array(used * 5);
  const faces = new Float32Array(used * 3);
  if (scratch) faceNormals(vertices, false, faces, true);
  for (let i = 0; i < used; i++) {
    const j = origins[i],
      p = i * 5,
      q = j * 5;
    points[p] = vertices[q];
    points[p + 1] = vertices[q + 1];
    points[p + 2] = vertices[q + 2];
    points[p + 3] = vertices[q + 3];
    points[p + 4] = vertices[q + 4];
    if (!scratch && i < count / 3)
      for (let d = 0; d < 3; d++) faces[i * 3 + d] = normals[j * 3 + d];
  }
  return { vertices: points, normals: faces, indices };
}
