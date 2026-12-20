import { mercatorTile } from "./domain/mercator.js";
import { bundledKeys, bundledTile } from "./domain/map-source.js";
import { tileSize, stationTile, localTile } from "./domain/grid.js";
// Bake licensed City of Helsinki imagery for all bundled map tiles.
// Usage: node bake-ortho.js /path/to/jpeg-cache [tile ...]
import { execFileSync } from "node:child_process";
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  mkdtempSync,
  renameSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createCanvas, loadImage, Path2D } from "@napi-rs/canvas";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";

const cache = process.argv[2] || mkdtempSync(join(tmpdir(), "hsl-ortho-"));
const output = "public/ortho";
const tiles = bundledKeys();
tiles.sort((a, b) => resolution(b) - resolution(a));
const requested = process.argv.slice(3);
for (const key of requested)
  if (!tiles.includes(key)) throw Error("Outside orthophoto area");
mkdirSync(cache, { recursive: true });
mkdirSync(join(output, "low"), { recursive: true });
function resolution(key) {
  const [x, y] = localTile(key);
  return x >= -1 && x <= 0 && y >= -1 && y <= 0 ? 4096 : 3072;
}
function download(key) {
  const dest = join(cache, key + ".jpg");
  if (existsSync(dest)) return dest;
  const bbox = mercatorTile(key).join(",");
  const n = resolution(key);
  const url =
    "https://kartta.hel.fi/ws/geoserver/avoindata/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=Ortoilmakuva_2025_5cm&STYLES=&FORMAT=image/jpeg&SRS=EPSG:3857&BBOX=" +
    bbox +
    "&WIDTH=" +
    n +
    "&HEIGHT=" +
    n;
  execFileSync("curl", [
    "-fsSL",
    "--max-time",
    "75",
    "--retry",
    "1",
    "--max-filesize",
    "4500000",
    url,
    "-o",
    dest + ".part",
  ]);
  const jpeg = readFileSync(dest + ".part");
  if (jpeg.readUInt16BE() !== 0xffd8)
    throw Error("Unexpected WMS reply: " + jpeg.subarray(0, 200));
  renameSync(dest + ".part", dest);
  console.log("Downloaded", key);
  return dest;
}
if (process.env.FETCH_ONLY) for (const key of requested.length ? requested : tiles) download(key);
// Blend out streets where captured traffic would conflict with live vehicles.
// A feathered mask leaves most parks, footways, piers, squares and roofs intact.
function mask(key) {
  const side = 1024,
    margin = 32;
  const canvas = createCanvas(side + 2 * margin, side + 2 * margin);
  const c = canvas.getContext("2d");
  c.translate(margin, margin);
  c.scale(side / tileSize, side / tileSize);
  c.lineJoin = c.lineCap = "round";
  const layers = new VectorTile(
    new PbfReader(readFileSync("public/tiles/" + key + ".pbf")),
  ).layers;
  function draw(layer, width) {
    if (!layer) return;
    for (let i = 0; i < layer.length; i++) {
      const f = layer.feature(i),
        p = f.properties;
      if (p.brunnel === "tunnel" || p.layer < 0) continue;
      const w = width(p);
      if (!w) continue;
      const k = tileSize / f.extent;
      const path = new Path2D();
      for (const ring of f.loadGeometry()) {
        for (let j = 0; j < ring.length; j++) {
          const x = ring[j].x * k,
            y = ring[j].y * k;
          if (f.type === 1) {
            path.moveTo(x + w / 2, y);
            path.arc(x, y, w / 2, 0, Math.PI * 2);
          } else path[j ? "lineTo" : "moveTo"](x, y);
        }
      }
      if (f.type !== 2) c.fill(path, "evenodd");
      if (f.type !== 1) {
        c.lineWidth = w;
        c.stroke(path);
      }
    }
  }
  draw(layers.water, () => 0.5);
  draw(layers.landuse, (p) => (p.class === "bus_station" ? 2 : 0));
  draw(layers.poi, (p) => (p.class === "parking" ? 20 : 0));
  const widths = {
    motorway: 17,
    trunk: 16,
    primary: 15,
    secondary: 13,
    tertiary: 12,
    minor: 10,
    service: 6,
    rail: 3.3,
  };
  draw(layers.transportation, (p) => widths[p.class] || 0);
  // Open-air parking alongside the Old Market Hall extends well beyond the POI.
  if (key === stationTile) c.fillRect(760, 964, 62, 81);
  const [x, y] = localTile(key);
  for (const [edge, [enabled, start]] of [
    [!bundledTile(x - 1, y), true],
    [!bundledTile(x + 1, y), false],
    [!bundledTile(x, y - 1), true],
    [!bundledTile(x, y + 1), false],
  ].entries()) {
    if (!enabled) continue;
    const vertical = edge > 1;
    const from = start ? 0 : tileSize,
      to = start ? 76 : tileSize - 76;
    const g = vertical
      ? c.createLinearGradient(0, from, 0, to)
      : c.createLinearGradient(from, 0, to, 0);
    g.addColorStop(0, "#000");
    g.addColorStop(1, "#0000");
    c.fillStyle = g;
    c.fillRect(-20, -20, tileSize + 40, tileSize + 40);
  }
  const soft = createCanvas(side, side),
    ctx = soft.getContext("2d");
  ctx.filter = "blur(1px)";
  ctx.drawImage(canvas, -margin, -margin);
  return soft;
}
async function bake(key) {
  const image = await loadImage(download(key));
  const n = resolution(key);
  if (image.width !== n || image.height !== n)
    throw Error(key + " invalid size");
  const matte = mask(key);
  for (const side of [n, 1024]) {
    const canvas = createCanvas(side, side);
    const c = canvas.getContext("2d");
    c.imageSmoothingQuality = "high";
    c.drawImage(image, 0, 0, side, side);
    c.globalCompositeOperation = "destination-out";
    c.drawImage(matte, 0, 0, side, side);
    // WebP stores alpha losslessly. A small number of levels preserves
    // a feathered street boundary without paying for every coverage bit.
    const pixels = c.getImageData(0, 0, side, side);
    const a = pixels.data;
    for (let i = 3; i < a.length; i += 4) a[i] = Math.round(a[i] / 17) * 17;
    c.putImageData(pixels, 0, 0);
    const bytes = canvas.encodeSync("webp", side === n ? 77 : 72);
    writeFileSync(join(output, side === n ? "" : "low", key + ".webp"), bytes);
    console.log(key, side, bytes.length);
  }
}
if (!process.env.FETCH_ONLY)
  for (const key of requested.length ? requested : tiles) await bake(key);
