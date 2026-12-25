import { clipIndexed } from "./domain/tile-clip.js";
// One sheet per tile, in the same order as the build's cityStart.
// Emit two vertices per ring point. The build already triangulated each
// roof, so no polygon processing or normal generation runs at startup.
export function* skylineTiles(bytes) {
  const data = new Int16Array(bytes);
  let i = 0;
  for (const [x, z] of [
    [0, 0],
    [-1, 0],
    [0, -1],
    [-1, -1],
  ]) {
    const length = (data[i++] & 65535) | (data[i++] << 16);
    const end = i + length;
    if (length < 0 || end > data.length) throw Error("Invalid skyline tile");
    let n = 0,
      m = 0;
    for (let j = i; j < end;) {
      const count = data[j],
        tris = data[j + 1];
      if (count < 3 || tris < 3) throw Error("Invalid skyline geometry");
      n += count * 2;
      m += tris + count * 6;
      j += 4 + 2 * count + data[j + 2] + tris;
    }
    const positions = new Float32Array(n * 3);
    const indices = n > 65535 ? new Uint32Array(m) : new Uint16Array(m);
    let v = 0,
      t = 0;
    while (i < end) {
      const count = data[i++],
        tris = data[i++],
        holes = data[i++],
        h = data[i++] * 0.25;
      const base = v / 3;
      const stops = i + 2 * count;
      let ring = 0,
        first = 0;
      for (let j = 0; j < count; j++) {
        const a = v / 3;
        const px = data[i++] * 0.25,
          pz = data[i++] * 0.25;
        positions[v++] = px;
        positions[v++] = h;
        positions[v++] = pz;
        positions[v++] = px;
        positions[v++] = -3;
        positions[v++] = pz;
        const close = j + 1 === (ring < holes ? data[stops + ring] : count);
        const b = close ? base + first * 2 : a + 2;
        indices[t++] = a + 1;
        indices[t++] = a;
        indices[t++] = b;
        indices[t++] = b;
        indices[t++] = b + 1;
        indices[t++] = a + 1;
        if (close) {
          first = j + 1;
          ring++;
        }
      }
      i += holes;
      for (let j = 0; j < tris; j += 3) {
        indices[t++] = base + data[i] * 2;
        indices[t++] = base + data[i + 2] * 2;
        indices[t++] = base + data[i + 1] * 2;
        i += 3;
      }
    }
    yield { x, z, ...clipIndexed(positions, indices) };
  }
}
