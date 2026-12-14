// Local station coordinates. The two returns and the west wing stop at
// the breaks in the municipal mesh. Repeated joinery inferred from photos.
export function stationBays(box) {
  const stone = [0.617, 0.479, 0.389, 7],
    plinth = [0.42, 0.321, 0.268, 7],
    shadow = [0.098, 0.088, 0.074],
    bronze = [0.283, 0.208, 0.136],
    gold = [0.581, 0.442, 0.272],
    copper = [0.254, 0.436, 0.393, 10],
    glass = [0.211, 0.281, 0.309, 2];
  function facade(x, z, sign, span, number, top) {
    function part(u, y, v, w, h, d, material) {
      const a = x + (sign ? sign * v : u),
        b = z + (sign ? -sign * u : v);
      box(
        140.5 + 0.998542 * a + 0.053974 * b,
        y,
        395.5 - 0.053974 * a + 0.998542 * b,
        w,
        h,
        d,
        material,
        0.054 + (sign * Math.PI) / 2,
      );
    }
    const step = span / number;
    part(0, (top + 3) / 2, -0.12, span, top - 3, 0.46, stone);
    part(0, 4.35, 0.17, span, 0.94, 0.33, plinth);
    part(0, top - 0.24, 0.19, span, 0.34, 0.52, plinth);
    part(0, top, 0.18, span + 0.16, 0.14, 0.67, copper);
    for (let i = 0; i < number; i++) {
      const a = (i + 0.5) * step - span / 2,
        clear = step - 0.89;
      part(a, 9.17, 0.179, clear + 0.22, 8.52, 0.144, shadow);
      part(a, 9.17, 0.26, clear, 8.29, 0.041, glass);
      for (const side of [-1, 1]) {
        part(
          a + side * (clear / 2 + 0.088),
          9.2,
          0.339,
          0.172,
          8.54,
          0.423,
          plinth,
        );
        part(
          a + side * (clear / 2 + 0.223),
          9.24,
          0.311,
          0.107,
          8.71,
          0.364,
          stone,
        );
        part(
          a + side * (clear / 2 - 0.078),
          9.15,
          0.315,
          0.072,
          8.29,
          0.089,
          bronze,
        );
      }
      for (const side of [-1, 0, 1]) {
        const u = a + side * clear * 0.25;
        part(u, 9.17, 0.337, 0.108, 8.4, 0.136, bronze);
        part(u, 9.17, 0.412, 0.035, 8.4, 0.031, gold);
      }
      for (let j = 1; j <= 9; j++)
        part(a, 5 + j * 0.834, 0.309, clear, 0.064, 0.06, bronze);
      part(a, 4.925, 0.271, clear + 0.59, 0.21, 0.69, stone);
      part(a, 5.044, 0.44, clear + 0.49, 0.045, 0.413, copper);
      part(a, 13.47, 0.31, clear + 0.51, 0.21, 0.536, plinth);
      part(a, 13.635, 0.245, clear + 0.52, 0.115, 0.424, stone);
      part(a, 14.48, 0.152, clear - 0.07, 1.4, 0.075, stone);
    }
    for (let i = 0; i <= number; i++) {
      const a = (i - number / 2) * step;
      part(a, (top + 4.4) / 2, 0.315, 0.336, top - 4.91, 0.54, stone);
      part(a, 4.57, 0.289, 0.46, 0.51, 0.73, plinth);
    }
  }
  facade(-32.88, -10.835, 0, 28.22, 7, 15.61);
  for (const side of [-1, 1]) {
    const x = side < 0 ? -18.87 : 18.44;
    facade(x, -7.07, side, 7.54, 2, 15.59);
    facade(x, -0.45, side, 5.67, 2, 16.56);
  }
}
