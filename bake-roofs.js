// node bake-roofs.js writes one letter for each mapped building into
// public/props: the covering its roof shows in the 2025 orthophotos.
// Needs dwebp. Run it again after bake.js or when the footprints change.
import { execFileSync } from "node:child_process";
import { readFileSync as read, readdirSync as ls, writeFileSync as save } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import earcut from "earcut";
import { buildingFootprints } from "./building-footprints.js";
import { shades, toneLetter } from "./roof-tones.js";

const luma = (c) => c[0] * 0.26 + c[1] * 0.65 + c[2] * 0.09;
function photograph(key) {
  const pam = execFileSync("dwebp", ["-quiet", "-pam", "public/ortho/" + key + ".webp", "-o", "-"], { maxBuffer: 1 << 28 });
  const at = pam.indexOf("ENDHDR\n") + 7, size = +/WIDTH (\d+)/.exec(pam.subarray(0, at).toString())[1];
  return { data: pam.subarray(at), size };
}
function toneOf(samples) {
  samples.sort((a, b) => luma(a) - luma(b));
  // Leave out shaded slopes and dark gaps, then glints and skylights.
  const kept = samples.slice(samples.length * 0.35 | 0, (samples.length * 0.85 | 0) + 1);
  const mean = [0, 1, 2].map((k) => kept.reduce((sum, c) => sum + c[k], 0) / kept.length), level = Math.max(0.05, luma(mean));
  const warm = (mean[0] - mean[2]) / level, leaf = (2 * mean[1] - mean[0] - mean[2]) / level, rust = (mean[0] - mean[1]) / level;
  const family = rust > 0.17 || warm > 0.45 ? 2 : leaf > 0.075 && warm < 0.12 ? 1 : warm > 0.17 ? 3 : 0;
  // The same even exposure as paintOf in roof-frames.js.
  const even = 0.045 + 0.66 * Math.min(0.8, level);
  return toneLetter(family, Math.max(0, Math.min(shades - 1, Math.round((even - 0.12) / 0.042))));
}
const counts = {};
for (const file of ls("public/tiles").sort()) {
  if (!file.endsWith(".pbf")) continue;
  const key = file.slice(0, -4), path = "public/props/" + key + ".json", props = JSON.parse(read(path));
  const { building } = new VectorTile(new PbfReader(read("public/tiles/" + file))).layers;
  const photo = building && photograph(key);
  let codes = "";
  for (const { feature, rings } of buildingFootprints(building)) {
    const points = [], holes = [], samples = [], scale = photo.size / feature.extent;
    for (const ring of rings) {
      if (points.length) holes.push(points.length / 2);
      for (const p of ring.slice(0, -1)) points.push(p.x * scale, p.y * scale);
    }
    const corners = earcut(points, holes);
    for (let j = 0; j < corners.length; j += 3) {
      const [a, b, c] = corners.slice(j, j + 3).map((i) => [points[i * 2], points[i * 2 + 1]]);
      const area = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2, n = Math.min(300, Math.ceil(area / 6));
      for (let k = 1; k <= n; k++) {
        let r = (0.5 + k * 0.7549) % 1, s = (0.5 + k * 0.5698) % 1;
        if (r + s > 1) { r = 1 - r; s = 1 - s; }
        const x = a[0] + (b[0] - a[0]) * r + (c[0] - a[0]) * s | 0, y = a[1] + (b[1] - a[1]) * r + (c[1] - a[1]) * s | 0;
        const o = (Math.min(photo.size - 1, Math.max(0, y)) * photo.size + Math.min(photo.size - 1, Math.max(0, x))) * 4;
        const [R, G, B, A] = photo.data.subarray(o, o + 4);
        const level = Math.max(0.05, luma([R, G, B]) / 255);
        // Branches over small houses.
        if (A < 8 || ((R - B) / 255 / level > 0.12 && (2 * G - R - B) / 255 / level > 0.16)) continue;
        samples.push([R / 255, G / 255, B / 255]);
      }
    }
    const code = samples.length > 5 ? toneOf(samples) : "-";
    counts[code] = (counts[code] ?? 0) + 1;
    codes += code;
  }
  props.roofs = codes || undefined;
  save(path, JSON.stringify(props));
}
console.log(counts);
