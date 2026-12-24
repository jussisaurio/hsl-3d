import { buildingFootprints } from "./building-footprints.js";
import { modelled } from "./domain/monuments.js";
import { regionPixels } from "./domain/region-grid.js";
import { tileKey, tileSize, bounds } from "./domain/grid.js";
import { openingRegions, regionAxis } from "./opening-region.js";
import { gzipSync, gunzipSync } from "node:zlib";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { columns, unpack } from "./terrain-grid.js";
import { core, surround, origin } from "./centre-grid.js";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import earcut from "earcut";
import { localHeight } from "./surface.js";
import { subdivisions } from "./surface.js";
import { readFileSync } from "node:fs";
import { readTopic } from "./tile-props.js";

export function centreTerrain(bytes) {
  const { heights } = unpack(gunzipSync(bytes));
  function encode(rectangles) {
    const delta = [];
    for (const [x0, z0, x1, z1] of rectangles) {
      for (let z = z0; z < z1; z++) {
        let left = 0,
          nw = 0;
        for (let x = x0; x < x1; x++) {
          const i = origin + z * columns + x;
          const north = z > z0 ? heights[i - columns] : 0;
          const d = heights[i] - left - north + nw;
          if (d < -127 || d > 127) delta.push(-128, d & 255, d >> 8);
          else delta.push(d);
          left = heights[i];
          nw = north;
        }
      }
    }
    return gzipSync(Buffer.from(delta), { level: 9 });
  }
  return [encode(core), encode(surround)];
}

export async function compactPhoto(bytes, size = 512, quality = 85) {
  const image = await loadImage(bytes);
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, 0, 0, size, size);
  return canvas.encode("webp", quality);
}

// A short-lived geometric LOD for downtown. Keep only positions, encoded
// in quarter metres. All surface attributes are derived by the shader.
export function cityStart() {
  const { heights } = unpack(gunzipSync(readFileSync("public/terrain.bin")));
  const parts = [];
  for (const [x, z] of [
    [0, 0],
    [-1, 0],
    [0, -1],
    [-1, -1],
  ]) {
    const key = tileKey(x, z);
    const tile = new VectorTile(
      new PbfReader(readFileSync("public/tiles/" + key + ".pbf")),
    );
    const grid = [];
    for (let j = 0; j <= subdivisions; j++)
      for (let i = 0; i <= subdivisions; i++)
        grid.push(
          heights[
            ((z - bounds.north) * subdivisions + j) * columns +
              (x - bounds.west) * subdivisions +
              i
          ] * 0.1,
        );
    const layer = tile.layers.building;
    const records = [];
    for (const { feature, height, base, rings } of buildingFootprints(layer, { heights: readTopic("heights")[key] })) {
      if (base > 0 || height < 5) continue;
      const scale = tileSize / feature.extent;
      // Modelled landmarks arrive with their own outline.
      if (modelled(key, rings[0].map((p) => ({ x: p.x * scale, y: p.y * scale })))) continue;
      const points = [],
        holes = [];
      let level = 0,
        count = 0;
      for (const ring of rings) {
        const out = [];
        for (let j = 0; j < ring.length - 1; j++) {
          const p = ring[j],
            a = out.at(-1),
            b = ring[j + 1];
          if (a) {
            const area = Math.abs(
              (p.x - a.x) * (b.y - a.y) - (p.y - a.y) * (b.x - a.x),
            );
            if (area * scale < 2.3 * Math.hypot(b.x - a.x, b.y - a.y))
              continue;
          }
          out.push(p);
        }
        if (out.length < 3) {
          if (!points.length) break;
          continue;
        }
        if (points.length) holes.push(points.length / 2);
        for (const p of out) {
          points.push(
            Math.round(p.x * scale * 4),
            Math.round(p.y * scale * 4),
          );
          level += localHeight(grid, p.x * scale, p.y * scale);
          count++;
        }
      }
      if (!count) continue;
      const tris = earcut(points, holes);
      if (!tris.length) continue;
      records.push(
        count,
        tris.length,
        holes.length,
        Math.round((level / count + height) * 4),
        ...points,
        ...holes,
        ...tris,
      );
    }
    const data = Int16Array.from(records);
    parts.push(
      Buffer.from(new Uint32Array([data.length]).buffer),
      Buffer.from(data.buffer),
    );
  }
  return gzipSync(Buffer.concat(parts), { level: 9 });
}

export async function openingPhoto(key, bytes) {
  const image = await loadImage(bytes);
  if (image.width !== regionPixels || image.height !== regionPixels) throw Error("Unexpected backdrop size");
  const [x,z] = openingRegions[key].map(regionAxis);
  const canvas = createCanvas(x.size,z.size);
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  const slices = ({size,split,edge}) => [[0,split,0,edge],[split,regionPixels-split,edge,size-edge]];
  for(const [u,w,a,b] of slices(x))
    for(const [v,h,c,d] of slices(z))
      ctx.drawImage(image,u,v,w,h,a,c,b,d);
  return canvas.encode("webp",87);
}
