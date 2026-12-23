import * as T from "three";

// Folded hood at the back of the neck: height, half-width, half-depth, forward.
export const hood = [
  [1.239, 0, 0],
  [1.28, 0.101, 0.079, -0.027],
  [1.36, 0.147, 0.093, -0.035],
  [1.433, 0.16, 0.105, -0.018],
  [1.461, 0.149, 0.097, -0.015],
  [1.495, 0.136, 0.091],
  [1.526, 0.109, 0.071, 0.016],
  [1.51, 0.072, 0.036, 0.034],
  [1.464, 0, 0, 0.026],
];
// Garment accessories share the jacket's rest coordinates, with +Z forward.
// Unused pieces collapse inside the torso, keeping all outfits in one batch.
export function wardrobe({ rings, add }) {
  // For woven strips, fit the curve in an unscaled coordinate system before
  // flattening its cross section. Both ends are sewn into the parent garment.
  function piping(kind, path, segments, radius, width = 1, depth = 1) {
    const curve = new T.CatmullRomCurve3(
      path.map(([x, y, z]) => new T.Vector3(x / width, y, z / depth)),
    );
    const geometry = new T.TubeGeometry(curve, segments, radius, 6);
    geometry.scale(width, 1, depth);
    // Straps and handles know their ring and angle, so that the shader can
    // bend them into the legs and the tail of a dog.
    const rows = kind === 20 || kind === 28
      ? Array.from({ length: (segments + 1) * 7 }, (_, i) =>
        (path[0][0] > 0 ? 16 : 0) + Math.floor(i / 7) + ((i % 7) % 6) / 8)
      : 0;
    add(geometry, 0, 0, 0, kind, rows);
  }
  function block(kind, x, y, z, width, height, depth, roll = 0) {
    const geometry = new T.BoxGeometry(width, height, depth).rotateZ(roll);
    add(geometry, x, y, z, kind);
  }
  for (const s of [-1, 1]) {
    // Padded straps wrap the shoulder and turn into the side of the pack.
    piping(
      20,
      [
        [0.1 * s, 1.355, -0.166],
        [0.104 * s, 1.437, -0.104],
        [0.11 * s, 1.489, -0.034],
        [0.114 * s, 1.476, 0.04],
        [0.115 * s, 1.41, 0.107],
        [0.12 * s, 1.306, 0.125],
        [0.135 * s, 1.217, 0.103],
        [0.158 * s, 1.147, 0.05],
        [0.164 * s, 1.112, -0.013],
        [0.11 * s, 1.084, -0.145],
      ],
      11,
      0.01,
      2.6,
    );
    block(21, 0.121 * s, 1.298, 0.138, 0.049, 0.022, 0.014, -s * 0.09);
    // Welt pockets slant toward the flanks below the rib cage.
    piping(
      22,
      [
        [0.077 * s, 1.132, 0.101],
        [0.092 * s, 1.11, 0.117],
        [0.134 * s, 1.014, 0.115],
        [0.156 * s, 0.97, 0.076],
      ],
      4,
      0.006,
      1.6,
    );
    // Hood cords and metal tips.
    piping(
      23,
      [
        [0.063 * s, 1.468, 0.105],
        [0.056 * s, 1.431, 0.149],
        [0.057 * s, 1.38, 0.164],
        [0.051 * s, 1.327 + 0.022 * s, 0.163],
      ],
      4,
      0.0038,
    );
    block(24, 0.051 * s, 1.323 + 0.022 * s, 0.163, 0.008, 0.021, 0.008);
    // A stitched fold rolls over the front of a long wool coat.
    piping(
      25,
      [
        [0.082 * s, 1.482, 0.058],
        [0.09 * s, 1.431, 0.107],
        [0.071 * s, 1.355, 0.142],
        [0.038 * s, 1.282, 0.149],
        [0.012 * s, 1.196, 0.13],
      ],
      5,
      0.011,
      3,
      0.4,
    );
  }
  // Folded hood at the back of the neck.
  rings(
    26,
    0,
    0,
    -0.106,
    hood,
    12,
  );
  // A separate front compartment, zip tape, grab handle and leather patch
  // make the pack legible from a following camera.
  rings(
    27,
    0,
    0,
    -0.234,
    [
      [1.047, 0, 0],
      [1.056, 0.113, 0.039],
      [1.085, 0.134, 0.05],
      [1.194, 0.131, 0.054],
      [1.222, 0.117, 0.037],
      [1.232, 0, 0],
    ],
    10,
  );
  piping(
    28,
    [
      [-0.122, 1.172, -0.246],
      [-0.106, 1.205, -0.269],
      [0, 1.211, -0.284],
      [0.106, 1.205, -0.269],
      [0.122, 1.172, -0.246],
    ],
    8,
    0.005,
  );
  piping(
    28,
    [
      [-0.054, 1.396, -0.166],
      [-0.039, 1.456, -0.177],
      [0.039, 1.456, -0.177],
      [0.054, 1.396, -0.166],
    ],
    6,
    0.009,
  );
  block(29, -0.081, 1.188, -0.279, 0.012, 0.043, 0.012, -0.15);
  block(30, 0, 1.314, -0.259, 0.062, 0.032, 0.012);
  // Cross-body bag on the left hip. The strap runs over the far shoulder.
  rings(
    33,
    0,
    -0.196,
    -0.03,
    [
      [0.815, 0, 0],
      [0.822, 0.036, 0.1],
      [0.88, 0.044, 0.118],
      [1.0, 0.038, 0.112],
      [1.022, 0.026, 0.1],
      [1.026, 0, 0],
    ],
    10,
    0.6,
  );
  piping(
    34,
    [
      [-0.19, 1.0, 0.07],
      [-0.135, 1.12, 0.115],
      [-0.03, 1.29, 0.153],
      [0.07, 1.42, 0.107],
      [0.112, 1.487, 0.0],
      [0.075, 1.42, -0.115],
      [-0.03, 1.28, -0.127],
      [-0.135, 1.11, -0.113],
      [-0.19, 1.0, -0.11],
    ],
    13,
    0.009,
    2,
  );
  // Jacket hardware.
  block(31, 0.003, 1.39, 0.139, 0.006, 0.022, 0.008, 0.16);
  for (const y of [1.174, 1.076, 0.978, 0.88])
    block(32, 0.034, y, y > 1 ? 0.133 : 0.142, 0.016, 0.016, 0.015);
}
