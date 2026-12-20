import { tileSize } from "./domain/grid.js";
import { createCanvas, Path2D } from "@napi-rs/canvas";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import fs from "node:fs";
let seed = 123;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const finishes = JSON.parse(fs.readFileSync("building-styles.json"));
const trees = {},
  lights = {};
for (let file of fs.readdirSync("public/tiles")) {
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
  paths("water", (p) => {
    stroke(p, 1.15, "#1c2835");
    fill(p, "#081e38");
  });
  paths("transportation", (p, s, a, t) => {
    if (s.class === "pier") stroke(p, 2.1, "#283143");
  });
  c.lineJoin = c.lineCap = "round";
  let roads = [];
  paths("transportation", (p, s, a, t) => {
    if (s.brunnel === "tunnel" || s.class === "ferry") return;
    let w = {
      motorway: 14,
      trunk: 13,
      primary: 12,
      secondary: 10,
      tertiary: 9,
      minor: 7,
      service: 4,
      path: 2,
      rail: 3,
      transit: 2,
    }[s.class];
    if (w) roads.push({ p, w, a });
  });
  for (let { p, w } of roads)
    if (w > 5) {
      stroke(p, w + 26, "#ff994514");
      stroke(p, w + 10, "#ffac551c");
      stroke(p, w + 2, "#bd855da0");
    }
  for (let { p, w } of roads) {
    stroke(
      p,
      w,
      w >= 9 ? "#674a41" : w > 5 ? "#483d3c" : w === 3 ? "#131a23" : "#434151",
    );
    if (w === 3) stroke(p, 1, "#ac9890");
    if (w > 7) {
      c.setLineDash([4, 5]);
      stroke(p, 0.75, "#ffd891");
      c.setLineDash([]);
    }
  }
  for (let { a, w } of roads)
    if (w > 5)
      for (let ring of a)
        for (let j = 1; j < ring.length; j++) {
          let { x, y } = ring[j - 1],
            dx = ring[j].x - x,
            dy = ring[j].y - y,
            d = Math.hypot(dx, dy);
          for (let k = 6; k < d; k += 22 + rand() * 16) {
            let u = x + (dx * k - dy * w * 0.45) / d,
              v = y + (dy * k + dx * w * 0.45) / d;
            if (u > 0 && v > 0 && u < tileSize && v < tileSize)
              lamps.push(
                Math.round(u),
                Math.round(v),
                Math.round(Math.atan2(dx, dy) * 100),
              );
            let g = c.createRadialGradient(u, v, 0, u, v, 10);
            g.addColorStop(0, "#ffffbe");
            g.addColorStop(0.12, "#ffc05fb5");
            g.addColorStop(1, "#ff851100");
            c.fillStyle = g;
            c.fillRect(u - 13, v - 13, 26, 26);
            c.fillStyle = "#fff5cb";
            c.fillRect(u - 1, v - 1, 2, 2);
            if (rand() < 0.4) {
              c.fillStyle = rand() < 0.5 ? "#ff5335" : "#ffffff";
              c.fillRect(u + 3, v + 3, 2, 1.5);
            }
          }
        }
  paths("building", (p, s) => {
    if (!s.render_min_height) {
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

for (const key of Object.keys(trees)) {
  const path = "public/props/" + key + ".json";
  const yards = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)).yards : undefined;
  fs.writeFileSync(
    path,
    JSON.stringify({ grove: trees[key], lamps: lights[key], finishes: finishes[key], yards }),
  );
}
