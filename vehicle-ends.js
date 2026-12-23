// 320 texels per metre, with the upper edge at 3.12 m. Alpha is material
// metadata, not visual transparency. The route sign is rendered separately.
export function drawEnd(g, mode) {
  if (mode === "train") return cabPaint(g);
  if (mode === "fan") return condenser(g);
  const tram = mode === "tram";
  const w = 768,
    h = 896;
  const lights = [];
  const glass = [];
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.lineJoin = g.lineCap = "round";

  function ramp(x0, y0, x1, y1, ...colors) {
    const fill = g.createLinearGradient(x0, y0, x1, y1);
    colors.forEach((v, i) => fill.addColorStop(i / (colors.length - 1), v));
    return fill;
  }
  const vertical = (y, h, ...colors) => ramp(0, y, 0, y + h, ...colors);
  const corners = (...colors) => ramp(0, 0, w, 0, ...colors);
  function rect(x, y, width, height, r, fill, edge, stroke = 1) {
    const p = new Path2D();
    p.roundRect(x, y, width, height, r);
    paint(p, fill, edge, stroke);
    return p;
  }
  function paint(p, fill, edge, stroke = 1) {
    if (fill) {
      g.fillStyle = fill;
      g.fill(p);
    }
    if (edge) {
      g.lineWidth = stroke;
      g.strokeStyle = edge;
      g.stroke(p);
    }
    return p;
  }
  function outline(commands, fill, edge, width) {
    return paint(new Path2D(commands), fill, edge, width);
  }
  function text(value, x, y, size, color, weight = 700) {
    g.fillStyle = color;
    g.font = weight + " " + size + "px Arial, sans-serif";
    g.textAlign = "center";
    g.fillText(value, x, y);
  }
  function bolt(x, y) {
    rect(x - 4, y - 4, 8, 8, 4, "#121c27");
    rect(x - 3, y - 3, 6, 6, 3, vertical(y - 3, 6, "#d1d6d5", "#51606b"));
    rect(x - 1.6, y - 0.7, 3.2, 1.4, 0.4, "#29323d");
  }
  function hsl(x, y, scale, ink) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    g.lineWidth = 3.1;
    g.strokeStyle = ink;
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.ellipse(0, 0, 27, 11, (i * Math.PI) / 3, 0, Math.PI * 2);
      g.stroke();
    }
    text("HSL", 61, -2, 25, ink, 800);
    text("HRT", 61, 22, 25, ink, 800);
    g.restore();
  }
  function markers(x, y, width, height) {
    rect(x - 4, y - 4, width + 8, height + 8, 6, "#131924", "#677381", 1.3);
    const lens = rect(
      x,
      y,
      width,
      height,
      4,
      vertical(y, height, "#ca1120", "#ff4644", "#dc0716", "#990912"),
    );
    lights.push(lens);
    for (let i = x + 4; i < x + width - 2; i += 6)
      rect(i, y + height * 0.3, 3, height * 0.32, 1, "#ffaf84");
  }
  function optic(x, y, r, active) {
    const ring = g.createRadialGradient(x, y, 0, x, y, r);
    ring.addColorStop(0, active ? "#91111c" : "#5f6361");
    ring.addColorStop(0.54, active ? "#bd1421" : "#9d9685");
    ring.addColorStop(0.66, active ? "#ff4834" : "#eec483");
    ring.addColorStop(0.82, active ? "#ff1322" : "#dd822b");
    ring.addColorStop(1, active ? "#710f1e" : "#4a2d21");
    const l = rect(x - r, y - r, 2 * r, 2 * r, r, ring, "#080f17", 3);
    if (active) lights.push(l);
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      rect(
        x + r * 0.75 * Math.sin(a) - 1.9,
        y + r * 0.75 * Math.cos(a) - 1.9,
        3.8,
        3.8,
        2,
        active ? "#ff9b85" : "#f2a14e",
      );
    }
  }
  const rubber = "#111922";
  const black = vertical(30, 590, "#141e27", "#0a1119", "#101922", "#080e14");
  const white = corners("#bccbd7", "#f2f7fa", "#eaf1f6", "#f6f9fa", "#c2cfd7");
  const green = corners("#005d48", "#007357", "#04785a", "#007354", "#00553f");
  const yellow = vertical(590, 75, "#ffe28a", "#ffc239", "#e9a426");
  const steel = vertical(838, 19, "#485563", "#a2b0b9", "#505a60");
  rect(0, 0, w, h, 0, tram ? green : white);

  // The roof return and the destination cassette follow the side bands.
  rect(
    0,
    0,
    w,
    47,
    0,
    vertical(
      0,
      47,
      tram ? "#ffd967" : "#eaf2f8",
      tram ? "#f6b62f" : "#eff6fa",
      tram ? "#9c671d" : "#aab9c5",
    ),
  );
  rect(0, 41, w, 6, 0, rubber);
  rect(0, 47, w, 134, 0, black);
  rect(72, 57, 624, 116, 12, "#080d12", "#29323a", 2);
  rect(78, 64, 612, 102, 5, "#060a0d");
  for (const x of [38, 678]) markers(x, 17, 52, 10);
  // Reversing camera under the route cassette.
  function camera(y) {
    rect(355, y, 58, 22, 9, "#101a23", "#586572", 1.7);
    rect(374, y + 1, 20, 20, 10, "#070b13", "#75818a");
    rect(379, y + 5, 9, 9, 5, "#29465a");
    rect(380, y + 5, 4, 4, 2, "#b6d2e7");
  }
  if (tram) {
    // Curved rear glazing surrounded by a broad ceramic frit and gold belt.
    outline(
      "M0 166H768V585Q735 631 631 645Q384 672 137 645Q33 631 0 585Z",
      black,
    );
    outline(
      "M0 578Q41 610 133 622Q384 648 635 622Q727 610 768 578V632Q722 661 632 670Q384 694 136 670Q46 661 0 632Z",
      yellow,
      "#74541f",
      2,
    );
    const pane = outline(
      "M62 197Q62 183 89 183H679Q706 183 706 197L684 514Q680 562 623 570Q384 597 145 570Q88 562 84 514Z",
      vertical(183, 404, "#152536", "#304454", "#172e3b", "#11202e"),
      "#344854",
      4,
    );
    glass.push(pane);
    camera(176);
    markers(286, 595, 196, 10);
    // Artic end lamps in recessed housings with separate reflectors.
    for (const x of [92, 676]) {
      rect(
        x - 46,
        660,
        92,
        139,
        44,
        vertical(660, 139, "#064e40", "#057457"),
        "#002c24",
        2,
      );
      rect(x - 38, 670, 76, 122, 36, rubber, "#6e8685", 2);
      optic(x, 706, 29, true);
      optic(x, 763, 21, false);
      rect(x - 28, 819, 56, 12, 5, "#a62128", "#550c11", 2);
    }
    hsl(353, 714, 0.98, "#f8f6df");
    rect(176, 761, 416, 92, 11, "#176249", "#003f36", 3);
    rect(180, 765, 408, 85, 9, green, "#4d9881", 1.5);
    for (const x of [200, 568]) {
      bolt(x, 779);
      bolt(x, 838);
      rect(x + 9, 790, 25, 7, 3, "#183730");
    }
    // Access flap and recessed coupling receiver.
    rect(302, 782, 164, 92, 15, "#123e35", "#0a2c25", 3);
    rect(315, 790, 138, 84, 12, "#142026");
    rect(324, 801, 120, 59, 9, vertical(801, 59, "#455058", "#12191e"));
    rect(348, 808, 72, 48, 13, "#080f14", "#677277", 3);
    rect(360, 820, 48, 22, 6, "#55626a", "#292f32", 3);
    rect(0, 856, w, 9, 0, "#e7b847");
    rect(0, 865, w, 31, 0, vertical(865, 31, "#263638", "#101e21"));
  } else {
    // Blue and white HSL electric bus. Sealed upper light panel and dark
    // glazed tailgate flanked by the black edge pillars.
    rect(0, 171, w, 445, 0, black);
    rect(0, 606, w, 52, 0, white);
    rect(0, 600, w, 7, 0, "#232e37");
    const pane = rect(
      83,
      201,
      602,
      288,
      23,
      vertical(201, 288, "#263744", "#1a3043", "#0e1e2b"),
      "#354653",
      3,
    );
    glass.push(pane);
    camera(173);
    markers(269, 509, 230, 12);
    // Louvred heat exchanger, painted seam and recessed rear service door.
    rect(106, 535, 556, 58, 8, "#080f16", "#24313a", 2);
    for (let i = 0; i < 5; i++) {
      const y = 538 + i * 11;
      rect(114, y, 540, 6, 2, vertical(y, 6, "#5b6870", "#26313a", "#151f28"));
    }
    for (const x of [205, 381, 558]) rect(x, 536, 5, 55, 1, "#151f27");
    rect(105, 620, 558, 186, 8, "#9ca8af", "#68747e", 2);
    rect(
      110,
      624,
      548,
      176,
      7,
      vertical(624, 176, "#e4edf4", "#f6f9fb", "#dce6ee"),
    );
    for (const x of [129, 639]) {
      bolt(x, 644);
      bolt(x, 786);
      rect(x - 8, 710, 16, 30, 3, "#56616a");
      rect(x - 5, 711, 10, 24, 2, "#bec8cd");
    }
    hsl(328, 683, 1.34, "#007fc5");
    for (const x of [62, 706]) {
      rect(x - 35, 584, 70, 222, 31, "#151c25", "#384a53", 3);
      rect(x - 29, 591, 58, 207, 27, "#35111a");
      optic(x, 623, 25, true);
      optic(x, 682, 22, false);
      rect(x - 21, 715, 42, 18, 6, "#b8c5cb", "#51565b", 2);
      markers(x - 22, 746, 44, 37);
    }
    rect(
      0,
      809,
      w,
      66,
      0,
      vertical(809, 66, "#9aa8b2", "#edf4f9", "#c2ced8", "#7e8d9c"),
    );
    rect(0, 870, w, 26, 0, vertical(870, 26, "#253341", "#111821"));
    for (const x of [59, 709])
      rect(x - 34, 831, 68, 16, 5, "#b12329", "#64141c", 2);
    // Standard white Finnish plate, intentionally unassigned to a fleet ID.
    rect(287, 742, 194, 61, 7, "#182631");
    rect(295, 748, 178, 42, 4, "#e7e8e1", "#949fa8", 1.5);
    rect(295, 748, 18, 42, 1, "#164f9a");
    rect(323, 760, 116, 18, 2, "#5c6872");
    rect(253, 820, 262, 14, 5, steel);
    for (const x of [143, 229, 539, 625]) bolt(x, 841);
  }

  // Remove just enough alpha to tag the materials while retaining RGB.
  // The canvas is uploaded unpremultiplied and shared by every instance.
  g.globalCompositeOperation = "destination-out";
  for (const [paths, alpha] of [
    [glass, 180],
    [lights, 100],
  ]) {
    g.fillStyle = "rgba(0,0,0," + (1 - alpha / 255) + ")";
    for (const path of paths) g.fill(path);
  }
  g.restore();
}

// Alpha distinguishes windscreen, lights and painted composite panels.
function cabPaint(g) {
  g.scale(0.768, 0.768);
  const band = g.createLinearGradient(0, 0, 0, 1200);
  for (const [at, col] of [
    [0, "#d4d7de"],
    [0.09, "#f6fbff"],
    [0.46, "#edf3fc"],
    [0.54, "#e0e1ec"],
    [0.55, "#894cbe"],
    [0.72, "#753aa7"],
    [0.86, "#5b278c"],
    [0.864, "#363746"],
    [1, "#191f2c"],
  ])
    band.addColorStop(at, col);
  g.fillStyle = band;
  g.fillRect(0, 0, 1000, 1200);
  function path(s, fill, edge, width = 4) {
    const p = new Path2D(s);
    g.fillStyle = fill;
    g.fill(p);
    if (edge) {
      g.lineWidth = width;
      g.strokeStyle = edge;
      g.stroke(p);
    }
    return p;
  }
  function rect(x, y, w, h, r, c) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fillStyle = c;
    g.fill();
  }
  const bezel =
    "M 141 134 Q 146 84 219 76 Q 502 50 781 76 Q 854 84 859 134 L 902 603 Q 906 657 822 662 Q 495 698 178 662 Q 94 657 98 603 Z";
  path(bezel, "#0b111c", "#384250", 7);
  const glass = path(
    "M 166 232 Q 500 214 834 232 L 871 573 Q 876 609 815 613 Q 500 640 185 613 Q 124 609 129 573 Z",
    "#2d4356",
    "#445363",
    5,
  );
  g.save();
  g.clip(glass);
  g.globalCompositeOperation = "copy";
  g.fillStyle = "rgba(39,57,76,0.706)";
  g.fillRect(90, 180, 820, 490);
  g.restore();
  rect(262, 109, 476, 97, 10, "#101a23");
  for (const x of [278, 624]) {
    path("M " + x + " 623 l -40 -224 l 8 -1 l 45 226 Z", "#0a111c");
    rect(x - 49, 307, 12, 199, 5, "#0b1220");
  }
  g.font = "bold 34px Arial";
  g.textAlign = "center";
  g.fillStyle = "#ece7fa";
  g.fillText("HSL  HRT", 500, 755);
  rect(345, 855, 310, 302, 47, "#202433");
  rect(368, 875, 264, 224, 31, "#080f17");
  for (const s of [-1, 1]) {
    g.save();
    g.translate(500, 0);
    g.scale(s, 1);
    path(
      "M 0 830 Q 280 797 450 648 L 500 604 L 500 657 Q 350 832 0 863 Z",
      "#e6ebf0",
    );
    path(
      "M 241 796 Q 328 787 404 730 Q 437 707 444 739 L 439 849 Q 438 877 390 881 L 273 887 Q 227 884 241 796 Z",
      "#171923",
      "#474557",
      6,
    );
    for (const [x, y, r] of [
      [295, 839, 32],
      [386, 807, 41],
    ]) {
      for (const [scale, c] of [
        [1, "#808491"],
        [0.84, "#222433"],
        [0.68, "#c6cdd6"],
      ]) {
        g.beginPath();
        g.arc(x, y, r * scale, 0, Math.PI * 2);
        g.fillStyle = c;
        g.fill();
      }
    }
    rect(281, 986, 134, 25, 9, "#101721");
    for (let j = 0; j < 4; j++) rect(250, 1074 + j * 16, 167, 6, 2, "#111823");
    g.restore();
  }
}

// Two caged extractor fans.
function condenser(g) {
  g.fillStyle = "#27343e";
  g.fillRect(0, 0, 256, 512);
  for (let h of [128, 384]) {
    g.save();
    g.translate(128, h);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = "#626f7b";
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(6, 76, 45, 95);
      g.lineTo(0, 111);
      g.fill();
      g.rotate(Math.PI / 4);
    }
    for (let r = 22; r < 118; r += 9) {
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.lineWidth = r > 103 ? 5 : 3;
      g.strokeStyle = "#96a0ac";
      g.stroke();
    }
    g.fillStyle = "#99a3ae";
    g.fillRect(-2, -115, 4, 230);
    g.fillRect(-115, -2, 230, 4);
    g.beginPath();
    g.arc(0, 0, 17, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
}
