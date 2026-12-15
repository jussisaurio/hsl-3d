// Merge only identical position, UV and signed normalized normal bits.
// Run in the tile worker after repairs. Keep source triangle order so
// detail manifests and visibility bounds keep their original offsets.
export function indexSurvey(points, normals, scratch) {
  const count = points.length / 5;
  const bits = new Uint32Array(points.buffer, points.byteOffset, points.length);
  const faces = new Uint32Array(normals.buffer, normals.byteOffset, count);
  const mask = (1 << Math.ceil(Math.log2(count * 2))) - 1;
  const table = scratch ? scratch.table.fill(0, 0, mask + 1) : new Uint32Array(mask + 1);
  const ids = count <= 65535 ? new Uint16Array(count) : new Uint32Array(count);
  let used = 0;
  for (let i = 0; i < count; i++) {
    const p = i * 5;
    let h =
      Math.imul(bits[p], 73856093) ^
      Math.imul(bits[p + 1], 19349663) ^
      Math.imul(bits[p + 2], 83492791) ^
      bits[p + 3] ^
      bits[p + 4] ^
      faces[i];
    h = (h ^ (h >>> 16)) & mask;
    while (table[h]) {
      const j = table[h] - 1,
        q = j * 5;
      if (
        faces[i] === faces[j] &&
        bits[p] === bits[q] &&
        bits[p + 1] === bits[q + 1] &&
        bits[p + 2] === bits[q + 2] &&
        bits[p + 3] === bits[q + 3] &&
        bits[p + 4] === bits[q + 4]
      )
        break;
      h = (h + 1) & mask;
    }
    if (!table[h]) {
      const q = used * 5;
      for (let d = 0; d < 5; d++) bits[q + d] = bits[p + d];
      faces[used] = faces[i];
      table[h] = ++used;
    }
    ids[i] = table[h] - 1;
  }
  return {
    vertices: points.slice(0, used * 5),
    normals: normals.slice(0, used * 4),
    indices: used <= 65535 && count > 65535 ? new Uint16Array(ids) : ids,
  };
}
