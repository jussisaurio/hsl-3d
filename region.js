import { regionPixels, regionSheets, regionTiles } from "./domain/region-grid.js";
import { createCanvas, Path2D } from "@napi-rs/canvas";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import fs from "node:fs";
import { paintGlow } from "./shore-glow.js";
for (const { key, dx, dz } of regionSheets()) {
  const l = new VectorTile(
    new PbfReader(fs.readFileSync("region/" + key + ".pbf")),
  ).layers;
  const canvas = createCanvas(regionPixels, regionPixels),
    c = canvas.getContext("2d");
  c.fillStyle = "#19273b";
  c.fillRect(0, 0, regionPixels, regionPixels);
  for (const key of ["landuse", "landcover", "water", "transportation"]) {
    const water = [];
    for (let i = 0; i < l[key]?.length; i++) {
      const f = l[key].feature(i),
        s = f.properties,
        p = new Path2D();
      for (const line of f.loadGeometry())
        line.forEach(({ x, y }, j) =>
          p[j ? "lineTo" : "moveTo"](
            (x * regionPixels) / f.extent,
            (y * regionPixels) / f.extent,
          ),
        );
      if (key === "transportation") {
        const w = {
          primary: 1.55,
          secondary: 1.1,
          tertiary: 0.85,
          motorway: 2,
          trunk: 1.9,
          minor: 0.55,
          rail: 0.7,
        }[s.class];
        if (!w || s.brunnel === "tunnel") continue;
        c.lineWidth = w * 3.2;
        c.strokeStyle = "#ffae6026";
        c.stroke(p);
        c.lineWidth = w;
        c.strokeStyle =
          s.class === "rail" ? "#9db4cd" : w > 1 ? "#e1a569" : "#9e7e6a";
        c.stroke(p);
      } else {
        c.fillStyle =
          key === "water"
            ? "#091e38"
            : key === "landcover"
              ? "#15332f"
              : "#333b50";
        c.fill(p, "evenodd");
        if (key === "water") water.push(p);
      }
    }
    paintGlow(c, water, dx, dz, regionPixels / regionTiles);
  }
  fs.writeFileSync(
    "public/region/" + key + ".webp",
    canvas.toBuffer("image/webp", 90),
  );
}
