// WebGL flat varyings use the final vertex by default. Keep each triangle's
// selected corner private. Its other two corners can borrow any identical XYZUV
// in the same texture span, even across a hard edge. Never rotate triangles.
export function flatDetail({ vertices, normals }, groups = [], first = false) {
  const count = vertices.length / 5;
  if (!count || count % 3 || count > 65535 || normals.length !== count * 3)
    throw Error("Invalid detail page");
  const spans = new Uint16Array(count);
  let span = 0;
  for (const group of groups)
    for (const [first, length] of group.spans)
      spans.fill(++span, first, first + length);
  const words = new Uint32Array(
    vertices.buffer,
    vertices.byteOffset,
    vertices.length,
  );
  const indices = new Uint16Array(count);
  const table = new Uint32Array(2 ** Math.ceil(Math.log2(count * 2)));
  const mask = table.length - 1;
  const origins = new Uint16Array(count);
  let used = 0;
  function add(i, privateCorner) {
    const p = i * 5;
    let h =
      Math.imul(words[p], 73856093) ^
      Math.imul(words[p + 1], 19349663) ^
      Math.imul(words[p + 2], 83492791) ^
      words[p + 3] ^
      words[p + 4] ^
      spans[i];
    h = (h ^ (h >>> 16)) & mask;
    while (table[h]) {
      const id = table[h] - 1,
        j = origins[id],
        q = j * 5;
      if (
        spans[i] === spans[j] &&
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
  for (let i = 0; i < used; i++) {
    const j = origins[i];
    for (let d = 0; d < 5; d++) points[i * 5 + d] = vertices[j * 5 + d];
    if (i < count / 3)
      for (let d = 0; d < 3; d++) faces[i * 3 + d] = normals[j * 3 + d];
  }
  return { vertices: points, normals: faces, indices };
}
