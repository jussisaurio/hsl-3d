import "./tools/in-turn.js";
import { headFinish } from "./domain/head-parts.js";
import { vehicleFinish } from "./domain/vehicle-finishes.js";
import { cabVolume } from "./domain/cab-volume.js";
import { coaches } from "./domain/coach.js";
import { closeModel } from "./cabin-model.js";
import { gzipSync } from "node:zlib";
import { writeFileSync } from "node:fs";

// 32 samples/metre. Trace in the straight coach before the front bogie
// articulates. A rim of empty voxels accommodates the curved windscreen.
const { width: W, height: H, depth: D, cells: total, scale, lower, overhang } = cabVolume;
const plane = W * H;
for (const [mode, layout] of Object.entries(coaches)) {
  const start = layout.nose;
  const { diffuser } = layout;
  const stripX = diffuser.offset * scale;
  const stripY = Math.floor((diffuser.height - diffuser.thickness / 2 - lower) * scale);
  const { position, coat } = closeModel(mode).body.attributes;
  const solid = new Uint8Array(total);
  const point = (i) => [
    position.getX(i) * scale + W * 0.5,
    (position.getY(i) - lower) * scale,
    (position.getZ(i) - start + overhang) * scale,
  ];
  // Rasterize sub-voxel triangle samples. Ignore glass and fallback eyes.
  // Include the head in its neutral position.
  for (let i = 0; i < position.count; i += 3) {
    const k = Math.floor(coat.getW(i));
    if (k === headFinish.fallback || k === vehicleFinish.glazing) continue;
    const a = point(i),
      b = point(i + 1),
      c = point(i + 2);
    if (
      [W, H, D].some(
        (d, j) =>
          Math.max(a[j], b[j], c[j]) < 0 || Math.min(a[j], b[j], c[j]) >= d,
      )
    )
      continue;
    const steps = Math.max(
      1,
      Math.ceil(
        1.9 *
          Math.max(
            ...a.map(
              (v, j) => Math.max(v, b[j], c[j]) - Math.min(v, b[j], c[j]),
            ),
          ),
      ),
    );
    for (let m = 0; m <= steps; m++)
      for (let n = 0; n <= steps - m; n++) {
        const u = m / steps,
          v = n / steps,
          t = 1 - u - v;
        const x = Math.floor(a[0] * t + b[0] * u + c[0] * v),
          y = Math.floor(a[1] * t + b[1] * u + c[1] * v),
          z = Math.floor(a[2] * t + b[2] * u + c[2] * v);
        if (x >= 0 && x < W && y >= 0 && y < H && z >= 0 && z < D)
          solid[x + y * W + z * plane] = 1;
      }
  }
  const volume = new Uint8Array(total * 4);
  // Empty guard bands keep a ray leaving one face from sampling the
  // next scanline (or the next slice) on the opposite side.
  const pad = 20,
    row = W + 2 * pad,
    slice = row * (H + 2 * pad);
  const padded = new Uint8Array(slice * (D + 2 * pad));
  const address = (x, y, z) => x + pad + (y + pad) * row + (z + pad) * slice;
  for (let z = 0; z < D; z++)
    for (let y = 0; y < H; y++)
      padded.set(
        solid.subarray(z * plane + y * W, z * plane + (y + 1) * W),
        address(0, y, z),
      );
  const rays = [];
  for (let i = 0; i < 96; i++) {
    const y = (i + 0.5) / 48 - 1,
      r = Math.sqrt(1 - y * y),
      a = i * 2.39996323;
    const x = r * Math.cos(a),
      z = r * Math.sin(a);
    const taps = [];
    for (let d = 1; d <= 19; d++)
      taps.push(
        Math.round(d * x) + row * Math.round(d * y) + slice * Math.round(d * z),
      );
    rays.push(taps);
  }
  // Trace to a finite emitter. End the ray before the lamp itself.
  function visible(x, y, z, tx, ty, tz) {
    const dx = tx - x,
      dy = ty - y,
      dz = tz - z;
    const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz)));
    for (let t = 1; t < steps - 1; t++) {
      const f = t / steps;
      if (
        solid[
          Math.round(x + dx * f) +
            Math.round(y + dy * f) * W +
            Math.round(z + dz * f) * plane
        ]
      )
        return 0;
    }
    return 1;
  }
  for (let z = 0; z < D; z++)
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const idx = x + y * W + z * plane;
        if (solid[idx]) continue;
        let occlusion = 0,
          sky = 0,
          bar = 0;
        const origin = address(x, y, z);
        for (const ray of rays)
          for (let t = 0; t < ray.length; t++) {
            if (padded[origin + ray[t]]) {
              occlusion += (1 - t / 19) ** 2;
              break;
            }
          }
        for (const side of [-1, 1])
          for (let i = 0; i < 21; i++) {
            const u = W * 0.5 + side * stripX,
              v = overhang * scale + i * 2.8;
            bar +=
              visible(x, y, z, u, stripY, v) /
              (1 + ((x - u) ** 2 + (y - stripY) ** 2 + (z - v) ** 2) / 1100);
          }
        // Low-discrepancy quadrature across the windscreen. A regular
        // grid imprints a staircase of duplicate shadows on the partition.
        for (let i = 0; i < 96; i++)
          sky += visible(
            x,
            y,
            z,
            8 + (i + 0.5) * 0.75,
            9 + ((i * 0.618034) % 1) * 32,
            0,
          );
        const p = idx * 4;
        volume[p] = Math.round(255 * (1 - occlusion / rays.length));
        volume[p + 1] = Math.round((255 * sky) / 96);
        volume[p + 2] = Math.min(255, Math.round((255 * bar) / 15));
        volume[p + 3] = 255;
      }
  // Filter lighting among unoccupied neighbours only. Dilate into the
  // surface skin to avoid dark speckling during trilinear interpolation.
  // Diffuse only through air for the first four passes. Fill the
  // surface afterwards, so no light travels through an opaque wall.
  for (let pass = 0; pass < 7; pass++) {
    const copy = volume.slice();
    for (let i = 0; i < total; i++) {
      if (pass < 4 ? solid[i] : copy[i * 4 + 3]) continue;
      let a = 0,
        b = 0,
        c = 0,
        n = 0;
      for (const delta of [0, 1, -1, W, -W, plane, -plane]) {
        if (
          (delta === -1 && i % W === 0) ||
          (delta === 1 && i % W === W - 1) ||
          (delta === -W && i % plane < W) ||
          (delta === W && i % plane >= plane - W)
        )
          continue;
        const j = (i + delta) * 4;
        if (!copy[j + 3]) continue;
        n++;
        a += copy[j];
        b += copy[j + 1];
        c += copy[j + 2];
      }
      if (!n) continue;
      volume[i * 4] = Math.round(a / n);
      volume[i * 4 + 1] = Math.round(b / n);
      volume[i * 4 + 2] = Math.round(c / n);
      volume[i * 4 + 3] = 255;
    }
  }
  // Pack into 16 bits, six for occlusion and five per light class.
  const data = new Uint8Array(total * 2);
  for (let i = 0; i < total; i++) {
    const v =
      ((volume[i * 4] >> 2) << 10) |
      ((volume[4 * i + 1] >> 3) << 5) |
      (volume[4 * i + 2] >> 3);
    data[i * 2] = v >>> 8;
    data[i * 2 + 1] = v & 255;
  }
  const compressed = gzipSync(data, { level: 9 });
  writeFileSync("public/" + mode + "-irradiance.bin", compressed);
  console.log(mode, compressed.length);
}
