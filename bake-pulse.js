import { pulseLevel, routeFiles } from "./tools/route-artwork.js";
import { parseRouteFile } from "./domain/route-assets.js";
import { project } from "./domain/grid.js";
import { regionalMap, rasterTiles } from "./domain/map-frame.js";
import { createCanvas, Path2D } from "@napi-rs/canvas";
import { PbfReader } from "pbf";
import { VectorTile } from "@mapbox/vector-tile";
import { readFileSync, writeFileSync } from "node:fs";
// Same projected grid as world.js, spanning the complete regional tiles.
// All inputs are local HSL route geometry and the project's OSM vector tiles.
const root = process.argv[2] || "public";
const level = pulseLevel;
const { west, north, east, south, size: metres } = rasterTiles(regionalMap, level);
const size = 320,
  canvas = createCanvas((east - west) * size, (south - north) * size),
  ctx = canvas.getContext("2d");
ctx.fillStyle = "#10273a";
ctx.fillRect(0, 0, canvas.width, canvas.height);
for (let x = west; x < east; x++)
  for (let y = north; y < south; y++) {
    const layers = new VectorTile(
      new PbfReader(readFileSync(root + "/vector/" + level + "/" + x + "-" + y + ".pbf")),
    ).layers;
    ctx.save();
    ctx.translate((x - west) * size, (y - north) * size);
    ctx.beginPath();
    ctx.rect(0, 0, size, size);
    ctx.clip();
    for (const key of [
      "landcover",
      "water",
      "transportation",
      "waterway",
      "place",
    ]) {
      const l = layers[key];
      for (let i = 0; i < l?.length; i++) {
        const f = l.feature(i),
          k = f.properties.class,
          scale = size / f.extent;
        if (key === "place") {
          const name = f.properties["name:fi"] || f.properties.name;
          if (
            process.argv.includes("--labels") &&
            [
              "Helsinki",
              "Kallio",
              "Kamppi",
              "Töölö",
              "Lauttasaari",
              "Espoo",
              "Pasila",
              "Malmi",
              "Itäkeskus",
              "Vuosaari",
              "Tapiola",
              "Leppävaara",
              "Tikkurila",
              "Vantaa",
              "Matinkylä",
              "Myyrmäki",
              "Suomenlinna",
              "Katajanokka",
              "Pitäjänmäki",
              "Herttoniemi",
              "Käpylä",
              "Helsinki-Vantaa",
              "Hakaniemi",
              "Helsingin keskusta",
              "Ruoholahti",
              "Kalasatama",
              "Hietalahti",
            ].includes(name)
          ) {
            const p = f.loadGeometry()[0][0];
            console.log(
              name,
              Math.round(regionalMap.west + (x - west + p.x / f.extent) * metres),
              Math.round(regionalMap.north + (y - north + p.y / f.extent) * metres),
            );
          }
          continue;
        }
        const path = new Path2D();
        for (const ring of f.loadGeometry()) {
          ring.forEach(({ x, y }, i) =>
            path[i ? "lineTo" : "moveTo"](x * scale, y * scale),
          );
        }
        if (key === "water" || key === "landcover") {
          ctx.fillStyle = key === "water" ? "#051323" : "#102f39";
          ctx.fill(path, "evenodd");
          if (key === "water") {
            ctx.strokeStyle = "#266078";
            ctx.lineWidth = 1;
            ctx.stroke(path);
          }
        } else {
          ctx.lineWidth = k === "rail" ? 1.5 : 0.85;
          ctx.strokeStyle =
            key === "waterway"
              ? "#1e4559"
              : k === "rail"
                ? "#365363"
                : "#1d3d50";
          ctx.stroke(path);
        }
      }
    }
    ctx.restore();
  }
const networks = new Map();
for (const file of routeFiles(root)) {
  const mode = parseRouteFile(file)?.mode;
  if (!mode) continue;
  if (!networks.has(mode)) networks.set(mode, new Path2D());
  const path = networks.get(mode);
  for (const { line } of JSON.parse(readFileSync(root + "/routes/" + file))) {
    let px, pz;
    for (const [lat, lon] of line) {
      const [sceneX, sceneZ] = project(lat, lon);
      const x = regionalMap.u(sceneX) * canvas.width,
        z = regionalMap.v(sceneZ) * canvas.height;
      if (Math.abs(x - px) + Math.abs(z - pz) < 0.5) continue;
      path[px === undefined ? "moveTo" : "lineTo"](x, z);
      px = x;
      pz = z;
    }
  }
}
ctx.lineJoin = "round";
for (const [mode, path] of networks) {
  ctx.lineWidth = mode === "bus" ? 1.12 : 2.1;
  ctx.strokeStyle = {
    bus: "#29516b",
    train: "#535274",
    metro: "#7a593f",
    tram: "#216965",
    ferry: "#246074",
  }[mode];
  ctx.stroke(path);
}
writeFileSync("pulse-map.webp", canvas.toBuffer("image/webp", 81));
