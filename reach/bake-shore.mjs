// Derive a compact water barrier mask from the bundled OSM / OpenFreeMap tiles.
// Run from project root. No network or GTFS dependency.
import { createCanvas, Path2D } from "@napi-rs/canvas";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { layers, bytes } from "./shore.mjs";

export function crossing(p) {
  if (
    ["private", "no"].includes(p.access) ||
    ["no", "private", "use_sidepath"].includes(p.foot)
  )
    return false;
  if (p.class === "pier") return true;
  if (p.brunnel !== "bridge") return false;
  if (p.class === "path")
    return (
      ["footway", "path", "steps", "pedestrian"].includes(p.subclass) ||
      (p.subclass === "cycleway" && ["yes", "designated"].includes(p.foot))
    );
  return ["minor", "tertiary", "service", "secondary", "primary"].includes(
    p.class,
  );
}

export function bake(root = ".") {
  const mask = new Uint8Array(bytes);
  for (const { left, top, cols, rows, size, offset, zoom } of layers) {
    const ctx = createCanvas(size, size).getContext("2d");
    ctx.lineWidth = 1.75;
    ctx.lineCap = ctx.lineJoin = "round";
    for (let row = 0; row < rows; row++)
      for (let col = 0; col < cols; col++) {
        const dir = zoom === 14 ? "tiles" : "vector/" + zoom;
        const file =
          root +
          "/public/" +
          dir +
          "/" +
          (left + col) +
          "-" +
          (top + row) +
          ".pbf";
        const source = new VectorTile(new PbfReader(readFileSync(file))).layers;
        ctx.clearRect(0, 0, size, size);
        for (const id of ["water", "transportation"]) {
          const layer = source[id],
            water = id === "water";
          ctx.globalCompositeOperation = water
            ? "source-over"
            : "destination-out";
          for (let i = 0; i < layer?.length; i++) {
            const f = layer.feature(i);
            if (
              water
                ? f.type !== 3 || f.properties.class === "swimming_pool"
                : !crossing(f.properties)
            )
              continue;
            const path = new Path2D(),
              k = size / f.extent;
            for (const ring of f.loadGeometry()) {
              for (let j = 0; j < ring.length; j++) {
                const { x, y } = ring[j];
                if (j === 0) path.moveTo(x * k, y * k);
                else path.lineTo(x * k, y * k);
              }
              if (f.type === 3) path.closePath();
            }
            if (f.type === 3) ctx.fill(path, "evenodd");
            else ctx.stroke(path);
          }
        }
        const pixels = ctx.getImageData(0, 0, size, size).data;
        for (let y = 0; y < size; y++) {
          let i = 4 * y * size + 3;
          let at = offset + ((row * size + y) * cols * size + col * size) / 8;
          for (let x = 0; x < size; x += 8) {
            let flags = 0;
            for (let bit = 0; bit < 8; bit++, i += 4)
              if (pixels[i] >= 100) flags |= 1 << bit;
            mask[at++] = flags;
          }
        }
      }
  }
  return mask;
}
import { decode, transferLinks } from "./reach-engine.mjs";
import { pair, navigatorFor } from "./shore.mjs";
export function transferCosts(mask, stops) {
  const nav = navigatorFor(mask, stops),
    costs = {};
  transferLinks(stops, [], (i, j, d) => {
    if (i > j) return d;
    const length = nav.walk(nav.points[i], nav.points[j], d, 350);
    if (length > d) costs[pair(i, j)] = Number.isFinite(length) ? length : -1;
    return length;
  });
  return costs;
}
if (process.argv[1]?.endsWith("bake-shore.mjs")) {
  const mask = bake(process.argv[2] ?? ".");
  const { stops, sha256 } = await decode(
    readFileSync(new URL("./network.pack", import.meta.url)),
  );
  const costs = transferCosts(mask, stops);
  const meta = Buffer.from(JSON.stringify({ sha256, costs }));
  const pack = gzipSync(Buffer.concat([mask, meta]), { level: 6 });
  writeFileSync(new URL("./shore.pack", import.meta.url), pack);
  const values = Object.values(costs);
  console.log(
    pack.length,
    "bytes",
    values.filter((x) => x < 0).length,
    "blocked pairs",
    values.filter((x) => x >= 0).length,
    "detours",
  );
}
