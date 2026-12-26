import fs from "node:fs";
import { createCanvas, ImageData, Path2D } from "@napi-rs/canvas";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { bundledBounds, tileKey, tileSize } from "./domain/grid.js";
import { readTopic } from "./tile-props.js";

// Only for the bakes. How much light of the street lamps reaches the water,
// painted into the green of the water on the night maps. The shader finds it
// where it looks up the ground anyway. One field for the whole bundled area,
// so that lamps shine across the edges of the tiles.
const cells = 96, step = tileSize / cells, reach = 460;
const { west, east, north, south } = bundledBounds;
const width = (east - west) * cells, height = (south - north) * cells;
// The darkest and the brightest green of water at night. sea-shader.js reads it.
export const dark = 30;
const lit = 100;

function survey() {
  const wet = new Uint8Array(width * height), walls = new Uint8Array(width * height), lamps = new Float32Array(width * height);
  const lights = readTopic("lamps");
  for (let row = north; row < south; row++)
    for (let column = west; column < east; column++) {
      const key = tileKey(column, row), x = (column - west) * cells, y = (row - north) * cells;
      const { layers } = new VectorTile(new PbfReader(fs.readFileSync("public/tiles/" + key + ".pbf")));
      for (const [name, map] of [["water", wet], ["building", walls]]) {
        const canvas = createCanvas(cells, cells), c = canvas.getContext("2d");
        for (let i = 0; i < layers[name]?.length; i++) {
          const f = layers[name].feature(i), p = new Path2D(), k = cells / f.extent;
          for (const ring of f.loadGeometry()) for (const [j, v] of ring.entries()) p[j ? "lineTo" : "moveTo"](v.x * k, v.y * k);
          c.fill(p, "evenodd");
        }
        const { data } = c.getImageData(0, 0, cells, cells);
        for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) map[(y + j) * width + x + i] = data[4 * (j * cells + i) + 3];
      }
      const list = lights[key] ?? [];
      for (let i = 0; i < list.length; i += 3)
        lamps[(y + Math.min(cells - 1, Math.floor(list[i + 1] / step))) * width + x + Math.min(cells - 1, Math.floor(list[i] / step))]++;
    }
  return { wet, walls, lamps };
}

// 0 to 1 for every cell of water, and for the cell of land next to it.
export function shoreGlow({ wet, walls, lamps } = survey()) {
  const glow = new Float32Array(width * height), span = Math.ceil(reach / step), near = [];
  for (let j = -span; j <= span; j++)
    for (let i = -span; i <= span; i++) {
      const r = Math.hypot(i, j) * step;
      if (r < reach) near.push([i, j, (1 - (r / reach) ** 2) ** 2 / (1 + (r / 38) ** 2) ** .75]);
    }
  const wetNear = (i, j) => {
    for (let b = Math.max(0, j - 1); b <= Math.min(height - 1, j + 1); b++)
      for (let a = Math.max(0, i - 1); a <= Math.min(width - 1, i + 1); a++) if (wet[b * width + a]) return true;
  };
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      if (!wetNear(x, y)) continue;
      let sum = 0;
      for (const [i, j, weight] of near) {
        const a = x + i, b = y + j;
        if (a < 0 || b < 0 || a >= width || b >= height || !lamps[b * width + a]) continue;
        // Rows of houses stop the light of the streets behind them.
        let house = 0;
        const steps = Math.max(Math.abs(i), Math.abs(j));
        for (let k = 1; k < steps; k++) house += walls[Math.round(y + j * k / steps) * width + Math.round(x + i * k / steps)] > 127;
        sum += lamps[b * width + a] * weight * Math.exp(-house * .55);
      }
      // The water beyond the bundled tiles knows no lamps.
      const rim = Math.min(x, y, width - 1 - x, height - 1 - y) * step;
      glow[y * width + x] = (1 - Math.exp(-.14 * sum)) * Math.min(1, rim / 260);
    }
  return glow;
}

let sheet;
function glowSheet() {
  if (sheet) return sheet;
  const glow = shoreGlow(), data = new Uint8ClampedArray(4 * width * height);
  for (let i = 0; i < glow.length; i++) data.set([8, dark + (lit - dark) * glow[i], 56, 255], 4 * i);
  sheet = createCanvas(width, height);
  sheet.getContext("2d").putImageData(new ImageData(data, width, height), 0, 0);
  return sheet;
}
// `c` draws with `scale` units to a tile, its corner `column` and `row` tiles from
// the station. `water` holds the wet paths.
export function paintGlow(c, water, column, row, scale) {
  if (!water.length) return;
  const clip = new Path2D();
  for (const p of water) clip.addPath(p);
  c.save();
  c.clip(clip, "evenodd");
  c.imageSmoothingEnabled = true;
  c.imageSmoothingQuality = "high";
  c.drawImage(glowSheet(), (west - column) * scale, (north - row) * scale, (east - west) * scale, (south - north) * scale);
  c.restore();
}
