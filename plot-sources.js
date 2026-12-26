// Offline: fetch what bake-plots.js reads, for single tiles.
// node plot-sources.js <folder outside the repository> <tile ...>
//
// photographs/  the city's orthophotos of 2025 as they are, 5 cm to the pixel and
//               nothing masked (public/ortho holds a smaller copy without roads).
//               City of Helsinki, Urban Environment Division / City Survey Services,
//               https://hri.fi/data/en_GB/dataset/helsingin-ortoilmakuvat, CC BY 4.0
// landcover/    HSY's land cover of 2024 by class, half a metre to the pixel.
//               Helsingin seudun maanpeiteaineisto (c) HSY ja alueen kunnat 2024,
//               https://www.hsy.fi/maanpeiteaineisto/, CC BY 4.0
// outlines/     car parks and hedges, (c) OpenStreetMap contributors, ODbL 1.0
//
// A tile takes up to 85 MB. Read on 25 December 2026: 9324-4743. On 26 December:
// 9324-4744, 9323-4743, 9323-4742, 9324-4742, 9327-4739, 9326-4739, 9328-4739,
// 9324-4739, 9325-4739, 9324-4740,
// 9330-4740, 9330-4742, 9329-4740, 9329-4741, 9330-4741,
// 9323-4739, 9323-4741, 9323-4740,
// 9331-4739, 9333-4737 and 9333-4736.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { latitude, localTile, longitude, project, tileSize } from "./domain/grid.js";
import { mercatorTile } from "./domain/mercator.js";

// A tile is 6 by 6 pieces of 4096 pixels, 4.95 cm each.
export const parts = 6, partSide = 4096;
export const classes = Object.freeze({
  hard: "muu_vetta_lapaisematon_pinta", road: "paallystetty_tie", track: "paallystamaton_tie", bare: "paljas_maa", rock: "avokalliot",
  low: "muu_avoin_matala_kasvillisuus", tree2: "puusto_2_10m", tree10: "puusto_10_15m", tree15: "puusto_15_20m", tree20: "puusto_yli20m",
});
const wms = (service, layer, format, box, side) => `${service}?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=${layer}&STYLES=&FORMAT=image/${format}&SRS=EPSG:3857&BBOX=${box}&WIDTH=${side}&HEIGHT=${side}`;
function download(file, magic, ...how) {
  if (existsSync(file)) return;
  // The city's server now and then answers a good question with an error.
  for (let left = 3; ; left--) {
    execFileSync("curl", ["-fsS", "--max-time", "120", "--retry", "2", "--max-filesize", "30000000", ...how, "-o", file + ".part"]);
    if (readFileSync(file + ".part").subarray(0, magic.length).equals(Buffer.from(magic))) break;
    if (!left) throw Error("Not what was asked for: " + file);
    execFileSync("sleep", ["5"]);
  }
  renameSync(file + ".part", file);
}

export function fetchSources(folder, key) {
  const at = (kind) => { const path = join(folder, kind, key); mkdirSync(path, { recursive: true }); return path; };
  const [west, south, east, north] = mercatorTile(key), step = (east - west) / parts, high = (north - south) / parts;
  for (let j = 0; j < parts; j++) for (let i = 0; i < parts; i++)
    download(join(at("photographs"), `${i}-${j}.jpg`), [0xff, 0xd8], wms("https://kartta.hel.fi/ws/geoserver/avoindata/wms", "Ortoilmakuva_2025_5cm", "jpeg",
      [west + i * step, north - (j + 1) * high, west + (i + 1) * step, north - j * high], partSide));
  for (const [name, layer] of Object.entries(classes))
    download(join(at("landcover"), name + ".png"), [0x89, 0x50], wms("https://kartta.hsy.fi/geoserver/wms", `asuminen_ja_maankaytto:maanpeite_${layer}_2024`, "png", mercatorTile(key), 2 * tileSize) + "&TRANSPARENT=true");
  const [column, row] = localTile(key), rim = 20, x = column * tileSize, z = row * tileSize;
  const box = [latitude(z + tileSize + rim), longitude(x - rim), latitude(z - rim), longitude(x + tileSize + rim)].map((v) => v.toFixed(6));
  download(join(at("outlines"), "osm.json"), "{", "-A", "map-bake/1.0", "--data-urlencode",
    `data=[out:json][timeout:60];(way[amenity=parking](${box});way[barrier=hedge](${box}););out geom;`, "https://overpass-api.de/api/interpreter");
}

// The photograph of a tile, or of a square of it in metres, as RGBA.
export async function photograph(folder, key, side, [left, top, across] = [0, 0, tileSize]) {
  const c = createCanvas(side, side).getContext("2d"), scale = side / across, step = tileSize / parts;
  c.imageSmoothingQuality = "high";
  for (let j = 0; j < parts; j++) for (let i = 0; i < parts; i++) {
    const x = i * step - left, z = j * step - top;
    if (x < across && z < across && x + step > 0 && z + step > 0)
      c.drawImage(await loadImage(join(folder, "photographs", key, `${i}-${j}.jpg`)), x * scale, z * scale, step * scale, step * scale);
  }
  return c.getImageData(0, 0, side, side).data;
}
// How much of each pixel a class covers, 0 to 255, on the grid of the cover map:
// `scale` pixels for a metre and the outer pixels on the edge of the tile.
export async function landCover(folder, key, side, scale) {
  const out = {};
  for (const name of Object.keys(classes)) {
    const c = createCanvas(side, side).getContext("2d");
    c.setTransform(scale, 0, 0, scale, 0.5, 0.5);
    c.imageSmoothingQuality = "high";
    c.drawImage(await loadImage(join(folder, "landcover", key, name + ".png")), 0, 0, tileSize, tileSize);
    const { data } = c.getImageData(0, 0, side, side);
    // The first row and column lie half outside the picture and come out empty.
    const inside = (i) => Math.max(1, Math.floor(i / side)) * side + Math.max(1, i % side);
    out[name] = Uint8Array.from({ length: side * side }, (_, i) => data[inside(i) * 4 + 3]);
  }
  return out;
}
// Mapped car parks in the open and hedges, in metres of the tile.
export function outlines(folder, key) {
  const [column, row] = localTile(key), carParks = [], hedges = [];
  for (const { tags, geometry } of JSON.parse(readFileSync(join(folder, "outlines", key, "osm.json"))).elements) {
    if (!geometry) continue;
    const line = geometry.map(({ lat, lon }) => { const [x, z] = project(lat, lon); return [x - column * tileSize, z - row * tileSize]; });
    if (tags.barrier === "hedge") hedges.push(line);
    else if (tags.amenity === "parking" && !/underground|multi-storey|rooftop/.test(tags.parking ?? "")) carParks.push(line);
  }
  return { carParks, hedges };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [folder, ...keys] = process.argv.slice(2);
  for (const key of keys) fetchSources(folder, key);
}
