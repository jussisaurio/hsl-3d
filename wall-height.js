// A single texel on all three corners means the city supplied no photo.
// Join adjacent vertical triangles by their shared survey vertices. Store
// floor-to-eaves height in unused V, tagging the placeholder with negative U.
import { wallStyle } from "./wall-style.js";
export function fitWalls(v, record, codes) {
  const finish = codes && wallStyle(codes);
  const links = new Map(),
    faces = [];
  function root(a) {
    while (a.parent) {
      a = a.parent;
    }
    return a;
  }
  for (let i = 0; i < v.length; i += 15) {
    const u = v[i + 3],
      t = v[i + 4];
    if (
      u < 0 ||
      u !== v[i + 8] ||
      u !== v[i + 13] ||
      t !== v[i + 9] ||
      t !== v[i + 14]
    )
      continue;
    const ax = v[i + 5] - v[i],
      az = v[i + 7] - v[i + 2],
      ay = v[i + 6] - v[i + 1];
    const bx = v[i + 10] - v[i],
      bz = v[i + 12] - v[i + 2],
      by = v[i + 11] - v[i + 1];
    if (
      Math.abs(ax * bz - az * bx) >
      0.16 * Math.hypot(ay * bz - az * by, ax * by - ay * bx)
    )
      continue;
    let a = { min: Infinity, max: -Infinity, size: 1 };
    for (let j = i; j < i + 15; j += 5) {
      const key = [u, t, v[j], v[j + 1], v[j + 2]].join(",");
      const prev = links.get(key);
      if (prev) {
        let b = root(prev);
        if (b !== a) {
          if (a.size < b.size) [a, b] = [b, a];
          b.parent = a;
          a.size += b.size;
          a.min = Math.min(a.min, b.min);
          a.max = Math.max(a.max, b.max);
        }
      }
      a.min = Math.min(a.min, v[j + 1]);
      a.max = Math.max(a.max, v[j + 1]);
      links.set(key, a);
    }
    faces.push({ i, a });
  }
  for (const { i, a } of faces) {
    const group = root(a);
    const { min, max } = group;
    if (max - min < 3) continue;
    const style = finish?.(group);
    record?.(i / 15, group);
    for (let j = i; j < i + 15; j += 5) {
      v[j + 3] = -1 - (style ?? v[j + 3]);
      v[j + 4] = (v[j + 1] - min) / (max - min);
    }
  }
}
