import { PerspectiveCamera, Vector4 } from "three";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const source = readFileSync("optics.js", "utf8");
assert(source.includes("rayScale.value.set(m[0], m[5])"));
assert(source.includes("rayOrigin.value.set(m[12], m[13], m[14])"));
assert(source.includes("depthScale.value.set(m[11], m[15])"));
let count = 0,
  worst = 0;
for (const [w, h] of [
  [1766, 1096],
  [390, 844],
  [1921, 1081],
]) {
  for (const [fov, near] of [
    [45, 1],
    [86, 0.169],
    [54, 0.169],
  ]) {
    const camera = new PerspectiveCamera(fov, w / h, near, 90000);
    for (const shift of [0, 154]) {
      camera.setViewOffset(w, h, 0, shift, w, h);
      const inv = camera.projectionMatrixInverse,
        m = inv.elements;
      for (const depth of [0, 0.5, 0.9, 0.999, 0.99999, 1])
        for (const [x, y] of [
          [0.5, 0.5],
          [w - 0.5, h - 0.5],
          [w / 2, h / 2],
          [13.5, 241.5],
        ])
          for (let offset = -48; offset <= 48; offset++) {
            const u = x / w,
              v = y / h,
              a = offset / w,
              b = -offset / h;
            const ref = new Vector4(
              (u + a) * 2 - 1,
              (v + b) * 2 - 1,
              depth * 2 - 1,
              1,
            ).applyMatrix4(inv);
            const divisor = m[11] * (depth * 2 - 1) + m[15];
            const ray = [
              m[12] + m[0] * (2 * u - 1) + 2 * m[0] * a,
              m[13] + m[5] * (2 * v - 1) + 2 * m[5] * b,
              m[14],
            ];
            for (let k = 0; k < 3; k++)
              worst = Math.max(
                worst,
                Math.abs(ray[k] / divisor - ref.getComponent(k) / ref.w),
              );
            count++;
          }
    }
  }
}
assert(worst < 1e-8);
console.log("Perspective contact samples", count, "worst error (m)", worst);
