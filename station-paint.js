import {
  strip,
  stripCode,
  stripStride,
  stripType,
  stripWidth,
  vertexStride,
} from "./domain/street-strips.js";

// Digitized from Helsinki Ortoilmakuva_2025_5cm, EPSG:3857.
// 5120 x 3520, 10 pixels per simulation metre, north-west (0,304).
// Coordinates below are metres in tile 9327-4742. Keep the line work
// independent of the photograph (cars, shadows, tram wires, snow).
export function stationPaint() {
  const out = [];
  function vertex(x, z, s, t, k) {
    out.push(x, 0, z, s, t, k);
  }
  function quad(a, b, c, d, k) {
    for (const p of [a, b, c, c, d, a]) vertex(...p, k);
  }
  function line(x, z, u, v, width = 0.12, k = stripCode(strip.line)) {
    const l = Math.hypot(u - x, v - z);
    const dx = (v - z) / l,
      dz = (x - u) / l,
      h = width / 2;
    const edge = (a, b, s) => [a + dx * s, b + dz * s, s, h];
    quad(edge(x, z, h), edge(u, v, h), edge(u, v, -h), edge(x, z, -h), k);
  }
  function dashed(x, z, u, v, period = 4, length = 1.35, width = 0.12) {
    const d = Math.hypot(u - x, v - z),
      dx = (u - x) / d,
      dz = (v - z) / d;
    for (let i = 0; i < d; i += period) {
      const j = Math.min(i + length, d);
      if (j - i > 0.05)
        line(x + dx * i, z + dz * i, x + dx * j, z + dz * j, width);
    }
  }
  // Cover the generic kerbs where the carriageway fans out to a
  // third lane and where the terminal exit crosses the footway.
  function carriageway(rows, half) {
    let length = 0;
    for (let i = 1; i < rows.length; i++) {
      const [a, b, c, d] = rows[i - 1],
        [e, f, g, h] = rows[i];
      const next = length + Math.hypot(e - a, f - b);
      quad(
        [a, b, -half, length],
        [e, f, -half, next],
        [g, h, half, next],
        [c, d, half, length],
        stripCode(strip.junction, half),
      );
      length = next;
    }
  }
  carriageway(
    [
      [236, 397, 247, 396],
      [243.5, 405, 254.5, 404.6],
      [252, 415.6, 265, 415],
    ],
    4.1,
  );
  carriageway(
    [
      [187, 417.3, 187.4, 425.2],
      [205, 416.45, 205.4, 425],
      [231, 415.8, 231.4, 424.9],
      [261, 414.5, 261.4, 423.65],
      [285, 413.6, 285.4, 422.3],
    ],
    4.5,
  );
  carriageway(
    [
      [191, 437.4, 191.3, 445.8],
      [231, 435, 231.4, 443.1],
      [268, 433, 271.5, 440.15],
    ],
    4,
  );
  // Coordinates of the centre of the first bar, then the measured
  // pitch, bar length, count and the stagger of the row.
  function zebra(x, z, dx, dz, w, count, skew = 0, width = 0.5) {
    const d = Math.hypot(dx, dz),
      a = ((-dz + skew * dx) / d) * w * 0.5,
      b = ((dx + skew * dz) / d) * w * 0.5;
    for (let i = 0; i < count; i++) {
      const u = x + i * dx,
        v = z + i * dz;
      line(u - a, v - b, u + a, v + b, width);
    }
  }
  // Kaivokatu from Postikatu to the east side of Rautatientori.
  for (const [x, z, n, w] of [
    [78.7, 423.9, 7, 8],
    [79.2, 433.2, 7, 8],
    [79.8, 442.1, 7, 8],
    [141.4, 420.9, 7, 8],
    [141.9, 430.6, 7, 8],
    [142.4, 438.8, 7, 8],
    [197, 417.1, 9, 9.6],
    [197.5, 427.4, 7, 9.4],
    [197.8, 437.4, 8, 9.4],
    [223.4, 416.95, 9, 9.8],
    [223.9, 427.2, 6, 9.8],
    [224.2, 435.9, 8, 9.8],
  ])
    zebra(x, z, 0.044, 0.962, w, n);
  zebra(206.5, 409.1, 1, -0.04, 5.25, 7);
  zebra(249.35, 410.94, 1.56, -0.1, 4.75, 6, 0.83, 0.72);
  dashed(243.6, 405.9, 254.5, 405.37, 1.75, 1, 0.6);
  for (const z of [416.6, 419.5]) {
    for (const [a, b] of [
      [85.9, 90.8],
      [132.4, 137.4],
      [145.1, 149.5],
      [185.5, 191],
      [204.6, 213.4],
    ]) {
      if (a > 200 && z < 417) continue;
      const y = z - (a - 86) * 0.054 + (a > 200 ? 1.67 : 0);
      dashed(a, y, b, y - (b - a) * 0.054, 1, 0.49, 0.52);
    }
  }

  for (const [x, n] of [
    [203.1, 7],
    [213.4, 9],
    [226.2, 9],
    [239.4, 10],
  ])
    zebra(x, 343.9 - (x - 203) * 0.048, 1.04, -0.05, 9.6, n);
  // Kaisaniemenkatu bend. The tram reservation splits the crossing.
  zebra(322.65, 317.15, 1, -0.042, 4.9, 7);
  zebra(338.1, 316.55, 1, -0.042, 4.9, 8);
  zebra(325.95, 383.1, 1, -0.042, 7.9, 7);
  zebra(334.9, 382.7, 1, -0.042, 7.9, 10);
  zebra(312.5, 402.5, 0.51, 0.8, 9.8, 8);
  zebra(323.5, 420.35, 0.51, 0.8, 10.5, 6);
  // Lane separators, stop lines, bus terminal and station cycle crossing.
  for (const endpoints of [
    [85.9, 422.9, 86.1, 429.1],
    [151.2, 419.9, 151.5, 425.7],
    [187.9, 439, 188.2, 445.8],
    [233.35, 416.1, 233.75, 424.9],
    [268.1, 432.9, 272.1, 439.8],
    [313.4, 425.5, 316.1, 430.3],
    [325.3, 373.95, 331.4, 373.7],
    [46.9, 430.3, 48.95, 434.1],
    [47.4, 429.3, 50.7, 425.1],
  ])
    line(...endpoints, 0.48);
  for (const endpoints of [
    [60, 427.1, 85.8, 426],
    [86.6, 425.9, 151.4, 422.9],
    [151.8, 422.8, 218, 419.85],
    [229, 419.2, 255.1, 418.01],
    [229, 422.06, 258.1, 420.73],
    [272, 436.55, 298, 435.1],
    [324.9, 319, 328.9, 374],
  ])
    dashed(...endpoints);
  dashed(89.45, 432.55, 133.5, 430.55, 0.84, 0.29, 3.55);
  dashed(89.8, 443.8, 134, 441.82, 0.84, 0.29, 3.22);
  dashed(321.9, 320, 325, 373, 0.98, 0.53, 0.13);
  dashed(271.7, 439.65, 300.2, 438.2, 2, 0.98);
  line(233.5, 418.99, 239.7, 418.71);
  line(233.5, 421.86, 239.7, 421.58);
  // Yellow box bounded by the diagonal exit from the bus terminal.
  const box = [
    [251.9, 415],
    [269, 414.45],
    [275.6, 422.9],
    [260.6, 423.65],
  ];
  const xy = box.map(([x, z]) => [x, z, x - 251.9, z - 415]);
  quad(...xy, stripCode(strip.hatch));
  for (let i = 0; i < 4; i++)
    line(...box[i], ...box[(i + 1) % 4], 0.17, stripCode(strip.border));
  // Speed roundels. The SDF uses local metres, elongated along travel.
  function roundel(x, z, angle) {
    const a = Math.cos(angle),
      b = Math.sin(angle);
    const p = (s, t) => [x + a * s - b * t, z + b * s + a * t, s, t];
    quad(
      p(-1.48, -1.92),
      p(1.48, -1.92),
      p(1.48, 1.92),
      p(-1.48, 1.92),
      stripCode(strip.speed30),
    );
  }
  for (const z of [416.95, 419.82, 422.7]) roundel(246.7, z, -1.616);
  for (const x of [323.6, 326.9]) roundel(x, 307.4, Math.PI - 0.044);
  function arrow(x, z, yaw, branch, straight = true) {
    const a = Math.cos(yaw),
      b = Math.sin(yaw);
    const point = (s, t) => [x + a * s - b * t, z + b * s + a * t];
    function head(x, y, dx, dy) {
      const v = (u, w) => [
        ...point(x + dx * u - dy * w, y + dy * u + dx * w),
        0,
        1,
      ];
      quad(
        v(0, 0),
        v(-1.85, 0.49),
        v(-1.85, -0.49),
        v(0, 0),
        stripCode(strip.line),
      );
    }
    line(...point(-2.5, 0), ...point(straight ? 1 : 0.32, 0), 0.23);
    if (straight) head(2.5, 0, 1, 0);
    if (branch) {
      line(...point(-0.52, 0), ...point(0.33, branch * 0.69), 0.23);
      head(0.45, branch * 0.99, 0.8, branch * 0.6);
    }
  }
  arrow(238.4, 417.25, Math.PI - 0.048, 0);
  arrow(238.4, 420.09, Math.PI - 0.048, 0);
  arrow(238.4, 423.13, Math.PI - 0.048, -1, false);
  arrow(295, 432.05, -0.16, -1);
  arrow(295.6, 436.3, -0.17, 1);
  arrow(55.8, 429.7, Math.PI - 0.24, 0);
  arrow(55.1, 426.5, Math.PI - 0.12, 1, false);
  arrow(69.7, 425.4, Math.PI - 0.055, 1, false);
  return new Float32Array(out);
}

// Replace only the procedural crossings represented by the tracing.
export function tracedCrossing([x, z]) {
  return [
    [79, 436, 6, 14],
    [141, 432, 6, 14],
    [197, 429, 6, 14],
    [224, 429, 6, 14],
    [209, 409, 4, 4],
    [253, 409, 5, 4],
    [223, 347, 22, 3],
    [332, 316, 10, 3],
    [333, 383, 11, 3],
    [318, 405, 5, 4],
    [327, 420, 4, 4],
  ].some(([a, b, w, h]) => Math.abs(x - a) < w && Math.abs(z - b) < h);
}

// Reuse the exact miter geometry at the station and Kaisaniemenkatu.
// Only the two steel bands survive in the final road shader pass.
export function crossingRails(raw) {
  const out = [];
  for (let i = 0; i < raw.length; i += stripStride) {
    if (stripType(raw[i + 5]) !== strip.tram) continue;
    const a = raw[i],
      b = raw[i + 2],
      c = raw[i + 12],
      d = raw[i + 14];
    if (
      Math.min(a, c) > 356 ||
      Math.max(a, c) < 38 ||
      Math.max(b, d) < 308 ||
      Math.min(b, d) > 455
    )
      continue;
    const steel = stripCode(strip.exposedTram, stripWidth(raw[i + 5]));
    for (let j = i; j < i + stripStride; j += vertexStride)
      out.push(raw[j], raw[j + 1], raw[j + 2], raw[j + 3], raw[j + 4], steel);
  }
  return new Float32Array(out);
}
