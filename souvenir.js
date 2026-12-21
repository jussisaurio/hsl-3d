import { offsetText } from "./presentation/vehicle-report.js";

// The same plate prints both the full ticket and the miniature stamp.
function coach(tools, { mode, line, to }, { paint, accent }) {
  landVehicle(tools, mode, line, to, paint, accent);
}
function vessel(tools, { line }, { paint, accent }) {
  boat(tools, line, paint, accent);
}
const plates = {
  bus: { paint: "#125da1", accent: "#83d1db", sky: "#9dced2", draw: coach },
  tram: { paint: "#087463", accent: "#ffc947", sky: "#abd8c9", draw: coach },
  train: { paint: "#644383", accent: "#d4afd1", sky: "#e7b9ac", draw: coach },
  metro: { paint: "#ce4224", accent: "#fc942b", sky: "#94c3ce", draw: coach },
  ferry: { paint: "#19728a", accent: "#e45031", sky: "#95d4da", draw: vessel },
};
function plateFor(mode) {
  if (!Object.hasOwn(plates, mode)) throw RangeError("Unknown print mode");
  return plates[mode];
}
const paper = "#fff1ce",
  ink = "#123447",
  sun = "#ffca45",
  stamp = "#bb3e2e";
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function printTools(c) {
  function box(color, x, y, w, h, radius = 0) {
    c.fillStyle = color;
    if (!radius) c.fillRect(x, y, w, h);
    else {
      c.beginPath();
      c.roundRect(x, y, w, h, radius);
      c.fill();
    }
  }
  function path(color, d, width = 0) {
    const shape = new Path2D(d);
    if (width) {
      c.lineWidth = width;
      c.strokeStyle = color;
      c.stroke(shape);
    } else {
      c.fillStyle = color;
      c.fill(shape);
    }
  }
  function dot(color, x, y, r) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  function at(x, y, draw, scale = 1) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    draw();
    c.restore();
  }
  function label(
    color,
    text,
    x,
    y,
    size,
    max,
    family = "Arial, sans-serif",
    align = "left",
    weight = "bold",
  ) {
    c.font = weight + " " + size + "px " + family;
    c.fillStyle = color;
    c.textAlign = align;
    c.fillText(text, x, y, max);
  }
  return { c, box, path, dot, at, label };
}

function skyline({ c, box, path, dot, at, label }, sky, random) {
  box(sky, 0, 0, 828, 552);
  dot(sun, 603, 139, 112);
  // Cloud bands, reflected highlights and a handful of distant gulls.
  for (const [x, y, w] of [
    [420, 86, 114],
    [458, 92, 102],
    [666, 134, 142],
    [695, 141, 151],
    [0, 203, 210],
    [373, 169, 121],
  ]) {
    box(paper, x, y, w, 4, 2);
  }
  for (const [x, y, s] of [
    [447, 115, 0.75],
    [409, 141, 0.45],
    [522, 45, 0.4],
    [751, 72, 1],
    [782, 96, 0.52],
  ]) {
    at(
      x,
      y,
      () =>
        path(ink, "M-36 -9Q-14 -14 0 0Q15 -15 37 -9Q10 -9 0 10Q-9 -6 -36 -9"),
      s,
    );
  }
  c.save();
  c.letterSpacing = "-5px";
  label(
    ink,
    "HELSINKI",
    21,
    114,
    118,
    402,
    "Arial Black, Helvetica Neue, Arial, sans-serif",
    "left",
    "900",
  );
  c.letterSpacing = "5px";
  label(ink, "SUOMI   ·   FINLAND", 29, 155, 25, 364);
  c.restore();

  // Copper dome and lanterns, with separate sunlit and shadowed plates.
  function dome() {
    box(ink, -31, -4, 62, 7);
    box(paper, -25, -31, 50, 27);
    box("#97b6aa", 1, -31, 24, 27);
    for (let i = -21; i <= 21; i += 10) box(ink, i, -28, 4, 19);
    path(
      ink,
      "M-32 -31V-35Q-32 -64 -10 -72L-8 -78H8L10 -72Q32 -64 32 -35V-31Z",
    );
    path("#217b72", "M-30 -36Q-30 -62 -7 -71Q9 -69 12 -36Z");
    path(sky, "M-26 -38Q-23 -60 -9 -67Q-19 -55 -20 -38Z");
    box(ink, -6, -93, 12, 16);
    box(paper, -4, -89, 3, 9);
    dot(ink, 0, -94, 7);
    path(ink, "M0 -111V-98M-6 -106H6", 3);
    dot(sun, 0, -100, 2);
  }
  // Railway clock tower.
  at(311, 300, () => {
    box("#bb6c45", -22, -95, 44, 95);
    box(ink, 1, -95, 22, 95);
    for (let x = -17; x < 1; x += 8) box(ink, x, -64, 4, 55);
    path(ink, "M-25 -92L-17 -108H-8V-122H8V-108H17L25 -92Z");
    path(ink, "M0 -131V-109", 3);
    dot(paper, 0, -79, 12);
    path(ink, "M-5 -83L0 -79L6 -85", 2.5);
  });
  // Helsinki Cathedral and Senate Square.
  at(577, 309, () => {
    for (const x of [-74, 74]) {
      box(paper, x - 22, -72, 44, 61);
      at(x, -72, dome, 0.64);
    }
    box(paper, -71, -107, 142, 98);
    box("#92bcb5", 22, -107, 51, 98);
    at(0, -106, dome, 1.34);
    path(ink, "M-114 -56L-78 -85L79 -85L114 -56Z");
    box(paper, -107, -55, 214, 44);
    for (let i = -99; i < 107; i += 13) box(ink, i, -48, 5, 30);
    box("#afd2bc", -58, -54, 116, 43);
    for (let i = -50; i <= 50; i += 20) {
      box(paper, i - 7, -62, 12, 50);
      box(ink, i + 4, -62, 3, 50);
      box(paper, i - 9, -62, 17, 5);
    }
    path(ink, "M-69 -62L0 -99L70 -62Z");
    path(paper, "M-61 -63L0 -94L61 -63Z");
    path("#c6ae7f", "M-44 -67L0 -89L44 -67Z");
    for (let i = 0; i < 5; i++)
      box(i % 2 ? ink : paper, -113 - i * 3, -12 + i * 4, 226 + i * 6, 4);
  });
  // Brick cathedral on Katajanokka.
  at(766, 300, () => {
    path(
      "#bc603c",
      "M-69 0V-32L-45 -56V-80L-23 -63L-17 -99H16L21 -65L42 -78V-55L67 -34V0Z",
    );
    for (const x of [-40, 0, 40]) {
      const top = x === 0 ? -97 : -71;
      at(x, top, () => {
        path(ink, "M-16 0L-5 -32L0 -53L5 -32L16 0Z");
        dot(sun, 0, -43, 5);
        box(ink, -4, 10, 8, 21, 4);
      });
    }
  });
  for (let x = -6; x < 828;) {
    const w = 19 + Math.floor(random() * 28);
    const y = x > 455 && x < 669 ? 312 : 257 + Math.floor(random() * 42);
    box(random() < 0.5 ? "#b77650" : "#e6bb76", x, y, w, 331 - y);
    path(ink, "M" + x + " " + y + " l6 -11 h" + (w - 12) + " l6 11Z");
    for (let j = x + 5; j < x + w - 4; j += 9)
      for (let k = y + 7; k < 324; k += 14) box(ink, j, k, 4, 8);
    x += w;
  }
  box(ink, 0, 326, 828, 226);
  box("#338994", 0, 333, 828, 219);
  for (let i = 0; i < 280; i++) {
    box(
      i % 4 === 0 ? paper : sky,
      random() * 828,
      334 + random() * 218,
      4 + random() * 58,
      1 + random() * 3,
    );
  }
}

function wheels({ box, path, dot, at }, x) {
  at(x, 157, () => {
    dot(ink, 0, 0, 26);
    dot("#688587", 0, 0, 17);
    dot(ink, 0, 0, 13);
    dot(paper, 0, 0, 6);
    for (let i = 0; i < 6; i++)
      dot(
        paper,
        10 * Math.sin((i * Math.PI) / 3),
        10 * Math.cos((i * Math.PI) / 3),
        1.6,
      );
  });
}

function landVehicle(tools, mode, line, to, paint, accent) {
  const { c, box, path, dot, at, label } = tools;
  const bus = mode === "bus",
    tram = mode === "tram",
    train = mode === "train",
    metro = mode === "metro";
  const tint = "#315462",
    lit = "#9bcacd";
  // A low vanishing point carries both rails to the waterfront.
  path(ink, "M0 421L828 511V552H0Z");
  for (let i = 0; i < 5; i++)
    path(
      i % 2 ? paper : lit,
      "M0 " + (425 + i * 15) + " l828 95",
      i === 1 ? 6 : 2,
    );
  if (train || tram) {
    path(ink, "M0 169Q206 178 401 182T830 187M433 2V181M684 0V187", 2);
    path(ink, "M236 288L393 234L341 179H373M353 179L405 234L260 288", 6);
    path(ink, "M322 179H378", 5);
  }
  // Left side is sheared toward the near end. Shared bogie and door details
  // are repeated at regular intervals on the side of each coach.
  c.save();
  c.transform(1, 0.142, 0, 1, 44, 253);
  path(ink, "M-46 171H557L716 107L744 132L550 196L-46 197Z");
  path(ink, "M0 16L137 -24H679L544 16Z");
  path(accent, "M5 12L138 -21H670L544 12Z");
  box(ink, 62, -7, 122, 10);
  box(ink, 271, -5, 121, 12);
  for (let i = 0; i < 6; i++) box(lit, 68 + i * 16, -6, 9, 3);
  if (bus) {
    box(ink, 81, -14, 101, 12, 4);
    box(paper, 85, -12, 94, 5);
  }
  box(ink, 0, 9, 550, 157, 10);
  box(train || bus ? paper : paint, 3, 12, 544, 145, 8);
  box(tram ? accent : paint, 3, 13, 544, 12);
  box(ink, 3, 28, 545, 81);
  for (let x = 10; x < 541; x += 44) {
    box(tint, x, 33, 39, 66, 3);
    box(lit, x, 33, 39, 12);
    path("#659ca5", "M" + x + " 47h38v10l-38 34Z");
    box(ink, x, 67, 39, 3);
    if (x % 3 === 0) dot(ink, x + 12, 82, 7);
    if (x % 3 === 0) box(ink, x + 4, 88, 17, 12, 5);
  }
  box(train ? paint : tram ? accent : metro ? paper : paint, 3, 110, 544, 12);
  box(tram ? accent : paint, 3, 136, 544, 21);
  for (const x of bus ? [75, 277, 453] : [75, 304, 465]) {
    box(ink, x, 26, 54, 130, 3);
    for (const dx of [3, 28]) {
      box(train ? accent : paint, x + dx, 29, 23, 121);
      box(ink, x + dx + 2, 36, 19, 80, 2);
      box(tint, x + dx + 4, 39, 15, 68);
      box(lit, x + dx + 4, 39, 15, 8);
      box(ink, x + dx + 1, 120, 21, 4);
    }
  }
  if (bus) {
    for (const x of [37, 361]) wheels(tools, x);
    for (let i = 0; i < 7; i++) box(ink, 149, 123 + i * 4, 45, 2);
    box(ink, 109, 54, 61, 23);
    label(sun, line, 140, 72, 18, 53, "monospace", "center");
  } else {
    for (const x of [30, 385]) {
      box(ink, x, 152, 82, 23);
      for (const dx of [6, 58]) dot("#8ba8a2", x + dx, 164, 9);
      for (let i = 0; i < 3; i++) box(accent, x + 22, 158 + i * 4, 19, 2);
    }
    if (tram || train) {
      for (let i = 0; i < 7; i++)
        box(i % 2 ? ink : tint, 198 + i * 5, 10, 6, 150);
    }
  }
  c.restore();

  // Separate three-quarter cab art. Different windscreens, lights and
  // nose profiles for the three rail services and the road fleet.
  c.save();
  c.transform(1, -0.153, 0, 1, 583, 330);
  const nose = train
    ? "M1 26Q1 8 21 7H146Q174 7 179 28L199 122Q202 164 161 173H39Q0 171 0 143Z"
    : tram
      ? "M0 16Q2 7 17 7H144Q178 7 182 39L189 132Q188 165 149 170H22Q0 170 0 142Z"
      : metro
        ? "M0 9H172Q185 9 185 23V146L164 168H0Z"
        : "M0 10H158Q182 10 182 30V154Q182 166 171 166H0Z";
  path(ink, nose, 6);
  path(train ? paper : paint, nose);
  if (bus) box(paper, 1, 14, 177, 128, 9);
  if (tram) box(accent, 1, 10, 157, 27, 6);
  const glass = train
    ? "M9 29Q11 14 29 14H144Q164 14 169 36L180 92Q179 118 155 119H48Q19 118 17 95Z"
    : tram
      ? "M8 24Q8 16 21 16H145Q166 16 170 33L177 96Q176 121 150 122H27Q8 122 8 102Z"
      : metro
        ? "M7 16H175V99H7Z"
        : "M7 18Q7 14 14 14H153Q174 14 175 33V112H7Z";
  path(ink, glass);
  c.save();
  c.clip(new Path2D(glass));
  box(tint, 15, 50, 153, 49);
  path("#6f9da8", "M62 50H118L63 99H7ZM133 50H146L94 99H80Z");
  path(lit, "M15 50H170V57H15Z");
  box(ink, metro ? 55 : 82, 49, 6, 55);
  if (metro) box(ink, 120, 49, 5, 55);
  dot(ink, 136, 76, 10);
  box(ink, 121, 86, 30, 17, 7);
  path(ink, "M63 104L28 67M116 104L88 73", 3);
  c.restore();
  label(sun, line, 37, 42, 24, 41, "monospace", "center");
  label(sun, to, 61, 40, 16, 96, "monospace");
  if (bus) {
    path(ink, "M28 21H-14V46M166 23H198V43", 5);
    box(ink, -24, 40, 16, 26, 4);
    box(ink, 191, 40, 16, 26, 4);
    box(paint, 2, 116, 177, 13);
  }
  if (metro) box(paper, 2, 105, 182, 7);
  for (const x of [14, 145]) {
    const y = metro ? 118 : 131;
    box(ink, x, y, 29, 15, 6);
    dot(paper, x + 9, y + 7, 5);
    dot(sun, x + 21, y + 7, 4);
  }
  for (let i = 0; i < 3; i++) box(ink, 62, 131 + i * 5, 63, 2);
  box(ink, 35, 154, 120, 6, 3);
  if (!bus) box(ink, 75, 154, 34, 19, 4);
  if (bus) box(sun, 80, 151, 35, 10, 2);
  c.restore();
}

function boat({ c, path, box, dot, at, label }, line, paint, accent) {
  path(ink, "M23 394H614L801 350L753 457L604 491L81 458Z");
  path(accent, "M67 441L610 469L760 436L753 457L604 491L81 458Z");
  path(paper, "M30 389L609 380L800 342V360L617 410L33 418Z");
  path(ink, "M81 398V327H525V296H671L715 367L611 395Z");
  box(paper, 88, 333, 492, 55);
  path(paper, "M509 381V307H669L702 364L609 385Z");
  box(paint, 90, 369, 493, 9);
  for (let x = 102; x < 555; x += 34) box(ink, x, 338, 24, 24, 5);
  for (let i = 0; i < 4; i++)
    path(ink, "M" + (591 + 24 * i) + " 337l19 -3l3 23l-20 4Z");
  path(ink, "M471 306L452 250H670L689 306Z");
  path(paper, "M439 241H680V257H439ZM478 292H690V305H478Z");
  for (let x = 471; x < 651; x += 32)
    path("#7eb8c2", "M" + x + " 262h24l4 24h-22Z");
  path(ink, "M490 242V195M467 214H516M567 242V192M555 200H599", 4);
  path(ink, "M228 327V277H294L313 330Z");
  path(accent, "M233 318V290H293L301 318Z");
  path(ink, "M92 330V281L480 288M102 323L479 317M103 303L479 303", 3);
  for (let x = 111; x < 465; x += 20) box(ink, x, 286, 3, 44);
  box(ink, 348, 237, 4, 91);
  box(paper, 288, 238, 60, 37);
  box(paint, 322, 238, 9, 37);
  box(paint, 288, 252, 60, 9);
  for (let x = 120; x < 550; x += 58) dot(paper, x, 431, 6);
  for (let x = 110; x < 550; x += 137) {
    dot(ink, x, 398, 19);
    dot(paper, x, 398, 9);
    dot(paint, x, 398, 6);
  }
  path(
    paper,
    "M0 460Q111 439 338 482L625 496Q710 475 753 434Q772 413 809 426Q773 435 782 453Q724 495 637 505L218 493Z",
  );
  path(ink, "M3 480L476 509L308 514ZM593 526L828 475L825 491Z");
  label(paper, line, 668, 423, 28, 69, "monospace");
}

const mono = "Menlo, Consolas, monospace";
function stub({ c, box, path, label, dot }, data, paint, mode) {
  const { line, to, id, speed, delay, online, time, serial } = data;
  box(ink, 0, 0, 300, 45);
  label(paper, "HSL 3D   /   SOUVENIR", 150, 30, 22, 272, mono, "center");
  label(paint, line, 0, 150, 108, 297, "Arial, sans-serif", "left", "900");
  const parts = to.split(/\s+/);
  c.font = "bold 33px Arial, sans-serif";
  let split = parts.length,
    best = Infinity;
  if (c.measureText(to).width > 299)
    for (let i = 1; i < parts.length; i++) {
      const length = Math.max(
        c.measureText(parts.slice(0, i).join(" ")).width,
        c.measureText(parts.slice(i).join(" ")).width,
      );
      if (length < best) {
        best = length;
        split = i;
      }
    }
  const lines = [parts.slice(0, split), parts.slice(split)]
    .filter((a) => a.length)
    .map((a) => a.join(" "));
  lines.forEach((s, i) =>
    label(ink, s, 0, lines.length === 1 ? 204 : 186 + i * 35, 33, 300),
  );
  box(ink, 0, 239, 300, 3);
  const number = Number.isSafeInteger(serial)
    ? String(serial).padStart(5, "0")
    : "—";
  const date =
    Number.isFinite(time) && Math.abs(time) < 8640000000000
      ? clock.formatToParts(time * 1000)
      : [];
  const fields = Object.fromEntries(
    date.map(({ type, value }) => [type, value]),
  );
  const day = date.length
    ? [fields.day, fields.month.toUpperCase(), fields.year].join(" ")
    : "—";
  const local = date.length
    ? [fields.hour, fields.minute, fields.second].join(":")
    : "—";
  const velocity =
    Number.isFinite(speed) && speed >= 0
      ? Math.round(speed * 3.6) + " km/h"
      : "—";
  const fieldsToPrint = [
    { key: mode, value: id },
    { key: "SPEED", value: velocity },
    { key: "TIMING", value: offsetText(delay) },
    { key: online ? "LIVE" : "REPLAY", value: local },
    { key: day, value: "№ " + number, keyWidth: 156 },
  ];
  const top = 275,
    bottom = 439,
    width = 300,
    gap = 9;
  const spacing = (bottom - top) / Math.max(1, fieldsToPrint.length - 1);
  fieldsToPrint.forEach(({ key, value, keyWidth = 90 }, i) => {
    const y = top + i * spacing;
    label(ink, key, 0, y, 22, keyWidth, mono);
    label(ink, value, width, y, 23, width - keyWidth - gap, mono, "right");
    if (i + 1 < fieldsToPrint.length) box("#bcaf8d", 0, y + 11, width, 1);
  });
  c.save();
  c.translate(150, 502);
  c.rotate(-0.045);
  path(stamp, "M-148 -28H148V28H-148Z", 4);
  label(stamp, "NOT VALID FOR TRAVEL", 0, 8, 24, 272, mono, "center");
  c.restore();
}

// A reusable fibrous half-tone screen avoids reading the full-size
// canvas back from the GPU. Its 215 px period aligns the 5 px dot grid.
let screen;
function grain(ctx, seed, width = 1260, height = 600) {
  if (!screen) {
    const n = 215;
    screen =
      typeof OffscreenCanvas === "function"
        ? new OffscreenCanvas(n, n)
        : document.createElement("canvas");
    screen.width = screen.height = n;
    const g = screen.getContext("2d");
    const image = g.createImageData(n, n);
    let state = 0x5983;
    for (let i = 0; i < image.data.length; i += 4) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const shade = state & 0x80000000 ? 255 : 0;
      image.data[i] = image.data[i + 1] = image.data[i + 2] = shade;
      image.data[i + 3] = state >>> 27;
    }
    g.putImageData(image, 0, 0);
    g.fillStyle = "rgba(10,45,68,.14)";
    for (let y = 1; y < n; y += 5)
      for (let x = y % 2 ? 1 : 3; x < n; x += 5) g.fillRect(x, y, 1.3, 1.3);
  }
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  const x = seed & 127,
    y = (seed >>> 7) & 127;
  ctx.translate(-x, -y);
  ctx.fillStyle = ctx.createPattern(screen, "repeat");
  ctx.fillRect(x, y, width, height);
  ctx.restore();
}

// Keep the original three-ink look. The sun doubles as the badge.
function inspector({ c, at, dot, path, box }) {
  at(604, 127, () => {
    c.rotate(-0.11);
    dot(ink, 0, 0, 88);
    dot(sun, 0, 0, 83);
    dot(ink, 0, 0, 76);
    dot(paper, 0, 0, 73);
    // Shoulders, collar, neck and bill.
    path(ink, "M-60 43Q-56 22 -21 16L26 19Q54 23 60 43Q0 111 -60 43");
    path(
      paper,
      "M-24 13Q-18 -3 -20 -20Q-11 -50 24 -34Q33 -23 30 -9L19 4L24 21L0 51L-28 19Z",
    );
    path(ink, "M-26 13L0 48L24 16L38 23L23 54L-22 54L-42 26Z", 4);
    path(ink, "M19 -9L31 -20Q59 -16 62 0L45 -3L25 3Z");
    path(sun, "M24 -9L32 -16Q49 -13 56 -5L46 -7L26 -1Z");
    dot(stamp, 43, -5, 3);
    dot(ink, 11, -11, 5);
    dot(paper, 12, -12, 1.3);
    path(ink, "M-4 -21L21 -17L23 -22L-7 -26Z");
    // Peaked cap, rank bars and tie.
    path(
      ink,
      "M-26 -21L-48 -39L-43 -51L-7 -65L35 -51L35 -37L54 -29Q37 -18 13 -26L-26 -20",
    );
    path(sun, "M-28 -29L31 -37L31 -33L-27 -25Z");
    dot(sun, 4, -47, 8);
    dot(ink, 4, -47, 4);
    path(stamp, "M-10 19L10 19L4 29L6 40L0 47L-7 39L-4 28Z");
    for (const y of [37, 44]) box(sun, -48, y, 18, 4);
    dot(sun, 36, 39, 7);
  });
}

export function drawTicket(canvas, snapshot) {
  const { mode, serial } = snapshot;
  const plate = plateFor(mode);
  const { paint, sky } = plate;
  const clean = (s) => String(s ?? "").trim() || "—";
  const data = {
    ...snapshot,
    line: clean(snapshot.line),
    to: clean(snapshot.to),
    id: clean(snapshot.id),
  };
  canvas.width = 1260;
  canvas.height = 600;
  const c = canvas.getContext("2d");
  const tools = printTools(c);
  const { box, at, dot } = tools;
  let seed = (serial | 0) ^ 0x5185;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  box(paper, 0, 0, 1260, 600, 18);
  at(26, 24, () => {
    c.beginPath();
    c.rect(0, 0, 828, 552);
    c.clip();
    skyline(tools, sky, random);
    if (snapshot.inspector) inspector(tools);
    plate.draw(tools, data, plate);
    c.globalAlpha = 0.33;
    for (let i = 0; i < 530; i++)
      box(
        paper,
        random() * 828,
        random() * 552,
        random() * 3,
        1 + random() * 1.5,
      );
  });
  at(920, 34, () => stub(tools, data, paint, mode.toUpperCase()));
  c.globalCompositeOperation = "destination-out";
  for (let y = 0; y <= 600; y += 15)
    dot(ink, 884, y, y === 0 || y === 600 ? 18 : 4);
  for (let y = 0; y <= 600; y += 24) {
    dot(ink, 0, y, 6);
    dot(ink, 1260, y, 6);
  }
  c.globalCompositeOperation = "source-over";
  grain(c, seed);
  return canvas;
}

// The album uses the original printing plates and a separate page layout.
export const printShop = {
  printTools,
  skyline,
  inspector,
  grain,
  plateFor,
  paper,
  ink,
  sun,
};
