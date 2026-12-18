// The survey has a flat street-level photo and a plain parapet. Place the
// arcade in front of it and fit terrace rails to the two measured setbacks.
export function palaceTrim(length, quad, strip, point, index) {
  function box(x, y, z, w, h, d, k) {
    const a = x - w / 2,
      b = x + w / 2,
      l = y - h / 2,
      t = y + h / 2,
      u = z - d / 2,
      v = z + d / 2;
    for (const s of [a, b]) quad([s, l, u], [s, l, v], [s, t, v], [s, t, u], k);
    for (const s of [l, t]) quad([a, s, u], [b, s, u], [b, s, v], [a, s, v], k);
    for (const s of [u, v]) strip(a, b, l, t, s, k);
  }
  // Continuous glazed lobby, metal transoms and paired white piers.
  strip(0, length, 1.43, 8.15, 0.095, 3);
  for (let i = 0; i < 60; i++)
    box(((i + 0.5) * length) / 60, 4.78, 0.139, 0.068, 6.69, 0.062, 1);
  for (const y of [2.41, 4.92, 5.23, 7.77])
    box(length * 0.5, y, 0.16, length, 0.095, 0.096, 1);
  for (let i = 0; i < 12; i++) {
    const x = 3.12 + i * 6.82;
    for (const side of [-1, 1])
      box(x + side * 0.31, 4.85, 0.539, 0.442, 6.56, 0.74, 4);
    box(x, 2.1, 0.54, 1.16, 0.83, 0.76, 1);
  }
  box(0.5 * length, 8.04, 0.552, length, 0.22, 0.93, 4);
  for (const [x, w] of [
    [7.5, 14.4],
    [67.6, 26.8],
  ]) {
    box(x, 5.24, 1.19, w, 0.22, 2.03, 4);
    box(x, 5.09, 1.2, w - 0.05, 0.08, 2, 6);
    box(x, 5.22, 2.23, w, 0.139, 0.068, 1);
  }
  for (const [height, d, start, end] of [
    [26.66, -0.28, 2.8, 79.7],
    [29.74, -2.36, 5.6, 77.4],
  ]) {
    box((start + end) / 2, height + 1.01, d, end - start, 0.059, 0.063, 1);
    box((start + end) / 2, height + 0.14, d, end - start, 0.046, 0.048, 1);
    for (let x = start; x < end; x += 1.46)
      box(x, height + 0.52, d, 0.033, 1.04, 0.045, 1);
  }
  // Extrude the six gilded letters from simple outlines. Local s increases
  // toward the south, to the viewer's left when seen from the harbour.
  const h = 1.96,
    y0 = 33.57,
    z0 = -4.15;
  const centre = 27.8;
  box(centre, y0 - 0.084, z0 - 0.16, 11.86, 0.098, 0.128, 1);
  box(centre, y0 + 0.77, z0 - 0.22, 11.86, 0.075, 0.075, 1);
  for (const [i, letter] of [..."PALACE"].entries()) {
    const rings = glyphs[letter];
    const vertices = rings.flat();
    const origin = centre + (2.5 - i) * 2.02 + 0.76;
    box(origin - 0.72, y0 + 0.44, z0 - 0.22, 0.075, 1.15, 0.075, 1);
    const coord = ([x, y], z) => [origin - h * x, y0 + h * y, z];
    const triangles = caps[letter];
    for (const depth of [z0, z0 - 0.155]) {
      // Emit caps via the same attribute writer as the wall panels.
      const first = point(...coord(vertices[0], depth), 5);
      for (const v of vertices.slice(1)) point(...coord(v, depth), 5);
      for (const t of triangles) index.push(first + t);
    }
    for (const ring of rings)
      ring.forEach((v, j) => {
        const next = ring[(j + 1) % ring.length];
        quad(
          coord(v, z0),
          coord(next, z0),
          coord(next, z0 - 0.155),
          coord(v, z0 - 0.155),
          5,
        );
      });
  }
}

export const glyphs = {
  P: [
    [
      [0, 0],
      [0.16, 0],
      [0.16, 0.38],
      [0.49, 0.38],
      [0.65, 0.43],
      [0.75, 0.56],
      [0.75, 0.82],
      [0.64, 0.95],
      [0.51, 1],
      [0, 1],
    ],
    [
      [0.16, 0.515],
      [0.16, 0.862],
      [0.47, 0.862],
      [0.588, 0.788],
      [0.588, 0.595],
      [0.465, 0.515],
    ],
  ],
  A: [
    [
      [0, 0],
      [0.168, 0],
      [0.25, 0.25],
      [0.61, 0.25],
      [0.7, 0],
      [0.87, 0],
      [0.514, 1],
      [0.357, 1],
    ],
    [
      [0.295, 0.39],
      [0.43, 0.81],
      [0.565, 0.39],
    ],
  ],
  L: [
    [
      [0, 0],
      [0.66, 0],
      [0.66, 0.14],
      [0.16, 0.14],
      [0.16, 1],
      [0, 1],
    ],
  ],
  C: [
    [
      [0.79, 0.15],
      [0.69, 0.28],
      [0.555, 0.154],
      [0.326, 0.154],
      [0.189, 0.292],
      [0.165, 0.475],
      [0.19, 0.706],
      [0.316, 0.842],
      [0.534, 0.852],
      [0.69, 0.736],
      [0.79, 0.872],
      [0.585, 1],
      [0.265, 1],
      [0.055, 0.801],
      [0, 0.51],
      [0.062, 0.201],
      [0.264, 0],
      [0.578, 0],
    ],
  ],
  E: [
    [
      [0, 0],
      [0.69, 0],
      [0.69, 0.14],
      [0.16, 0.14],
      [0.16, 0.457],
      [0.616, 0.457],
      [0.616, 0.594],
      [0.16, 0.594],
      [0.16, 0.858],
      [0.685, 0.858],
      [0.685, 1],
      [0, 1],
    ],
  ],
};
// Fixed glyph outlines. The geometry test verifies these caps against
// earcut so the entire polygon triangulator need not ship for five letters.
export const caps = {
  P: [
    0, 10, 11, 0, 1, 2, 2, 3, 4, 2, 4, 5, 5, 6, 7, 5, 7, 8, 9, 0, 11, 9, 11, 12,
    10, 0, 2, 8, 9, 12, 8, 12, 13, 15, 10, 2, 15, 2, 5, 5, 8, 13, 5, 13, 14, 5,
    14, 15,
  ],
  A: [
    0, 8, 9, 8, 0, 1, 8, 1, 2, 8, 2, 3, 3, 4, 5, 3, 5, 6, 6, 7, 0, 6, 0, 9, 6,
    9, 10, 10, 8, 3, 10, 3, 6,
  ],
  L: [4, 5, 0, 0, 1, 2, 0, 2, 3, 0, 3, 4],
  C: [
    16, 17, 0, 0, 1, 2, 0, 2, 3, 8, 9, 10, 8, 10, 11, 8, 11, 12, 12, 13, 14, 14,
    15, 16, 16, 0, 3, 16, 3, 4, 7, 8, 12, 7, 12, 14, 14, 16, 4, 14, 4, 5, 14, 5,
    6, 14, 6, 7,
  ],
  E: [
    0, 1, 2, 0, 2, 3, 0, 3, 4, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 8, 11, 0,
    0, 4, 7, 0, 7, 8,
  ],
};
