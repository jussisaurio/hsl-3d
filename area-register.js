// node area-register.js <folder> [tile ...] fetches the carriageways of the city
// into <folder>/areas, a folder outside the repository, about 21 MB for all tiles.
//
// City of Helsinki, register of public areas (Yleisten alueiden rekisteri), layer
// YLRE_Katu_ja_viherosat_ajorata_alue of kartta.hel.fi, CC BY 4.0. Read on 26
// December 2026, state of 25 December. Its areas are the carriageway itself,
// parking beside it, raised islands and the entries of plots, each with its edge
// on the kerb. Checked against the photographs in tasks/street-widths.md.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createCanvas } from "@napi-rs/canvas";
import { tileKeys } from "./building-survey.js";
import { localTile, tileSize } from "./domain/grid.js";
import { mercatorTile, projectMercator } from "./domain/mercator.js";

// Metres that a file reaches over the edges of its tile.
export const rim = 60;
const kindOf = (name) => /^Koroke/.test(name) ? "island" : /^Pysäköinti/.test(name) ? "parking" : /^Tontti/.test(name) ? "entry" : "road";

export function fetchAreas(folder, key) {
  const file = join(folder, "areas", key + ".json"), [west, south, east, north] = mercatorTile(key);
  mkdirSync(join(folder, "areas"), { recursive: true });
  if (existsSync(file)) return;
  execFileSync("curl", ["-fsS", "-A", "map-bake/1.0", "--retry", "3", "--max-time", "120", "--max-filesize", "60000000", "-o", file + ".part",
    "https://kartta.hel.fi/ws/geoserver/avoindata/wfs?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=avoindata:YLRE_Katu_ja_viherosat_ajorata_alue" +
    "&OUTPUTFORMAT=application/json&SRSNAME=EPSG:3857&PROPERTYNAME=geom,osan_id,alatyyppi,materiaali,osan_leveys" +
    `&BBOX=${west - rim},${south - rim},${east + rim},${north + rim},EPSG:3857`]);
  JSON.parse(readFileSync(file + ".part", "utf8"));
  renameSync(file + ".part", file);
}

// Areas of a tile as { kind, rings }, rings in metres of the tile.
export function streetAreas(folder, key) {
  const [column, row] = localTile(key), ox = column * tileSize, oz = row * tileSize;
  return JSON.parse(readFileSync(join(folder, "areas", key + ".json"), "utf8")).features.map(({ geometry, properties }) => ({
    kind: kindOf(properties.alatyyppi),
    rings: (geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates).flatMap((area) =>
      area.map((ring) => ring.map(([e, n]) => { const [x, z] = projectMercator(e, n); return [x - ox, z - oz]; }))),
  }));
}

// How much of each pixel of a square map the areas of one kind cover, 0 to 255.
// `scale` pixels to the metre, `shift` pixels from the corner of the tile.
export function areaMap(areas, kind, side, scale, shift = 0) {
  const c = createCanvas(side, side).getContext("2d");
  c.setTransform(scale, 0, 0, scale, shift, shift);
  for (const area of areas) {
    if (area.kind !== kind) continue;
    c.beginPath();
    for (const ring of area.rings) ring.forEach(([x, z], i) => c[i ? "lineTo" : "moveTo"](x, z));
    c.fill("evenodd");
  }
  const { data } = c.getImageData(0, 0, side, side);
  return Uint8Array.from({ length: side * side }, (_, i) => data[i * 4 + 3]);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [folder, ...only] = process.argv.slice(2);
  for (const key of only.length ? only : tileKeys()) fetchAreas(folder, key);
}
