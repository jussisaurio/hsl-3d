// Canonical metres. Scale to transmitted overall length and beam on the GPU.
// Surface codes 1 = glazing, 2 = portholes, 3 = emissive, 4 = corrugated,
// 5 = ship paint, 6 = cabin windows, 7 = teak, 8 = low cabin windows.
const dimensions = {
  liner: [190, 32],
  cargo: [160, 25],
  tanker: [160, 25],
  tug: [30, 11],
  launch: [28, 7],
  sail: [26, 6],
  utility: [75, 16],
};
const ivory = 0xefece0,
  gray = 0xb3bfc0,
  deck = 0x747e7d,
  ink = 0x152430,
  rust = 0x9a3e34,
  orange = 0xeb7232,
  glass = 0x213d52;
export function hullGeometry(kind, near) {
  const [length, beam] = dimensions[kind];
  const xyz = [],
    finish = [],
    index = [];
  let airDraft = 0;
  function vertex([x, y, z], paint, k) {
    if (y > airDraft) airDraft = y;
    xyz.push(x, y, z);
    finish.push(paint >> 16, (paint >> 8) & 255, paint & 255, k);
  }
  function quad(a, b, c, d, paint, k = 0) {
    const i = xyz.length / 3;
    vertex(a, paint, k);
    vertex(b, paint, k);
    vertex(c, paint, k);
    vertex(d, paint, k);
    index.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  function block(x, y, z, w, h, l, paint, k = 0, shift = 0, roof = paint) {
    const row = (dy, dz) => [
      [x - w / 2, y + dy, z + dz - l / 2],
      [x + w / 2, y + dy, z + dz - l / 2],
      [x + w / 2, y + dy, z + dz + l / 2],
      [x - w / 2, y + dy, z + dz + l / 2],
    ];
    const a = row(0, 0),
      b = row(h, shift);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      quad(a[i], a[j], b[j], b[i], paint, k);
    }
    quad(...b, roof);
    if (near) quad(...a, paint);
  }
  // Double-sided strips for safety rails. At these widths a box per upright
  // was spending most of the close ferry budget on sub-pixel back faces.
  function rail(x, y, z, endX, endZ, h, spacing) {
    const dx = endX - x,
      dz = endZ - z;
    const n = Math.ceil(Math.hypot(dx, dz) / spacing);
    const p = (t, u) => [x + t * dx, y + u * h, z + t * dz];
    for (const u of [0.52, 1])
      quad(p(0, u - 0.075), p(1, u - 0.075), p(1, u), p(0, u), ivory);
    const r = (0.05 * h) / Math.hypot(dx, dz);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      quad(p(t - r, 0), p(t + r, 0), p(t + r, 1), p(t - r, 1), gray);
    }
  }
  function rescueBoat(side, z) {
    // Narrow keel, full rub rail and tapered weather cover.
    const ring = (w, y, l) => {
      const pt = (a, b) => [side * 14.93 + w * a, y, z + l * b];
      return [
        pt(-0.45, -1),
        pt(0.45, -1),
        pt(1, -0.72),
        pt(1, 0.72),
        pt(0.45, 1),
        pt(-0.45, 1),
        pt(-1, 0.72),
        pt(-1, -0.72),
      ];
    };
    const keel = ring(0.56, 18.65, 5.2),
      rim = ring(1.05, 19.77, 6),
      top = ring(0.68, 20.72, 4.7);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      quad(keel[i], keel[j], rim[j], rim[i], orange);
      quad(rim[i], rim[j], top[j], top[i], 0xff9a47);
    }
    for (const row of [keel, top]) {
      quad(row[0], row[1], row[2], row[7], ivory);
      quad(row[7], row[2], row[3], row[6], ivory);
      quad(row[6], row[3], row[4], row[5], ivory);
    }
    block(side * 15.88, 19.7, z, 0.17, 0.14, 8.6, ink);
    block(side * 15.76, 20.07, z, 0.17, 0.25, 6.6, glass, 1);
  }
  function stack(x, y, z, r, h, paint, top = r, k = 0) {
    const n = near ? 10 : 5,
      pt = (i, t) => [
        x + (t ? top : r) * Math.cos((2 * Math.PI * i) / n),
        y + t * h,
        z + (t ? top : r) * Math.sin((2 * Math.PI * i) / n),
      ];
    for (let i = 0; i < n; i++) {
      quad(pt(i, 0), pt(i + 1, 0), pt(i + 1, 1), pt(i, 1), paint, k);
      if (top > 0) {
        const j = xyz.length / 3;
        vertex([x, y + h, z], paint, k);
        vertex(pt(i, 1), paint, k);
        vertex(pt(i + 1, 1), paint, k);
        index.push(j, j + 1, j + 2);
      }
    }
  }
  function mast(z, y, h) {
    block(0, y, z, 0.026 * h, h, 0.026 * h, ivory);
    if (!near) return;
    for (const u of [0.34, 0.61, 0.8])
      block(
        0,
        y + u * h,
        z,
        Math.min(beam * 0.79, (1 - u) * h * 0.46),
        0.022 * h,
        0.05 * h,
        ivory,
      );
    block(0, y + h, z, 0.05 * h, 0.045 * h, 0.05 * h, 0xffe6c2, 3);
  }
  const liner = kind === "liner",
    cargo = kind === "cargo" || kind === "tanker",
    tug = kind === "tug",
    utility = kind === "utility",
    sail = kind === "sail";
  const height = liner ? 10 : cargo ? 9 : tug ? 2.45 : utility ? 5.8 : 1.75;
  // Stations describe longitudinal fraction, half-breadth, flare and sheer.
  const stations = near
    ? [
        [-0.5, 0.002, 0.82, 0.22],
        [-0.485, 0.17, 0.55, 0.16],
        [-0.46, 0.38, 0.38, 0.1],
        [-0.425, 0.62, 0.22, 0.05],
        [-0.37, 0.84, 0.12, 0.02],
        [-0.3, 0.96, 0.04, 0],
        [-0.21, 1, 0.02, 0],
        [0.26, 1, 0.02, 0],
        [0.41, 0.97, 0.07, 0],
        [0.474, 0.9, 0.2, 0],
        [0.5, 0.76, 0.35, 0],
      ]
    : [
        [-0.5, 0.002, 0.65, 0.22],
        [-0.43, 0.61, 0.22, 0.05],
        [-0.3, 0.96, 0.04, 0],
        [0.4, 0.97, 0.07, 0],
        [0.5, 0.76, 0.35, 0],
      ];
  function point(i, s, t) {
    const [z, w, flare, rise] = stations[i];
    return [
      s * w * beam * 0.5 * (1 - flare * (1 - t)),
      height * t * (1 + rise),
      length * (z - z * 0.064 * (1 - t) * flare),
    ];
  }
  const bands = near
    ? [
        [-0.5, 0.06, rust, 0],
        [0.06, 0.14, ink, 0],
        [0.14, 0.72, liner || sail ? ivory : ink, liner || sail ? 0 : 5],
        [0.72, 1, liner ? ivory : ink, liner ? 2 : 5],
      ]
    : [
        [-0.5, 0.14, rust, 0],
        [0.14, 1, liner || sail ? ivory : ink, liner || sail ? 0 : 5],
      ];
  if (liner) {
    bands.splice(
      near ? 2 : 1,
      1,
      [0.14, 0.43, ivory, 0],
      [0.43, 0.63, ink, 5],
      [0.63, near ? 0.72 : 1, ivory, 0],
    );
  }
  for (let i = 1; i < stations.length; i++) {
    for (const s of [-1, 1])
      for (const [a, b, col, k] of bands)
        quad(
          point(i - 1, s, a),
          point(i, s, a),
          point(i, s, b),
          point(i - 1, s, b),
          col,
          k,
        );
    quad(
      point(i - 1, -1, 1),
      point(i - 1, 1, 1),
      point(i, 1, 1),
      point(i, -1, 1),
      deck,
      7,
    );
  }
  for (const i of [0, stations.length - 1])
    for (const [a, b, col, k] of bands)
      quad(
        point(i, -1, a),
        point(i, 1, a),
        point(i, 1, b),
        point(i, -1, b),
        col,
        k,
      );
  if (liner) {
    // Cabin decks, recessed promenade, wing bridge and terraced sun deck.
    block(0, 10, 9, 29, 9, 154, ivory, 6, 0, deck);
    block(0, 19, 6, 27.8, 2.4, 144, glass, 1);
    block(0, 21.4, 6, 29.3, 0.6, 145, ivory);
    block(0, 22, 6, 27.8, 6, 141, ivory, 6, 0, deck);
    block(0, 28, 2, 27, 2.4, 128, glass, 1);
    block(0, 30.4, 2, 28, 0.55, 129, ivory, 0, 0, 0x9b9d92);
    block(0, 28, -63, 31.7, 2.2, 9, glass, 1, -1.3);
    block(0, 30.2, -64.3, 32, 0.5, 9.5, ivory);
    block(0, 31, 34, 11, 7, 13, ink, 5, 3);
    block(0, 38, 37, 11.3, 1.8, 13.3, ink);
    mast(-53, 30.95, 9);
    if (near) {
      for (const side of [-1, 1]) {
        for (let j = 0; j < 6; j++) {
          const z = -36 + j * 16;
          block(side * 14, 18.3, z, 0.5, 3.8, 14, gray);
          rescueBoat(side, z);
          for (const d of [-5, 5])
            block(side * 14.9, 20.65, z + d, 0.17, 1.4, 0.32, gray);
        }
        rail(side * 13.8, 30.95, -61, side * 13.8, 66, 1.08, 2.7);
        rail(side * 14.25, 19, 78, side * 14.25, 85.8, 1, 2);
        rail(side * 13.6, 28, 66.1, side * 13.6, 76.4, 1, 2);
        stack(side * 3, 39.8, 37, 1.75, 1.3, ink);
        block(side * 6, 10.62, -78, 2, 1.35, 3, gray);
        block(
          side * 15.65,
          29.5,
          -68,
          0.5,
          0.5,
          0.75,
          side < 0 ? 0xff3820 : 0x42ff9b,
          3,
        );
        stack(side * 8, 30.95, -30, 1.45, 1.75, ivory);
        stack(side * 8, 32.7, -30, 1.45, 0.95, ivory, 0.48);
        for (let i = 0; i < 3; i++)
          block(side * 11, 31, 5 + i * 4, 2, 1.2, 3, gray);
        for (let i = 0; i < 12; i++)
          block(side * 5.55, 36.8, 31 + i, 0.15, 0.75, 0.47, ink);
        for (const y of [13, 16, 25, 28])
          block(
            side * (y < 20 ? 14.52 : 13.92),
            y,
            6,
            0.08,
            0.23,
            y < 20 ? 145 : 137,
            gray,
          );
      }
      rail(-14.25, 19, 85.8, 14.25, 85.8, 1, 2);
      rail(-13.6, 28, 76.4, 13.6, 76.4, 1, 2);
      rail(-13.8, 30.95, 66, 13.8, 66, 1.08, 2.7);
      block(0, 30.95, 55, 14, 1.4, 13, ivory);
      block(0, 32.35, 55, 13, 1.3, 12, glass, 1);
      block(0, 33.65, 55, 14, 0.32, 13, ivory);
      block(0, 31, -12, 7, 1.7, 26, ivory);
      block(0, 32.7, -12, 6, 0.8, 25, glass, 1);
      block(0, 10, 87, 19, 0.6, 5, gray);
      mast(-86, 11.8, 6);
    }
  } else if (cargo) {
    block(0, 9, 51, 17, 11, 16, ivory, 6);
    block(0, 20, 51, 24, 2.6, 13, glass, 1, -0.8);
    block(0, 22.6, 50.2, 24.5, 0.5, 14, ivory);
    block(-4, 9, 66, 6, 16, 7, ink, 5);
    block(-4, 25, 66, 6, 1.5, 7, ink);
    mast(48, 23.1, 8);
    if (kind === "cargo") {
      const colors = [
        0x8e4434, 0x597379, 0x334a60, 0x226568, 0xb05f49, 0x9e9c85,
      ];
      for (let i = 0; i < 8; i++) {
        const z = -49 + 12 * i,
          h = 2.6 * (i === 0 ? 2 : i % 3 === 0 ? 4 : 3);
        const n = near ? 8 : 1;
        for (let j = 0; j < n; j++)
          block(
            (j - (n - 1) / 2) * 2.46,
            9,
            z,
            near ? 2.41 : 19.6,
            h,
            11.8,
            colors[(i * 5 + j * 3) % 6],
            4,
          );
      }
    } else {
      for (let i = 0; i < 7; i++) block(0, 9, -49 + 13 * i, 19, 0.55, 11, rust);
      block(0, 9.5, -6, 2, 1.3, 110, gray);
      if (near)
        for (const s of [-1, 1])
          for (let i = 0; i < 9; i++)
            stack(6 * s, 9.55, -51 + i * 11, 1.1, 0.5, gray);
    }
  } else {
    const h = utility ? 2.8 : tug ? 1.9 : 1.55,
      z = tug ? -3 : utility ? -11 : 0;
    block(0, height, z, 0.73 * beam, h, 0.46 * length, ivory, utility ? 6 : 8);
    block(
      0,
      height + h,
      z - length * 0.09,
      0.82 * beam,
      h,
      0.23 * length,
      glass,
      1,
      -h * 0.23,
    );
    block(
      0,
      height + h * 2,
      z - length * 0.09 - h * 0.23,
      0.87 * beam,
      0.18 * h,
      0.25 * length,
      ivory,
    );
    mast(z - length * 0.1, height + h * 2.18, sail ? 23 : h * 2.7);
    if (!sail) {
      for (const s of [-1, 1]) {
        block(
          s * beam * 0.21,
          height + h,
          z + length * 0.16,
          0.13 * beam,
          1.6 * h,
          0.11 * length,
          ink,
          5,
          0.3,
        );
        if (near) {
          const x = s * 0.46 * beam;
          const hRail = h * 0.46;
          rail(x, height, -0.26 * length, x, 0.36 * length, hRail, 1.75);
          rail(
            x,
            height,
            0.36 * length,
            s * 0.37 * beam,
            0.493 * length,
            hRail,
            1.75,
          );
          rail(
            x,
            height,
            -0.26 * length,
            s * 0.35 * beam,
            -0.39 * length,
            hRail,
            1.75,
          );
          block(
            s * beam * 0.21,
            height + h * 2.6,
            z + length * 0.16 + 0.3,
            0.14 * beam,
            0.14 * h,
            0.115 * length,
            ink,
          );
          stack(
            s * beam * 0.25,
            height,
            length * 0.39,
            0.17 * h,
            0.48 * h,
            ink,
          );
          block(
            s * beam * 0.25,
            height + 0.48 * h,
            length * 0.39,
            0.45 * h,
            0.08 * h,
            0.43 * h,
            gray,
          );
          for (let j = 0; j < 8; j++)
            block(
              s * 0.49 * beam,
              height * 0.55,
              length * (-0.22 + j * 0.065),
              0.22,
              0.72,
              0.44,
              ink,
            );
          block(
            s * beam * 0.41,
            height + h * 1.7,
            z - length * 0.1,
            0.26,
            0.24,
            0.25,
            s < 0 ? 0xff3527 : 0x4eff83,
            3,
          );
        }
      }
      if (near) {
        rail(
          -0.37 * beam,
          height,
          0.493 * length,
          0.37 * beam,
          0.493 * length,
          h * 0.46,
          1.75,
        );
        block(
          0,
          height,
          length * 0.32,
          beam * 0.36,
          h * 0.34,
          length * 0.11,
          gray,
        );
        block(
          0,
          height + h * 0.34,
          length * 0.32,
          beam * 0.37,
          h * 0.08,
          length * 0.115,
          ink,
        );
        block(0, height + h * 2.18, z - 0.05 * length, 0.35, 0.55, 0.35, gray);
        block(
          0,
          height + h * 2.18 + 0.55,
          z - 0.05 * length,
          beam * 0.38,
          0.17,
          0.23,
          ivory,
        );
      }
    } else if (near) block(0, height + 5, z + 4, 0.22, 0.25, 13, gray);
  }
  return {
    length,
    beam,
    airDraft,
    positions: new Float32Array(xyz),
    finish: new Uint8Array(finish),
    indices: new Uint16Array(index),
  };
}
