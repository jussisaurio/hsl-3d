import "./tools/in-turn.js";
import { stationTile } from "./domain/grid.js";
import {
  readFileSync as read,
  writeFileSync,
  existsSync,
  mkdirSync,
} from "node:fs";
import { nightRoom } from "./night-room.js";
const city = "public/city/";
const floats = (file) =>
  new Float32Array(Uint8Array.from(read(city + file + ".bin")).buffer);
const out = city + "night/";
mkdirSync(out, { recursive: true });
let count = 0,
  matched = 0;
for (const [key, { parts }] of Object.entries(
  JSON.parse(read(city + "index.json")),
)) {
  const meshes = Array.from({ length: parts }, (_, i) => floats(key + "-" + i));
  const pages = JSON.parse(
    read(city + "detail/" + (key === stationTile ? "index" : key) + ".json"),
  );
  const packed = [];
  for (const page of pages) {
    const file = "openings/" + page.key;
    if (!existsSync(city + file + ".bin")) continue;
    const data = floats(file);
    // Near and distant surveys need not use the same triangle boundaries.
    // Index the distant vertical walls and check the whole aperture.
    const cells = new Map();
    for (const [part, start, n] of page.ranges) {
      const m = meshes[part];
      for (let i = start * 5; i < (start + n) * 5; i += 15) {
        const x = m[i],
          y = m[i + 1],
          z = m[i + 2];
        const u = m[i + 5] - x,
          v = m[i + 6] - y,
          w = m[i + 7] - z;
        const a = m[i + 10] - x,
          b = m[i + 11] - y,
          c = m[i + 12] - z;
        const nx = v * c - w * b,
          nz = u * b - v * a;
        const length = Math.hypot(nx, nz);
        if (length < 0.01 || Math.abs(w * a - u * c) > 0.036 * length) continue;
        const l = nx / length,
          r = nz / length;
        const tri = {
          x,
          y,
          z,
          l,
          r,
          A: u * r - w * l,
          B: v,
          C: a * r - c * l,
          D: b,
        };
        for (
          let j = Math.floor((x + Math.min(0, u, a) - 0.5) / 8);
          j <= Math.floor((x + Math.max(0, u, a) + 0.5) / 8);
          j++
        )
          for (
            let k = Math.floor((z + Math.min(0, w, c) - 0.5) / 8);
            k <= Math.floor((z + Math.max(0, w, c) + 0.5) / 8);
            k++
          ) {
            const cell = j * 4096 + k;
            if (!cells.has(cell)) cells.set(cell, []);
            cells.get(cell).push(tri);
          }
      }
    }
    for (let i = 0; i < data.length; i += 8) {
      const [, x, y, z, nx, nz, w, h] = data.subarray(i, i + 8);
      const [energy, tone] = nightRoom(x, y, z);
      if (!energy) continue;
      count++;
      function supported(s, t) {
        const X = x + s * nz * w,
          Y = y + t * h,
          Z = z - s * nx * w;
        const cell = Math.floor(X / 8) * 4096 + Math.floor(Z / 8);
        return cells.get(cell)?.some(({ x, y, z, l, r, A, B, C, D }) => {
          if (
            Math.abs(nx * l + nz * r) < 0.998 ||
            Math.abs((X - x) * l + (Z - z) * r) > 0.12
          )
            return false;
          const p = (X - x) * r - (Z - z) * l,
            q = Y - y,
            den = A * D - B * C;
          const u = (p * D - q * C) / den,
            v = (q * A - p * B) / den;
          return u >= -0.0005 && v >= -0.0005 && u + v <= 1.0005;
        });
      }
      if (
        !supported(0, 0) ||
        !supported(0.45, 0.45) ||
        !supported(-0.45, 0.45) ||
        !supported(0.45, -0.45) ||
        !supported(-0.45, -0.45)
      )
        continue;
      matched++;
      packed.push(x, y, z, Math.atan2(nx, nz), w, h, energy, tone);
    }
  }
  writeFileSync(
    out + key + ".bin",
    new Uint8Array(new Float32Array(packed).buffer),
  );
  console.log(key, packed.length / 8);
}
console.log({ matched, count });
