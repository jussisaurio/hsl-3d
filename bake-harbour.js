import "./tools/in-turn.js";
import { mapFrame, rasterTiles } from "./domain/map-frame.js";
import { tileSize, originX, originZ } from "./domain/grid.js";
// North-up, in the same tiles as the city. Bake from the bundled
// OpenStreetMap / OpenFreeMap tiles, no external map requests at runtime.
import { createCanvas, Path2D } from "@napi-rs/canvas";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { readFileSync, writeFileSync } from "node:fs";
import { east, south, span } from "./ais-trail.js";

const size = 1024,
  canvas = createCanvas(size, size),
  ctx = canvas.getContext("2d");
const scale = size / span,
  unit = tileSize * scale;
ctx.fillStyle = "#223f50";
ctx.fillRect(0, 0, size, size);
const frame = mapFrame(east - span / 2, south - span / 2, span);
const bounds = rasterTiles(frame);
for (let x = bounds.west; x < bounds.east; x++)
  for (let y = bounds.north; y < bounds.south; y++) {
    const data = readFileSync("public/tiles/" + x + "-" + y + ".pbf");
    const { layers } = new VectorTile(new PbfReader(data));
    ctx.save();
    // Buffered vector tiles overlap. Clip to integer screen edges.
    const l = size / 2 + ((x - originX) * tileSize - east) * scale;
    const t = size / 2 + ((y - originZ) * tileSize - south) * scale;
    ctx.beginPath();
    ctx.rect(
      Math.round(l),
      Math.round(t),
      Math.round(l + unit) - Math.round(l),
      Math.round(t + unit) - Math.round(t),
    );
    ctx.clip();
    ctx.translate(l, t);
    for (const key of ["landcover", "water", "transportation"]) {
      const layer = layers[key];
      for (let i = 0; i < layer?.length; i++) {
        const f = layer.feature(i),
          kind = f.properties.class,
          k = unit / f.extent;
        if (
          key === "transportation" &&
          (![
            "secondary",
            "primary",
            "tertiary",
            "minor",
            "pier",
            "motorway",
            "trunk",
          ].includes(kind) ||
            f.properties.brunnel === "tunnel")
        )
          continue;
        const path = new Path2D();
        for (const ring of f.loadGeometry()) {
          ring.forEach(({ x, y }, i) =>
            path[i ? "lineTo" : "moveTo"](x * k, y * k),
          );
          if (f.type === 3) path.closePath();
        }
        if (key === "transportation") {
          ctx.strokeStyle = kind === "pier" ? "#567781" : "#3f5b69";
          ctx.lineWidth = kind === "minor" ? 0.85 : 1.55;
          ctx.stroke(path);
        } else if (f.type === 3) {
          ctx.fillStyle = key === "water" ? "#081e31" : "#1c474a";
          ctx.fill(path, "evenodd");
        }
      }
    }
    ctx.restore();
  }
writeFileSync("harbour-map.webp", canvas.toBuffer("image/webp", 86));
