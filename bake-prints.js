// Original shop graphics. The horizontal sheets fit Kasarmitori's measured
// 43:36 lightboxes. Four pixels of safe area separate adjacent mip chains.
import "./tools/in-turn.js";
import { createCanvas } from "@napi-rs/canvas";
import { writeFile } from "node:fs/promises";
const sheet = createCanvas(1536, 640),
  c = sheet.getContext("2d");
const ivory = "#f7edd1",
  navy = "#0b3145",
  green = "#0b5749",
  black = "#1c2528",
  gold = "#ffc852";
function rect(x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function oval(x, y, w, h, color, angle = 0) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
  c.fill();
}
function text(s, x, y, size, color, weight = "900", max = 342) {
  c.font = weight + " " + size + "px Arial, sans-serif";
  c.fillStyle = color;
  c.fillText(s, x, y, max);
}
function paper(i, bg) {
  c.restore();
  c.save();
  c.translate((i % 4) * 384, Math.floor(i / 4) * 320);
  c.beginPath();
  c.rect(0, 0, 384, 320);
  c.clip();
  rect(0, 0, 384, 320, bg);
}
function leaf(x, y, theta, col) {
  c.save();
  c.translate(x, y);
  c.rotate(theta);
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(25, -58, 101, -36);
  c.quadraticCurveTo(78, 13, 0, 0);
  c.fill();
  rect(2, -2, 62, 2, "#c7c97c");
  c.restore();
}
function coffee(x, y, r) {
  c.save();
  c.translate(x, y);
  c.rotate(-0.53);
  c.scale(r, r);
  oval(0, 15, 111, 111, "#55271e55");
  oval(0, 0, 108, 108, ivory);
  oval(0, 0, 87, 87, "#c4b998");
  oval(0, 6, 69, 69, "#766553");
  rect(54, -13, 36, 26, "#fffcdd");
  oval(0, 0, 67, 67, "#fff9e6");
  oval(0, 0, 60, 60, "#c57836");
  oval(0, 0, 53, 53, "#462315");
  for (let i = 0; i < 53; i++)
    oval(55 * Math.cos(i), 55 * Math.sin(i), (i % 4) * 0.7, 1.3, "#f7d197");
  c.restore();
}
c.save();
paper(0, "#f2eee0");
for (let j = 0; j < 5; j++)
  leaf(-40 + j * 98, 352, -0.7 - j * 0.25, j % 2 ? green : "#62a540");
text("S-MARKET", 28, 168, 67, "#0e4774", "italic 900");
text("K A S A R M I T O R I", 88, 203, 19, green);
paper(1, "#164f41");
text("Aamusta", 19, 83, 72, ivory);
text("iltaan.", 19, 148, 72, gold);
coffee(281, 241, 0.95);
text("KAHVI", 24, 269, 21, ivory);
text("KAFFE", 25, 289, 14, ivory);
paper(2, "#f7c140");
for (let i = 0; i < 4; i++) {
  let x = [196, 280, 381, 308][i],
    y = [296, 188, 281, 347][i];
  oval(x, y, 68, 71, i % 2 ? "#ef6521" : "#da4826");
  oval(x - 15, y - 14, 50, 51, "#fa8a27");
  oval(x - 2, y - 46, 8, 4, green);
  leaf(x - 3, y - 46, i % 2 ? -0.5 : 3.74, green);
}
text("Raikasta", 22, 85, 66, navy);
text("HEDELMÄT   /   FRUKT", 26, 124, 16, navy);
paper(3, "#86372a");
for (let i = 0; i < 3; i++) {
  c.save();
  c.translate(83 + i * 110, 290 - i * 12);
  c.rotate(0.44);
  oval(0, 0, 56, 122, "#69351d");
  oval(-4, -6, 51, 118, "#d98a40");
  for (let j = 0; j < 5; j++) oval(-6, j * 33 - 76, 33, 6, "#ffce87", -0.45);
  c.restore();
}
text("Leipää.", 23, 109, 100, ivory);
text("LEIPOMO   /   BAGERI", 28, 140, 17, ivory);
paper(4, "#ece4da");
for (let i = 0; i < 25; i++) {
  const x = 185 + Math.sin(i * 12.01) * 182,
    y = 200 + Math.cos(i * 6.96) * 83;
  oval(x, y, 36, 36, navy);
  oval(x - 3, y - 4, 33, 32, "#395477");
  oval(x - 11, y - 14, 9, 7, "#182a3f");
  oval(x + 11, y - 19, 9, 4, "#7f98ac", 0.56);
}
text("Mustikka", 20, 79, 72, navy);
leaf(88, 247, 2.1, green);
leaf(255, 131, 0.7, green);
paper(5, "#db612d");
coffee(270, 202, 1.08);
text("Kahvi", 18, 81, 79, ivory);
text("& tee", 18, 145, 60, black);
text("KAFFE", 22, 264, 22, ivory);
text("OCH TE", 22, 287, 19, ivory);
paper(6, "#efd999");
text("HELSINKI", 21, 75, 72, black);
for (let i = 0; i < 8; i++)
  rect(i * 52, 104 + (i % 3) * 13, 48, 171, i % 2 ? "#b65c39" : "#c48158");
rect(0, 248, 384, 72, navy);
rect(36, 139, 337, 121, green);
rect(36, 139, 337, 12, ivory);
for (let i = 0; i < 7; i++) rect(44 + i * 47, 160, 40, 44, navy);
rect(36, 215, 337, 7, gold);
oval(56, 240, 6, 6, ivory);
text("RAITIOVAUNU   /   SPÅRVAGN", 23, 296, 15, ivory);
paper(7, "#99c9cb");
oval(254, 161, 84, 84, gold);
text("Merelle", 20, 83, 85, navy);
for (let i = 0; i < 5; i++)
  rect(
    0,
    191 + i * 27,
    384,
    28,
    ["#458a9a", "#3e7d8f", "#366475", "#275367", navy][i],
  );
rect(116, 110, 4, 124, black);
c.fillStyle = ivory;
c.beginPath();
c.moveTo(112, 114);
c.lineTo(112, 221);
c.lineTo(44, 221);
c.fill();
rect(44, 228, 129, 12, navy);
text("HELSINKI   /   HELSINGFORS", 22, 292, 17, ivory);
c.restore();
await writeFile("public/city/prints.webp", await sheet.encode("webp", 91));
