import "./tools/in-turn.js";
import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
const atlas = createCanvas(1024, 1024),
  g = atlas.getContext("2d");
const labels = [
  "Mansikka",
  "Mustikka",
  "Lakka",
  "Herne",
  "Vadelma",
  "Puolukka",
  "Herukka",
  "Tyrni",
];
const banners = [
  "Tuoreet marjat",
  "TORIMARJAT",
  "Puutarhalta",
  "KESÄTORI",
  "Torin herkut",
  "Sataman marjat",
  "Kauppatori",
  "Helsinki",
];
const colors = [
  "#992b24",
  "#294653",
  "#365437",
  "#22353b",
  "#9c4125",
  "#342e4d",
  "#394b65",
  "#724d33",
];
g.textAlign = "center";
for (let i = 0; i < 8; i++) {
  g.save();
  g.translate(0, i * 128);
  g.fillStyle = i % 3 === 1 ? "#151d24" : i % 3 === 2 ? "#faca36" : "#fff6dc";
  g.fillRect(0, 0, 256, 128);
  g.fillStyle = i % 3 === 1 ? "#fff5cd" : "#2f2119";
  g.font = "bold italic 39px Arial";
  g.fillText(labels[i], 128, 48, 222);
  g.font = "bold italic 60px Georgia";
  g.fillText(["5", "6", "12", "4", "7", "4", "5", "9"][i] + " €", 92, 108);
  g.font = "italic 29px Arial";
  g.fillText(i === 4 ? "rasia" : "litra", 192, 100);
  g.translate(256, 0);
  g.fillStyle = colors[i];
  g.fillRect(0, 0, 768, 128);
  g.strokeStyle = "#eddfc2";
  g.lineWidth = 2;
  g.strokeRect(9, 8, 750, 112);
  g.fillStyle = "#fffae5";
  g.font = i % 2 ? "bold 68px Georgia" : "italic bold 75px Georgia";
  g.fillText(banners[i], 384, 87, 696);
  g.restore();
}
writeFileSync("public/torikauppa.webp", atlas.toBuffer("image/webp", 92));
