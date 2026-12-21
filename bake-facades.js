import { facade, familyCount } from "./building-style.js";
// Orthographic elevations in four 3.42 m bays and four storeys. All shadow,
// joinery, room and surface detail is baked once, never drawn in the browser.
import { createCanvas } from "@napi-rs/canvas";
import { writeFile } from "node:fs/promises";
// --hd retains the native vector raster instead of reducing to the standard
// atlas. Never consume the layout RNG in the extra joinery or surface passes:
// changing LOD must leave every curtain, reflection and planter in place.
const hd = process.argv.includes("--hd");
const scale = 2,
  raster = 3 * 512 * scale,
  size = hd ? raster : 1536;
const canvas = createCanvas(raster, raster),
  c = canvas.getContext("2d");
const mask = createCanvas(raster, raster),
  m = mask.getContext("2d");
const out = createCanvas(size, size),
  ctx = out.getContext("2d");
let seed = 2371;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function rect(x, y, w, h, paint, light = 0) {
  c.fillStyle = paint;
  c.fillRect(x, y, w, h);
  m.fillStyle = light ? "white" : "black";
  m.fillRect(x, y, w, h);
}
function ramp(x, y, w, h, ...colors) {
  const g = c.createLinearGradient(x, y, x + w, y + h);
  colors.forEach((value, i) => g.addColorStop(i / (colors.length - 1), value));
  return g;
}
function wash(x, y, w, h, paint) {
  c.fillStyle = paint;
  c.fillRect(x, y, w, h);
}
function shadow(x, y, w, h, blur = 6, alpha = 0.4) {
  c.save();
  c.shadowColor = "rgba(25,16,10," + alpha + ")";
  c.shadowBlur = blur * scale;
  c.shadowOffsetY = blur * scale * 0.72;
  c.shadowOffsetX = blur * scale * 0.24;
  wash(x, y, w, h, "#443e3a");
  c.restore();
}
const stone = "#88837e",
  cream = "#ede8dc",
  ink = "#322f2c";
function ledge(x, y, w, h, color = cream) {
  shadow(x, y, w, h, 3);
  rect(x, y, w, h, color);
  rect(x, y, w, 0.9, "#fff9e6aa");
  rect(x, y + h - 1, w, 1.3, "#25202299");
  if (hd) {
    wash(x, y + 1, w, 0.5, "#fffae760");
    wash(x, y + h + 0.4, w, 0.6, "#26180e66");
  }
}
function courses(brick, baseY, rows, width, height) {
  for (let j = 0; j < rows; j++) {
    for (let i = -(j % 2) * 0.5; i < 512 / width; i++) {
      const x = i * width,
        y = baseY + j * height;
      const a = 0.06 + random() * (brick ? 0.19 : 0.16);
      wash(
        x,
        y,
        width - 0.45,
        height - 0.38,
        random() < 0.58
          ? "rgba(26,12,8," + a + ")"
          : "rgba(255,215,181," + a * 0.75 + ")",
      );
      wash(x, y + height - 0.5, width, 0.52, "#f3e7d36b");
      wash(x, y, width, 0.45, "#160d0a47");
      if (hd) {
        wash(x, y, 0.5, height, "#36251d61");
        wash(x + width - 0.9, y + 0.5, 0.5, height - 1, "#ffffed52");
        if (!brick) wash(x + 0.5, y + 0.5, width - 1, 0.55, "#170d103b");
      }
    }
  }
}
function plant(x, y) {
  for (let j = 0; j < 16; j++) {
    const u = random() * 12 - 6;
    rect(
      x + u,
      y - 3 - random() * 9,
      2,
      4,
      random() < 0.45 ? "#485038" : "#313a24",
    );
  }
  rect(x - 4, y - 4, 9, 5, "#8d5033");
  rect(x - 5, y - 5, 11, 1, "#d4a47b");
  if (hd) {
    wash(
      x - 4,
      y - 4,
      8,
      4,
      ramp(x - 4, y, 8, 0, "#381c1388", "#ee9f6950", "#3c2518a0"),
    );
    wash(x - 4, y - 4, 8, 0.65, "#371b16a3");
  }
}
// Shallow chamfers. Use colour only so these highlights do not change the
// binary light mask underneath the wood, stone or glass.
function bevel(x, y, w, h, top, bottom) {
  wash(x, y, w, 0.6, top);
  wash(x, y, 0.6, h, top);
  wash(x, y + h - 0.6, w, 0.6, bottom);
  wash(x + w - 0.6, y, 0.6, h, bottom);
}
function glass(x, y, w, h, style, floor, bay, door = false) {
  const ornate = style === facade.classic || style === facade.ornate,
    timber = style === facade.timber,
    factory = style === facade.factory,
    modern = style === facade.glazed || style === facade.modernBrick;
  const trim =
    style === facade.glazed || factory || style === facade.modernBrick
      ? "#424141"
      : style === facade.ornate
        ? "#645245"
        : cream;
  if (timber || ornate) {
    shadow(x - 4, y - 4, w + 8, h + 8, 3, 0.32);
    rect(x - 4, y - 4, w + 8, h + 8, style === facade.ornate ? "#e6d4b8" : cream);
    if (timber) ledge(x - 7, y - 7, w + 14, 3);
  }
  rect(x - 1, y - 1, w + 2, h + 2, "#443e37");
  rect(x, y, w, h, ramp(x, y, 0, 9, "#211e1d", "#776f65", "#a49a88"));
  rect(x + 3, y + 4, w - 4, h - 4, trim);
  x += 5;
  y += 6;
  w -= 8;
  h -= 9;
  rect(x - 1, y - 1, w + 2, h + 2, ink);
  const bright = random() < 0.4;
  const depth = random();
  rect(
    x,
    y,
    w,
    h,
    ramp(
      x,
      y,
      0,
      h,
      "#15212a",
      bright ? "#64798a" : "#344453",
      depth < 0.5 ? "#17232b" : "#455666",
    ),
    1,
  );
  const horizon = h * (0.25 + random() * 0.42);
  for (let i = 0; i < 6; i++) {
    const py = y + horizon + random() * 11;
    wash(x + (i * w) / 6, py, w / 6, h + y - py, "#0e1a2454");
    wash(x + (i * w) / 6 + 1, py + 3, 2, 4, "#d1e4ee26");
  }
  // Reflected roofs, roller shades, linen side curtains and occasional plants.
  if (!factory && !door) {
    if (random() < 0.37) {
      const down = random() * 0.67 * h;
      wash(x, y, w, down, "#b6b4aab8");
      for (let i = 0; i < down; i += 1.75) wash(x, y + i, w, 0.65, "#20202444");
      wash(x, y + down, w, 1.5, "#302a25aa");
    } else if (random() < 0.8) {
      for (let i of [0, 1]) {
        const width = w * (0.055 + random() * 0.2);
        for (let t = 0; t < width; t += 3)
          wash(
            x + (i ? w - t - 3 : t),
            y,
            3,
            h,
            ramp(
              x + (i ? w - t - 3 : t),
              0,
              3,
              0,
              "#86888394",
              "#dbd3bc94",
              "#736d6350",
            ),
          );
      }
    }
    if (random() < 0.3 && w > 30)
      plant(x + w * (0.23 + random() * 0.5), y + h - 1);
  }
  wash(x, y, w, h, ramp(x, y, 0, h, "#0c101ac4", "#10172700", "#12121a16"));
  if (hd) {
    // Keep the gasket dark beneath the bevel. The deep head reveal and
    // lighter sill read as recesses when the upper floors catch the sun.
    bevel(x - 2.6, y - 2.6, w + 5.2, h + 5.2, "#fff9e493", "#22140eaa");
    bevel(x, y, w, h, "#070b10bd", "#bad2db6c");
    wash(x, y, w, 4, ramp(x, y, 0, 4, "#04080c80", "#04080c00"));
    wash(x, y, 3, h, ramp(x, y, 3, 0, "#0b11166b", "#0b111600"));
    wash(x + 1, y + h - 1.6, w - 2, 0.5, "#def4ff40");
    if (!factory && !modern) {
      for (const f of [0.15, 0.78]) {
        wash(x - 3.1, y + f * h, 1.3, 3, "#514a3d");
        wash(x - 2.9, y + f * h, 0.5, 2.4, "#e2d7b6");
      }
    }
  }
  function mullion(t) {
    const a = x + t * w;
    rect(a - 1.6, y, 3.8, h, "#0f1215bb");
    rect(a - 1.2, y, 2.1, h, trim);
    rect(a - 1.2, y, 0.6, h, "#f5f2e99b");
    if (hd) {
      wash(a + 0.45, y, 0.5, h, "#110e0b78");
      wash(a + 2.2, y, 0.6, h, "#ceeaff3b");
    }
  }
  function cross(t) {
    rect(x, y + h * t - 1, w, 3.2, "#13191f");
    rect(x, y + h * t - 1, w, 1.9, trim);
    if (hd) wash(x, y + h * t - 1, w, 0.55, "#fff7e680");
  }
  if (factory) {
    for (let j = 1; j < 5; j++) mullion(j / 5);
    for (let j = 1; j < 4; j++) cross(j / 4);
  } else if (timber || style === facade.classic) {
    mullion(0.5);
    cross(0.33);
    cross(0.67);
  } else if (style === facade.ornate) {
    mullion(0.5);
    cross(0.29);
    rect(x + 0.25 * w, y, 1.6, h * 0.29, trim);
    rect(x + 0.75 * w, y, 1.6, h * 0.29, trim);
  } else if (modern) {
    mullion(0.32);
    mullion(0.68);
    if (style === facade.glazed) cross(0.76);
  } else {
    mullion(0.28);
    if (style === facade.concrete || style === facade.plaster) mullion(0.72);
    rect(x, y + h * 0.63, w * 0.28, 2, trim);
  }
  ledge(x - 7, y + h + 2, w + 13, 2.6, timber ? cream : "#a4a39a");
  if (hd) {
    for (const dx of [-5, w + 3]) {
      const bottom = y + h + 4.8;
      wash(
        x + dx,
        bottom,
        1.65,
        13,
        ramp(x, bottom, 0, 13, "#523a241c", "#523a2400"),
      );
      wash(x + dx, bottom - 2.8, 0.65, 2, "#36292369");
    }
    if (ornate && floor) {
      for (const a of [x - 8, x + w + 3])
        bevel(a, y - 3, 4.7, h + 4, "#fff9e995", "#5d443884");
    }
  }
  if (style === facade.ornate || (style === facade.classic && floor === 1)) {
    ledge(x - 11, y - 13, w + 22, 3.5);
    rect(x - 6, y - 9, w + 12, 1, stone);
    for (let j of [x - 7, x + w + 3]) rect(j, y - 10, 4, 6, "#d2c2a8");
    if (style === facade.ornate) {
      for (let j of [x - 8, x + w + 4]) {
        rect(j, y + 5, 4, 14, "#c5af8d");
        rect(j + 1, y + 7, 2, 8, "#9f8567");
      }
      ledge(x + w / 2 - 5, y - 17, 10, 9, "#decca9");
      if (hd)
        bevel(x + w / 2 - 3.3, y - 16, 6.6, 5.9, "#74563d94", "#fff8d8ae");
    }
  }
}
function entrance(x, y, style) {
  const dark = style === facade.glazed || style === facade.modernBrick;
  shadow(x - 35, y + 7, 70, 113, 7);
  rect(x - 35, y + 7, 70, 113, stone);
  rect(x - 31, y + 10, 62, 110, "#383433");
  rect(x - 24, y + 17, 48, 101, dark ? "#3b4144" : "#744528");
  for (let i = 0; i < 23; i++) wash(x - 23 + i * 2, y + 17, 1, 98, "#230d076c");
  rect(x - 20, y + 20, 40, 13, "#394a51", 1);
  for (let j = 0; j < 2; j++) {
    rect(x - 20 + 21 * j, y + 38, 18, 57, "#16262d", 1);
    wash(
      x - 20 + 21 * j,
      y + 38,
      18,
      57,
      ramp(x, y + 38, 0, 57, "#45606b", "#28343a00"),
    );
  }
  rect(x + 4, y + 63, 1.4, 25, "#dbc89b");
  rect(x + 26, y + 54, 5, 11, "#aaa79a");
  for (let j = 0; j < 4; j++) rect(x + 27, y + 56 + j * 2, 3, 0.75, ink);
  rect(x - 16, y + 11, 32, 3, "#ebdcc4", 1);
  if (hd) {
    bevel(x - 31, y + 10, 62, 107, "#161213aa", "#f6e1ba86");
    bevel(x - 24, y + 17, 48, 99, "#fff3d57d", "#151619ce");
    bevel(x - 20, y + 20, 40, 13, "#091617c9", "#b7cfda82");
    for (const a of [x - 20, x + 1]) {
      bevel(a - 1, y + 37, 20, 59, "#1d100ed4", "#ffe4c69f");
      bevel(a, y + 38, 18, 57, "#11181acd", "#c1d2d185");
      wash(a, y + 98, 18, 14, dark ? "#3e4348" : "#764127");
      bevel(a, y + 98, 18, 14, "#170e0ca8", "#ecd7a978");
      bevel(a + 1.6, y + 99.6, 14.8, 10.8, "#ffdda452", "#160d0bb0");
      wash(
        a - 0.5,
        y + 113,
        19,
        3,
        ramp(a, y + 113, 0, 3, "#b0a896", "#5c5b54"),
      );
    }
    for (const dy of [63, 86]) wash(x + 3.5, y + dy, 2.5, 2, "#b99b62");
    wash(x + 4, y + 63, 0.55, 25, "#fff3be");
    wash(x + 5.4, y + 63, 0.65, 25, "#2c2219cc");
    bevel(x + 26, y + 54, 5, 11, "#efdfb9", "#433f35");
  }
  ledge(x - 36, y + 116, 72, 5, stone);
  ledge(x - 40, y + 121, 80, 6, "#878782");
  ledge(x - 43, y + 4, 86, 4, "#525956");
}
function balcony(x, y, style) {
  shadow(x - 51, y + 73, 102, 34, 11, 0.62);
  rect(x - 51, y + 73, 102, 34, style === facade.modernBrick ? "#52636b" : "#c3c4bd");
  wash(
    x - 51,
    y + 73,
    102,
    34,
    ramp(x - 51, y, 102, 0, "#1019244a", "#ffffff12", "#ffffff35", "#21221e33"),
  );
  for (let i = 0; i < 101; i += style === facade.modernBrick ? 25 : 2.5)
    rect(x - 51 + i, y + 73, 1, 34, style === facade.modernBrick ? "#282e33" : "#46434043");
  ledge(x - 52, y + 105, 104, 4, stone);
  rect(x - 51, y + 66, 2, 9, ink);
  rect(x + 49, y + 66, 2, 9, ink);
  rect(x - 51, y + 66, 102, 1.6, ink);
  if (hd) {
    wash(x - 51, y + 66, 102, 0.5, "#c1c6c6");
    for (let i = 0; i < 4; i++) {
      const a = x - 50 + i * 25;
      bevel(a, y + 73, 24.5, 32, "#fffdee71", "#18212680");
      for (const b of [75, 102]) {
        wash(a + 1, y + b, 1.3, 1.3, "#343537c8");
        wash(a + 1, y + b, 0.7, 0.6, "#eff9fc");
      }
    }
  }
  if (random() < 0.45 && style !== facade.modernBrick) {
    plant(x + 24, y + 74);
    plant(x + 33, y + 74);
    rect(x + 17, y + 72, 24, 5, "#945039");
  }
}
for (let s = 0; s < familyCount; s++) {
  for (const context of [c, m]) {
    context.setTransform(
      scale,
      0,
      0,
      scale,
      (s % 3) * 512 * scale,
      Math.floor(s / 3) * 512 * scale,
    );
    context.save();
    context.beginPath();
    context.rect(0, 0, 512, 512);
    context.clip();
  }
  const colors = [
    "#d7b888",
    "#ddd8c9",
    "#995039",
    "#bbb9af",
    "#c39963",
    "#777d7c",
    "#c7916a",
    "#814731",
    "#ba866a",
  ];
  rect(0, 0, 512, 512, colors[s]);
  if ([2, 7, 8].includes(s)) courses(true, 0, 128, 11.8, 4);
  if (s === facade.timber)
    for (let y = 0; y < 512; y += 5) {
      wash(0, y, 512, 1, "#48342681");
      wash(0, y + 1, 512, 0.9, "#ffe7b37a");
      if (hd) {
        for (let x = 16; x < 512; x += 32)
          wash(x, y + 3, 0.7, 0.8, "#48281783");
        const seam = (y * 16 + 40) % 256;
        for (let x = seam; x < 512; x += 256) wash(x, y, 0.65, 5, "#35231951");
      }
    }
  if (s === facade.glazed) for (let x = 0; x < 512; x += 8) wash(x, 0, 1, 512, "#26282773");
  if (s === facade.classic || s === facade.ornate) {
    rect(0, 384, 512, 128, "#a49e90");
    courses(false, 384, 8, 36, 16);
    ledge(0, 382, 512, 6);
    ledge(0, 376, 512, 3, "#e0d1b3");
  }
  rect(0, 484, 512, 28, "#696663");
  courses(false, 484, 2, 33, 14);
  if (s === facade.timber) ledge(0, 482, 512, 4);
  if (hd && (s === facade.classic || s === facade.ornate)) {
    // Small dentils under a rendered stringcourse.
    wash(0, 371, 512, 3, "#5a3d2954");
    for (let x = 1; x < 512; x += 8) {
      wash(x, 371, 4, 4, "#dec9a7");
      bevel(x, 371, 4, 4, "#fff1c8b3", "#513525a3");
    }
  }
  for (let floor = 0; floor < 4; floor++) {
    const y = 384 - floor * 128;
    if (s === facade.concrete || s === facade.glazed) {
      wash(0, y, 512, 1, "#201d1a96");
      wash(0, y + 1, 512, 1, "#fff5d950");
    }
    for (let bay = 0; bay < 4; bay++) {
      const x = 64 + bay * 128;
      if (s === facade.concrete || s === facade.glazed) wash(x - 64, y, 1, 128, "#17130e82");
      if (!floor && bay === (s === facade.timber ? 1 : 2)) {
        entrance(x, y, s);
        continue;
      }
      const w = [53, 78, 62, 84, 48, 111, 57, 96, 74][s],
        h = [76, 62, 68, 58, 66, 79, 79, 88, 83][s];
      const hasBalcony =
        floor &&
        ((s === facade.plaster && bay === 3) || ((s === facade.modernBrick || s === facade.concrete) && bay === 1));
      if (hasBalcony) shadow(x - 49, y + 4, 98, 96, 7);
      if (hasBalcony) rect(x - 49, y + 4, 98, 96, "#595650");
      glass(x - w / 2, y + 54 - h / 2, w, hasBalcony ? 84 : h, s, floor, bay);
      if (hasBalcony) balcony(x, y, s);
      if (s === facade.timber && floor === 0) rect(x - 8, 494, 16, 6, "#282c2e");
      if ((s === facade.classic || s === facade.ornate) && floor === 0)
        rect(x - 10, 494, 20, 7, "#2e302f");
      if (hd && !floor && [0, 4, 6].includes(s)) {
        const w = s === facade.timber ? 16 : 20;
        bevel(x - w / 2, 494, w, 6, "#171818", "#d5c7ac");
        for (let y = 495; y < 500; y += 1.55)
          wash(x - w / 2 + 1, y, w - 2, 0.62, "#797a73");
      }
    }
  }
  // Recessed expansion joints, rain pipes, collars and runoff.
  if (s !== facade.glazed) {
    for (let x of [128]) {
      shadow(x - 2, 0, 4, 488, 3, 0.58);
      rect(
        x - 2,
        0,
        4,
        488,
        ramp(x - 2, 0, 4, 0, "#292828", "#918e7f", "#878678", "#393732"),
      );
      for (let t = 0; t < 480; t += 64)
        rect(x - 2.7, t + 11, 5.4, 2, "#49413c");
      if (hd) {
        wash(x - 0.8, 0, 0.5, 488, "#fff8e535");
        for (let t = 0; t < 480; t += 64) {
          wash(x - 2.7, t + 11, 5.4, 0.55, "#fff5cd9b");
          wash(x + 2.7, t + 11, 1.5, 1.4, "#4c443c");
          wash(x - 2, t + 32, 4, 0.65, "#312b267d");
        }
      }
    }
  }
  for (let j = 0; j < 330; j++) {
    const x = random() * 512,
      y = random() * 512;
    wash(x, y, random() * 2, random() * 56, "#4f35140a");
  }
  for (const context of [c, m]) context.restore();
}
// The high half of alpha stores a glass mask. Keeping alpha non-zero
// protects brick, plaster and unlit frames from canvas premultiplication.
ctx.drawImage(mask, 0, 0, size, size);
const panes = ctx.getImageData(0, 0, size, size).data;
ctx.drawImage(canvas, 0, 0, size, size);
const image = ctx.getImageData(0, 0, size, size),
  p = image.data;
const pitch = hd ? 0.5 : 1;
for (let i = 0; i < p.length; i += 4) {
  const x = ((i / 4) % size) * pitch,
    y = Math.floor(i / 4 / size) * pitch;
  const grain =
    (random() + random() - 1) * (hd ? 5 : 17) +
    2 * Math.sin(x * 0.15 + Math.sin(y * 0.08) * 3) * Math.sin(y * 0.17);
  for (let k = 0; k < 3; k++) p[i + k] += grain;
  p[i + 3] = panes[i] > 127 ? 255 : 128;
}
ctx.putImageData(image, 0, 0);
await writeFile(
  hd ? "public/facades-hd.webp" : "public/facades.webp",
  await out.encode("webp", hd ? 88 : 81),
);
