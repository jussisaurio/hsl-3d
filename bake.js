import "./tools/in-turn.js";
import { paintDecks, paintStreets } from "./street-raster.js";
import { bridgePart } from "./domain/monuments.js";
import { modelledPier } from "./domain/pier-area.js";
import { addDecks, deckHeight } from "./deck-height.js";
import { tileSize } from "./domain/grid.js";
import { createCanvas, Path2D } from "@napi-rs/canvas";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import fs from "node:fs";
import { saveTopic } from "./tile-props.js";
import { paintGlow } from "./shore-glow.js";
import { openYards, yardRows } from "./domain/yards.js";
import { kit } from "./domain/street-kit.js";
import { paintSquares } from "./square-glow.js";
// Lamps over the doors of suburban houses, which bake-yards.js has placed. They
// light the ground on the map, for the views beyond the reach of lamp-field.js.
const yards = openYards(new Uint8Array(fs.readFileSync("public/yards.bin")).buffer);
const doors = (key) => yardRows(yards.tile(key)?.pieces ?? new Uint8Array()).filter(({ kind }) => kind === kit.porch);
addDecks(JSON.parse(fs.readFileSync("public/decks.json")));
let seed = 123;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const trees = {},
  lights = {};
for (let file of fs.readdirSync("public/tiles")) {
  const [column, row] = file.match(/\d+/g).map((v, i) => (v - [9327, 4742][i]) * tileSize);
  const raised = (x, z) => deckHeight(x + column, z + row, 0, undefined, undefined, 3) > 0;
  const lamps = (lights[file.slice(0, -4)] = []);
  let grove = (trees[file.slice(0, -4)] = []);
  let layers = new VectorTile(
    new PbfReader(fs.readFileSync("public/tiles/" + file)),
  ).layers;
  let n = 1536,
    canvas = createCanvas(n, n),
    c = canvas.getContext("2d");
  c.scale(n / tileSize, n / tileSize);
  c.fillStyle = "#283146";
  c.fillRect(0, 0, tileSize, tileSize);
  function paths(key, fn) {
    let l = layers[key];
    for (let i = 0; i < l?.length; i++) {
      let f = l.feature(i),
        p = new Path2D(),
        a = f.loadGeometry();
      for (let ring of a) {
        for (let [j, v] of ring.entries()) {
          v.x *= tileSize / f.extent;
          v.y *= tileSize / f.extent;
          p[j ? "lineTo" : "moveTo"](v.x, v.y);
        }
      }
      fn(p, f.properties, a, f.type);
    }
  }
  function stroke(p, w, color) {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke(p);
  }
  function fill(p, color) {
    c.fillStyle = color;
    c.fill(p, "evenodd");
  }
  paths("landcover", (p, s) => {
    fill(p, s.class == "grass" ? "#193733" : "#112d2b");
    let [x, y, w, h] = p.getBounds();
    for (let i = 0; i < ((w - x) * (h - y)) / 48; i++) {
      let u = x + rand() * (w - x),
        v = y + rand() * (h - y);
      if (!c.isPointInPath(p, (u * n) / tileSize, (v * n) / tileSize)) continue;
      if (
        u > 0 &&
        v > 0 &&
        u < tileSize &&
        v < tileSize &&
        rand() < (s.class === "grass" ? 0.19 : 0.62)
      )
        grove.push(Math.round(u), Math.round(v));
      let r = 2 + rand() * 4,
        g = c.createRadialGradient(u - 1, v - 1, 0, u, v, r);
      g.addColorStop(0, "#2f5047");
      g.addColorStop(0.7, "#102926");
      g.addColorStop(1, "#0c1820aa");
      c.fillStyle = g;
      c.fillRect(u - r, v - r, 2 * r, 2 * r);
    }
  });
  const water = [];
  paths("water", (p) => {
    stroke(p, 1.15, "#1c2835");
    fill(p, "#081e38");
    water.push(p);
  });
  // The lamps of the last bake, which come out the same unless the streets change.
  paintGlow(c, water, column / tileSize, row / tileSize, tileSize);
  paintDecks({ c, paths, raised });
  paintStreets({
    c, paths, stroke, lamps, rand, raised, decked: (x, z) => modelledPier(x + column, z + row),
    highlight(u, v) {
      if (rand() < 0.4) {
        c.fillStyle = rand() < 0.5 ? "#ff5335" : "#ffffff";
        c.fillRect(u + 3, v + 3, 2, 1.5);
      }
    },
  });
  const houses = [];
  paths("building", (p, s, rings) => {
    if (!s.render_min_height && !bridgePart(column, row, rings[0])) {
      houses.push(p);
      c.save();
      for (let j = 1; j <= 4; j++) {
        c.translate(1.3, 1.1);
        stroke(p, j * 2.7, "#02061124");
        fill(p, "#02061135");
      }
      c.restore();
      stroke(p, 4, "#080c1866");
    }
  });
  // After the houses, whose shadows lie on the ground around them, and on land
  // only: the green of the water holds the light of the lamps ashore.
  c.save();
  for (const p of water) {
    const land = new Path2D();
    land.rect(-20, -20, tileSize + 40, tileSize + 40);
    land.addPath(p);
    c.clip(land, "evenodd");
  }
  for (const { x, z, yaw } of doors(file.slice(0, -4))) {
    const u = x - Math.sin(yaw) * 0.8, v = z + Math.cos(yaw) * 0.8;
    const g = c.createRadialGradient(u, v, 0, u, v, 7);
    g.addColorStop(0, "#ffb458c8");
    g.addColorStop(0.35, "#ff9f4490");
    g.addColorStop(1, "#ff851100");
    c.fillStyle = g;
    c.fillRect(u - 7, v - 7, 14, 14);
  }
  c.restore();
  // The squares last: their lamps shine on the shadow of the houses too.
  paintSquares(c, file.slice(0, -4), houses, water);
  const low = createCanvas(384, 384);
  low.getContext("2d").drawImage(canvas, 0, 0, 384, 384);
  fs.writeFileSync(
    "public/low/" + file.replace("pbf", "webp"),
    low.toBuffer("image/webp", 87),
  );
  fs.writeFileSync(
    "public/ground/" + file.replace("pbf", "webp"),
    canvas.toBuffer("image/webp", 90),
  );
}

saveTopic("grove", trees);
saveTopic("lamps", lights);
