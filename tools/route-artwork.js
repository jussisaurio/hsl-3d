import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { regionalMap, mapTiles, rasterTiles } from "../domain/map-frame.js";
import { shelterPoster } from "../domain/shelter-poster.js";
import { parseRouteFile } from "../domain/route-assets.js";

export const artworkRecord = "route-artwork.json";
export const pulseLevel = 11;
export const routeFiles = (root = "public") =>
  readdirSync(root + "/routes")
    .filter((name) => parseRouteFile(name))
    .sort();

function fingerprint(paths, read) {
  const hash = createHash("sha256");
  for (const path of paths) {
    const data = read(path);
    hash.update(JSON.stringify([path, data.length])).update(data);
  }
  return hash.digest("hex");
}

// Verify data inputs and published bytes without requiring identical
// system fonts or WebP encoders on every machine that builds the app.
export function artworkInputs(read = readFileSync) {
  const { west, north, east, south } = rasterTiles(regionalMap, pulseLevel);
  const vectors = [];
  for (let x = west; x < east; x++)
    for (let y = north; y < south; y++)
      vectors.push("public/vector/" + pulseLevel + "/" + x + "-" + y + ".pbf");
  return {
    routes: fingerprint(
      routeFiles().map((name) => "public/routes/" + name),
      read,
    ),
    stops: fingerprint(["public/stops.json"], read),
    district: fingerprint(
      mapTiles(shelterPoster.frame).map(
        ({ key }) => "public/tiles/" + key + ".pbf",
      ),
      read,
    ),
    region: fingerprint(vectors, read),
    projection: JSON.parse(JSON.stringify({ regionalMap, shelterPoster })),
  };
}

export function artworkOutputs(read = readFileSync) {
  const files = [
    "pulse-map.webp",
    "public/stop-map.webp",
    "public/stop-boards.json",
  ];
  return Object.fromEntries(
    files.map((path) => [path, fingerprint([path], read)]),
  );
}
