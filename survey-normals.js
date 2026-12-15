// Triangle soup with interleaved XYZ,UV. Compute flat normals before the
// renderer starts replacing triangle ranges with high-resolution pages.
export function faceNormals(v, packed = false, target, single = false) {
  // A signed, normalized four-byte attribute keeps the base atlas aligned
  // on mobile GPUs. Close survey replacements retain full float normals.
  const normals = packed
    ? target ?? new Int8Array((v.length / 5) * 4)
    : target ?? new Float32Array((v.length / 5) * 3);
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
    const nx = packed ? Math.round((127 * x) / length) : x / length;
    const ny = packed ? Math.round((127 * y) / length) : y / length;
    const nz = packed ? Math.round((127 * z) / length) : z / length;
    // Indexed flat detail assigns consecutive IDs to the private
    // corners. Only these vertices need normals.
    for (let j = 0; j < (single ? 1 : 3); j++) {
      normals[k++] = nx;
      normals[k++] = ny;
      normals[k++] = nz;
      if (packed) normals[k++] = 0;
    }
  }
  return normals;
}
