import { BufferGeometry, BufferAttribute } from "three";

// Write directly into the upload format. The 64 m backdrop gets its
// adaptive indices from clipRelief and never needs a normal attribute.
export function terrainMesh(span, steps, regional = false) {
  const stride = steps + 1,
    count = stride * stride;
  const xyz = new Float32Array(count * 3);
  const uv = new Float32Array(count * 2);
  const index = new Uint16Array(steps * steps * 6);
  const pitch = span / steps;
  let k = 0;
  for (let z = 0; z <= steps; z++) {
    for (let x = 0; x <= steps; x++) {
      const i = z * stride + x;
      xyz[3 * i] = x * pitch;
      xyz[3 * i + 2] = z * pitch;
      uv[2 * i] = x / steps;
      uv[2 * i + 1] = 1 - z / steps;
      if (regional || z === steps || x === steps) continue;
      index[k++] = i;
      index[k++] = i + stride;
      index[k++] = i + 1;
      index[k++] = i + stride;
      index[k++] = i + stride + 1;
      index[k++] = i + 1;
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(xyz, 3));
  geo.setAttribute("uv", new BufferAttribute(uv, 2));
  geo.setIndex(new BufferAttribute(index, 1));
  return geo;
}
