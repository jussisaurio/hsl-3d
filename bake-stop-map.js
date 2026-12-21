import { routeFiles } from "./tools/route-artwork.js";
import { parseRouteFile } from "./domain/route-assets.js";
import { shelterPoster as paper } from "./domain/shelter-poster.js";
import { mapTiles } from "./domain/map-frame.js";
import { tileSize, project } from "./domain/grid.js";
import { createCanvas, Path2D } from "@napi-rs/canvas";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import fs from "node:fs";

// A single printed neighbourhood map shared by central shelters. The pin
// is added in the fragment shader from the position of each display.
const { width, height, frame, scale } = paper;
const canvas = createCanvas(width, height),
  c = canvas.getContext("2d");
c.fillStyle = "#ffffff";
c.fillRect(0, 0, width, height);
c.fillStyle = "#006fa6";
c.fillRect(0, 0, width, 117);
function label(text, x, y, font, color) {
  c.font = font + "px Arial";
  c.fillStyle = color;
  c.fillText(text, x, y);
}
label("Helsinki", 36, 78, "bold 62", "white");
label("Keskusta  /  Centrum", 530, 75, 42, "white");
c.save();
c.beginPath();
c.rect(paper.left, paper.top, paper.mapWidth, paper.mapHeight);
c.clip();
c.translate(paper.x(0), paper.y(0));
c.scale(scale, scale);
c.fillStyle = "#f1ede4";
c.fillRect(frame.west, frame.north, frame.width, frame.height);
for (const { key, u, v } of mapTiles(frame)) {
  const layers = new VectorTile(
    new PbfReader(fs.readFileSync("public/tiles/" + key + ".pbf")),
  ).layers;
  c.save();
  c.translate(frame.x(u), frame.z(v));
  c.beginPath();
  c.rect(0, 0, tileSize, tileSize);
  c.clip();
  for (let [key, color] of [
    ["landcover", "#c3dca5"],
    ["water", "#98d2ed"],
    ["building", "#cec7bc"],
    ["transportation", "#fff"],
  ]) {
    const layer = layers[key];
    for (let k = 0; k < layer?.length; k++) {
      let f = layer.feature(k),
        p = new Path2D(),
        s = tileSize / f.extent;
      for (const ring of f.loadGeometry())
        ring.forEach(({ x, y }, n) => p[n ? "lineTo" : "moveTo"](x * s, y * s));
      if (key === "transportation") {
        if (f.properties.brunnel === "tunnel" || f.properties.class === "ferry")
          continue;
        c.lineWidth = ["trunk", "primary", "secondary"].includes(
          f.properties.class,
        )
          ? 17
          : 6;
        c.strokeStyle = f.properties.class === "rail" ? "#ada7a2" : color;
        c.stroke(p);
      } else {
        c.fillStyle = color;
        c.fill(p, "evenodd");
      }
    }
  }
  c.restore();
}
function xy([lat, lon]) {
  return project(lat, lon);
}
const occupied = [],
  symbols = [];
c.lineJoin = c.lineCap = "round";
for (const [mode, color] of [
  ["tram", "#008258"],
  ["metro", "#ed6206"],
]) {
  const path = new Path2D();
  for (const file of routeFiles().filter(
    (f) => parseRouteFile(f)?.mode === mode,
  )) {
    const variants = JSON.parse(fs.readFileSync("public/routes/" + file));
    for (const route of variants) {
      route.line.forEach((v, n) => path[n ? "lineTo" : "moveTo"](...xy(v)));
      for (let stop of route.stops ?? []) {
        let [x, y] = xy(stop);
        if (
          x < frame.west ||
          x > frame.x(1) ||
          y < frame.north ||
          y > frame.z(1) ||
          symbols.some(([a, b]) => Math.hypot(x - a, y - b) < 30)
        )
          continue;
        symbols.push([x, y, stop[2], color]);
      }
    }
  }
  c.strokeStyle = color;
  c.lineWidth = mode === "metro" ? 14 : 8;
  c.stroke(path);
}
for (const [x, y, , color] of symbols) {
  c.beginPath();
  c.arc(x, y, 10, 0, Math.PI * 2);
  c.fillStyle = "white";
  c.fill();
  c.strokeStyle = color;
  c.lineWidth = 4;
  c.stroke();
}
c.font = "bold 39px Arial";
const printed = new Set();
for (const [x, y, text] of symbols.reverse()) {
  if (!text || printed.has(text)) continue;
  const width = c.measureText(text).width;
  for (const start of [x + 18, x - 18 - width]) {
    if (
      start < frame.west + 25 ||
      start + width > frame.x(1) - 25 ||
      y < frame.north + 35 ||
      y > frame.z(1) - 35 ||
      occupied.some(
        ([a, b, w]) =>
          Math.abs(y - b) < 56 && a + w + 23 > start && a < start + width + 23,
      )
    )
      continue;
    printed.add(text);
    occupied.push([start, y, width]);
    c.strokeStyle = "#ffffff";
    c.lineWidth = 10;
    c.strokeText(text, start, y + 12);
    c.fillStyle = "#163852";
    c.fillText(text, start, y + 12);
    break;
  }
}
c.restore();
for (const [x, color, name] of [
  [28, "#008258", "Raitiovaunu / Spårvagn"],
  [551, "#ed6206", "Metro"],
]) {
  c.fillStyle = color;
  c.fillRect(x, 1452, 76, 11);
  label(name, x + 93, 1469, "bold 28", "#1e384a");
}
label(
  "© OpenStreetMap contributors  ·  OpenFreeMap  ·  HSL / Digitransit",
  30,
  1510,
  22,
  "#526272",
);
fs.writeFileSync("public/stop-map.webp", canvas.toBuffer("image/webp", 92));
console.log(occupied.length, "labels", symbols.length, "stops");
