import "./tools/in-turn.js";
import { createCanvas } from "@napi-rs/canvas";
import fs from "node:fs";
// Original dust jackets, spine runs and fascia. Atlas rectangles in pixels.
const canvas = createCanvas(2048, 1024),
  c = canvas.getContext("2d");
let seed = 233;
function random() {
  return (seed = (seed * 16807) % 2147483647) / 2147483647;
}
function rect(x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
rect(0, 0, 2048, 1024, "#252724");
c.fillStyle = "#fff";
c.font = "bold 46px Arial";
c.textAlign = "center";
c.textBaseline = "middle";
for (const [x, text] of [
  [506, "AKATEEMINEN KIRJAKAUPPA"],
  [1542, "AKADEMISKA BOKHANDELN"],
]) {
  let s = c.measureText(text).width,
    step = (922 - s) / (text.length - 1);
  let p = x - 461;
  for (const ch of text) {
    const w = c.measureText(ch).width;
    c.fillText(ch, p + w / 2, 43);
    p += w + step;
  }
}
const colors = [
  "#174457",
  "#b24827",
  "#d4b68c",
  "#d7ddcb",
  "#171e28",
  "#60483f",
  "#d28224",
  "#53837b",
  "#f3dfb2",
  "#f6f0e2",
  "#812839",
  "#708980",
];
const pick = () => colors[Math.floor(random() * colors.length)];
for (let i = 0; i < 4; i++) {
  let x = 0;
  while (x < 2030) {
    const w = Math.round(9 + random() * 19),
      h = 78 + random() * 39,
      y = 218 + 128 * i - h;
    rect(x, y, w, h, pick());
    rect(x, y, 2, h, "#ffffff38");
    rect(x + w - 2, y, 2, h, "#15101066");
    for (let j = 0; j < 20; j++)
      rect(
        x + w * 0.38,
        y + 10 + j * 2,
        w * 0.33 * random() + 1,
        1,
        "#e8ddc6cc",
      );
    rect(x + 3, y + h - 14, w - 6, 5, "#201f2466");
    x += w + 1;
  }
}
const titles = [
  "Helsinki",
  "KAJO",
  "Merellä",
  "AALTO",
  "Saaristo",
  "KAUPUNKI",
  "Pohjoinen",
  "MUOTO",
  "Itämeri",
  "Valo",
  "TÖÖLÖ",
  "Talvi",
  "Kesä",
  "KIVI",
  "Puutarha",
  "Matkalla",
];
for (let i = 0; i < 16; i++) {
  c.save();
  c.translate(i * 128, 640);
  const dark = i % 2 === 0;
  rect(0, 0, 128, 192, colors[(i * 5) % 12]);
  c.fillStyle = pick();
  c.beginPath();
  c.arc(64, 112, 43, 0, Math.PI * 2);
  c.fill();
  if (i % 4 === 0) {
    for (let j = 0; j < 21; j++) {
      const h = 12 + random() * 54;
      rect(j * 6, 166 - h, 6, h, pick());
      for (let k = 0; k < h - 7; k += 6)
        rect(j * 6 + 2, 170 - h + k, 2, 2, "#f2dfaf");
    }
  } else if (i % 4 === 1) {
    for (let j = 0; j < 8; j++) {
      c.strokeStyle = pick();
      c.lineWidth = 3;
      c.beginPath();
      c.arc(64, 106, 7 + j * 6, 0, Math.PI * 2);
      c.stroke();
    }
  } else if (i % 4 === 2) {
    for (let j = 0; j < 5; j++) {
      c.fillStyle = pick();
      c.beginPath();
      c.moveTo(0, 126 + j * 9);
      for (let k = 0; k <= 128; k += 4)
        c.lineTo(k, 119 + Math.cos(k / 13 + j) * 9 + j * 9);
      c.lineTo(128, 192);
      c.lineTo(0, 192);
      c.fill();
    }
  } else for (let j = 0; j < 6; j++) rect(0, 112 + j * 8, 128, 4, pick());
  rect(0, 0, 128, 48, dark ? "#202a30" : "#f2dfaf");
  c.fillStyle = dark ? "white" : "#182e3b";
  c.font = i % 3 ? "bold 21px Arial" : "bold 24px Georgia";
  c.fillText(titles[i], 64, 26, 118);
  c.font = "10px Arial";
  c.fillStyle = "#ffffff";
  c.fillText("HELSINKI   •   HELSINGFORS", 64, 177, 108);
  c.restore();
}
rect(0, 850, 1024, 160, "#1d201e");
c.font = "bold 50px Arial";
c.fillStyle = "#e9e9dc";
c.fillText("AKATEEMINEN KIRJAKAUPPA", 512, 900);
c.font = "34px Arial";
c.fillText("Tervetuloa    /    Välkommen", 512, 964);
fs.writeFileSync("public/kirjatalo.webp", canvas.toBuffer("image/webp", 94));
