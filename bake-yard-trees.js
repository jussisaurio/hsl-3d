// Download only the four HSY canopy classes. One pixel per map metre.
import {
  readFileSync as read,
  existsSync,
  mkdirSync,
  renameSync,
  writeFileSync as save,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { loadImage, createCanvas, Path2D } from "@napi-rs/canvas";
import { VectorTile, classifyRings } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { alphabet } from "./building-style.js";
import { groundPack, coreGround } from "./ground-grid.js";
const cache = process.argv[2] || "/tmp/hsl-canopy";
mkdirSync(cache, { recursive: true });
const finishes = JSON.parse(read("building-styles.json"));
const tiles = Object.keys(finishes).filter((key) => {
  const [x, y] = key.split("-").map(Number);
  return (
    groundPack(x - 9327, y - 4742) !== coreGround &&
    [...finishes[key]].filter((c) => alphabet.indexOf(c) % 9 === 4).length >= 35
  );
});
const layers = ["2_10m", "10_15m", "15_20m", "yli20m"]
  .map((h) => "asuminen_ja_maankaytto:latvuspeitto_puusto_" + h + "_2024")
  .join(",");
const n = 1216;
for (const key of tiles) {
  const file = join(cache, key + ".png");
  if (existsSync(file)) continue;
  const [x, y] = key.split("-").map(Number);
  const box = [x - 8192, 8192 - y - 1, x - 8191, 8192 - y]
    .map((a) => (a * 40075016.68557849) / 16384)
    .join(",");
  const url =
    "https://kartta.hsy.fi/geoserver/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=" +
    layers +
    "&FORMAT=image/png&STYLES=&SRS=EPSG:3857&BBOX=" +
    box +
    "&WIDTH=1216&HEIGHT=1216&TRANSPARENT=true";
  execFileSync("curl", [
    "-fsSL",
    "--max-time",
    "80",
    "--retry",
    "1",
    url,
    "-o",
    file + ".part",
  ]);
  const image = await loadImage(read(file + ".part"));
  if (image.width !== n || image.height !== n) throw Error(key);
  renameSync(file + ".part", file);
  console.log("Downloaded", key);
}

// Use the land-cover classification for the crown height, not
// brightness in the aerial texture. Avoid introducing extra trees in
// mapped forests. Restrict inferred trunks to yards beside timber homes.
function raster(image) {
  const c = createCanvas(n, n).getContext("2d");
  c.drawImage(image, 0, 0);
  return c.getImageData(0, 0, n, n).data;
}
function yards(key) {
  const layers = new VectorTile(
    new PbfReader(read("public/tiles/" + key + ".pbf")),
  ).layers;
  const ctx = createCanvas(n, n).getContext("2d");
  ctx.lineJoin = ctx.lineCap = "round";
  function trace(rings, k) {
    const path = new Path2D();
    for (const ring of rings)
      for (let i = 0; i < ring.length; i++)
        path[i ? "lineTo" : "moveTo"](ring[i].x * k, ring[i].y * k);
    return path;
  }
  const walls = [];
  let index = 0;
  ctx.strokeStyle = "white";
  ctx.lineWidth = 36;
  for (let i = 0; i < layers.building.length; i++) {
    const f = layers.building.feature(i),
      p = f.properties;
    if (p.hide_3d || (p.render_height || 9) <= (p.render_min_height || 0))
      continue;
    for (const rings of classifyRings(f.loadGeometry())) {
      const path = trace(rings, n / f.extent);
      walls.push(path);
      if (alphabet.indexOf(finishes[key][index++]) % 9 === 4) ctx.stroke(path);
    }
  }
  if (index !== finishes[key].length) throw Error(key);
  ctx.strokeStyle = "black";
  ctx.lineWidth = 9;
  for (const path of walls) {
    ctx.fill(path, "evenodd");
    ctx.stroke(path);
  }
  for (const layer of [layers.water, layers.transportation]) {
    for (let i = 0; i < layer?.length; i++) {
      const f = layer.feature(i),
        p = f.properties;
      if (p.brunnel === "tunnel") continue;
      const path = trace(f.loadGeometry(), n / f.extent);
      ctx.lineWidth =
        {
          motorway: 17,
          trunk: 16,
          primary: 15,
          secondary: 13,
          tertiary: 12,
          minor: 10,
          service: 6,
          path: 3,
          rail: 5,
        }[p.class] ?? 5;
      ctx.lineWidth += 5;
      ctx.stroke(path);
      if (f.type === 3) ctx.fill(path, "evenodd");
    }
  }
  function exclude(x, z, r) {
    ctx.beginPath();
    ctx.arc(x, z, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const scattered = JSON.parse(read("public/props/" + key + ".json")).grove;
  for (let i = 0; i < scattered.length; i += 2)
    exclude(scattered[i], scattered[i + 1], 6.5);
  const file = "public/trees/" + key + ".bin";
  if (existsSync(file)) {
    const trees = read(file);
    for (let i = 0; i < trees.length; i += 6)
      exclude(trees.readUInt16LE(i) / 50, trees.readUInt16LE(i + 2) / 50, 9);
  }
  return ctx.getImageData(0, 0, n, n).data;
}
const totals = [0, 0, 0, 0];
for (const key of tiles) {
  const data = raster(await loadImage(join(cache, key + ".png")));
  const allowed = yards(key);
  const canopy = new Uint8Array(n * n);
  for (let i = 0; i < canopy.length; i++) {
    if (data[i * 4 + 3] < 170) continue;
    const level = Math.round((190 - data[i * 4 + 1]) / 30);
    if (
      level < 1 ||
      level > 4 ||
      Math.abs(data[i * 4] - 50) > 6 ||
      Math.abs(data[i * 4 + 2] - 40) > 6
    )
      throw Error("Check HSY style " + key);
    canopy[i] = level;
  }
  const candidates = [];
  for (let z = 6; z < n - 6; z++)
    for (let x = 6; x < n - 6; x++) {
      const i = z * n + x,
        h = canopy[i];
      if (!h || allowed[i * 4] < 240) continue;
      // Prefer local peaks with a solid core. Reject thin edges, hedges
      // and isolated specks. Resolve ties with a stable spatial hash.
      let score = 0,
        area = 0;
      for (let v = -3; v <= 3; v++)
        for (let u = -3; u <= 3; u++) {
          if (u * u + v * v > 10) continue;
          const value = canopy[i + v * n + u];
          if (value) {
            area++;
            score += value;
          }
        }
      if (area < 27) continue;
      candidates.push([
        x,
        z,
        h,
        score + 4 * h + (Math.imul(i, 2654435761) >>> 0) / 4294967296,
      ]);
    }
  const kept = [],
    filled = new Uint8Array(n * n);
  for (const [x, z, h] of candidates.sort((a, b) => b[3] - a[3])) {
    if (filled[x + z * n]) continue;
    const radius = 7 + h;
    for (let v = -radius; v <= radius; v++)
      for (let u = -radius; u <= radius; u++)
        if (x + u >= 0 && x + u < n && u * u + v * v < radius * radius)
          filled[x + u + (z + v) * n] = 1;
    const bits = x | (z << 11) | ((h - 1) << 22);
    kept.push(bits & 255, (bits >> 8) & 255, bits >>> 16);
    totals[h - 1]++;
  }
  const file = "public/props/" + key + ".json",
    props = JSON.parse(read(file));
  props.yards = kept.length ? Buffer.from(kept).toString("base64") : undefined;
  save(file, JSON.stringify(props));
  console.log(key, kept.length / 3);
}
console.log("Inferred trees by canopy height", totals);
