// Stable counting sort into 38 m cells along a Morton curve. Nearby
// triangles now share visibility bounds even on unsorted vector tiles.
function spread(sum) {
  let n = Math.min(31, Math.max(0, (sum / (38 * 3)) | 0));
  n = (n | (n << 4)) & 0x10f;
  n = (n | (n << 2)) & 0x133;
  return (n | (n << 1)) & 0x155;
}

export function packBuildings(data) {
  const { xyz, normals, uv, styles } = data;
  const length = xyz.length / 3;
  const order = new Uint32Array(length);
  const keys = new Uint16Array(length / 3);
  const offsets = new Uint32Array(1024);
  let count = 0;
  // Compact in place. A wall is emitted as ABC CDA. Test every
  // attribute before sharing corners so roof ridges and UV seams survive.
  function same(i, k) {
    const a = i * 3,
      b = k * 3,
      c = i * 2,
      d = k * 2;
    return (
      xyz[a] === xyz[b] &&
      xyz[a + 1] === xyz[b + 1] &&
      xyz[a + 2] === xyz[b + 2] &&
      normals[a] === normals[b] &&
      normals[a + 1] === normals[b + 1] &&
      normals[a + 2] === normals[b + 2] &&
      uv[c] === uv[d] &&
      uv[c + 1] === uv[d + 1] &&
      styles[c] === styles[d] &&
      styles[c + 1] === styles[d + 1]
    );
  }
  for (let i = 0; i < length; i += 3) {
    const j = 3 * i;
    const quad = i > 0 && same(i, order[i - 1]) && same(i + 2, order[i - 3]);
    const cell = quad
      ? keys[i / 3 - 1]
      : spread(xyz[j] + xyz[j + 3] + xyz[j + 6]) |
        (spread(xyz[j + 2] + xyz[j + 5] + xyz[j + 8]) << 1);
    keys[i / 3] = cell;
    offsets[cell] += 3;
    if (quad) {
      order[i] = order[i - 1];
      order[i + 2] = order[i - 3];
    }
    const start = quad ? i + 1 : i,
      end = quad ? i + 2 : i + 3;
    for (let k = start; k < end; k++) {
      order[k] = count;
      if (count !== k) {
        for (let t = 0; t < 3; t++) {
          xyz[count * 3 + t] = xyz[k * 3 + t];
          normals[count * 3 + t] = normals[k * 3 + t];
        }
        for (let t = 0; t < 2; t++) {
          uv[count * 2 + t] = uv[k * 2 + t];
          styles[count * 2 + t] = styles[k * 2 + t];
        }
      }
      count++;
    }
  }
  for (let i = 1; i < offsets.length; i++) offsets[i] += offsets[i - 1];
  const index =
    count < 65536 ? new Uint16Array(length) : new Uint32Array(length);
  for (let i = length - 3; i >= 0; i -= 3) {
    const dest = (offsets[keys[i / 3]] -= 3);
    index[dest] = order[i];
    index[dest + 1] = order[i + 1];
    index[dest + 2] = order[i + 2];
  }
  data.xyz = xyz.slice(0, count * 3);
  data.normals = normals.slice(0, count * 3);
  data.uv = uv.slice(0, count * 2);
  data.styles = styles.slice(0, count * 2);
  return index;
}
