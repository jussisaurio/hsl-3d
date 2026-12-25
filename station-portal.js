import * as T from "three";
import { lanterns } from "./lanterns.js";
import { frontDoors } from "./domain/great-hall.js";

// Survey frame. X runs east along the canopy, Z points into the square.
// All elevations include the 4.2 m ground level at the doors.
const granite = [0.642, 0.492, 0.407, 7],
  base = [0.468, 0.352, 0.289, 7],
  copper = [0.254, 0.436, 0.393, 10],
  dark = [0.136, 0.16, 0.154],
  brass = [0.605, 0.483, 0.308],
  bronze = [0.314, 0.244, 0.157],
  light = [0.99, 0.81, 0.52, 1],
  wood = [0.45, 0.247, 0.118, 12];
const spring = 13.45,
  centre = -0.24,
  glass = 5.56;
const curve = (x) => 0.31 + 0.257 * Math.max(0, Math.abs(x) - 3.25);
const top = (x) => spring + Math.sqrt(Math.max(0, glass * glass - x * x));

// Swept sections keep the recessed reveals, soffit and top cap watertight.
function sweep(inner, outer, depth, back) {
  const n = 48,
    xyz = [],
    uv = [],
    idx = [];
  for (let i = 0; i <= n; i++) {
    const a = (i * Math.PI) / n;
    for (const [r, front] of [
      [inner, true],
      [outer, true],
      [outer, false],
      [inner, false],
    ]) {
      const x = r * Math.cos(a);
      xyz.push(
        centre + x,
        spring + r * Math.sin(a),
        front ? curve(x) + depth : back,
      );
      uv.push(a / Math.PI, r);
    }
    if (i)
      for (let k = 0; k < 4; k++) {
        const j = i * 4 + k,
          l = i * 4 + ((k + 1) % 4);
        idx.push(j - 4, l - 4, j, j, l - 4, l);
      }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const out = g.toNonIndexed();
  out.computeVertexNormals();
  return out;
}

// What stands in the way of the hall goes through `shut`: the window pane and
// the doors that open once the hall behind them is there.
export function portal(put, box, shut = (draw) => draw()) {
  const block = (x, y, z, w, h, d, c) =>
    box ? box(centre + x, y, z, w, h, d, c)
        : put(new T.BoxGeometry(w, h, d), centre + x, y, z, c);
  const post = (x, low, high, z, w, d, c) =>
    block(x, (low + high) * 0.5, z, w, high - low, d, c);
  const arch = (low, high, front, back, c) => {
    put(sweep(low, high, front, back), 0, 0, 0, c);
    for (const side of [-1, 1]) {
      const x = side * (low + high) * 0.5;
      const end = curve(x) + front;
      const jamb = new T.BoxGeometry(high - low, spring - 8.08, end - back);
      const vertices = jamb.attributes.position;
      for (let i = 0; i < vertices.count; i++) {
        const z = vertices.getZ(i);
        if (z > 0) vertices.setZ(i, z + curve(x + vertices.getX(i)) - curve(x));
      }
      jamb.computeVertexNormals();
      put(jamb, centre + x, (spring + 8.08) / 2, (end + back) / 2, c);
    }
  };
  // Bronze and glass lunette inside the concentric granite orders.
  const opening = new T.Shape();
  opening.moveTo(-glass, 8.02);
  opening.lineTo(glass, 8.02);
  opening.lineTo(glass, spring);
  opening.absarc(0, spring, glass, 0, Math.PI, false);
  opening.closePath();
  shut(() => put(
    new T.ShapeGeometry(opening, 32),
    centre,
    0,
    1.05,
    [0.23, 0.29, 0.315, 9],
  ));
  for (let j = -15; j <= 15; j++) {
    const x = j * 0.354;
    const heavy = j % 3 === 0;
    post(x, 8.15, top(x), 1.103, 0.035, 0.071, bronze);
    if (heavy) {
      post(x, 8.16, top(x), 1.169, 0.107, 0.18, brass);
      for (const side of [-1, 1])
        post(
          x + side * 0.096,
          8.2,
          top(x + side * 0.096),
          1.136,
          0.023,
          0.064,
          brass,
        );
    }
  }
  for (let i = 0; i < 20; i++) {
    const y = 8.42 + i * 0.536;
    const w =
      2 * Math.sqrt(Math.max(0, glass ** 2 - Math.max(0, y - spring) ** 2));
    block(0, y, 1.149, w, 0.04, 0.05, bronze);
    if (i % 2 === 0) block(0, y + 0.078, 1.194, w, 0.069, 0.066, brass);
  }
  for (let i = 0; i < 4; i++)
    arch(
      glass + 0.078 * i,
      glass + 0.078 * (i + 1),
      0.99 + i * 0.074,
      0.55,
      i % 2 ? brass : dark,
    );
  arch(5.872, 6.11, 1.22, 0.19, [0.397, 0.279, 0.219, 8]);
  arch(6.11, 6.34, 1.337, 0.18, [0.57, 0.412, 0.319, 8]);
  arch(6.34, 9.52, 1.418, -0.16, [0.655, 0.498, 0.403, 8]);
  for (let j = 0; j < 5; j++) {
    arch(
      9.52 + j * 0.239,
      9.759 + j * 0.239,
      1.53 + j * 0.16,
      -0.25,
      [0.531, 0.392, 0.329, 8],
    );
  }
  arch(10.715, 10.94, 2.24, -0.41, copper);
  // Copper edge straps following the main arch.
  for (let i = 1; i < 12; i++) {
    const a = (Math.PI * i) / 12;
    const x = 10.835 * Math.cos(a);
    put(
      new T.BoxGeometry(0.37, 0.105, 0.087).rotateZ(a),
      centre + x,
      spring + 10.835 * Math.sin(a),
      curve(x) + 2.29,
      copper,
    );
  }
  for (const s of [-1, 1]) {
    const x = 15.04 * s;
    post(x, 4, 17.22, 3.54, 4.76, 1.7, granite);
    post(x, 4, 6.42, 3.98, 5.08, 1.02, base);
    for (let j = 0; j < 5; j++) {
      const a = s * (10.99 + j * 0.36);
      const z = 4.08 - j * 0.097;
      post(
        a,
        4.04,
        16.91 + 0.069 * j,
        z - 0.51,
        0.36,
        1.02,
        j % 2 ? base : granite,
      );
      post(a, 4.04, 16.96 + 0.069 * j, z + 0.03, 0.098, 0.127, granite);
    }
    for (let j = 0; j < 4; j++) {
      const a = s * (17.52 + j * 0.311);
      const z = 4.11 - j * 0.458;
      post(a, 4.06, 17.23, z - 0.82, 0.315, 1.64, granite);
    }
    block(x, 17.28, 3.49, 5.08, 0.14, 2.15, base);
    block(x, 17.41, 3.45, 5.12, 0.13, 2.26, copper);
    block(x, 17.94, 2.95, 4.62, 1.05, 2.63, dark);
    for (let j = 0; j < 7; j++)
      block(x, 17.54 + 0.148 * j, 4.31, 4.72, 0.078, 0.164, copper);
    for (const dx of [-2.31, -0.77, 0.77, 2.31])
      block(x + dx, 17.98, 4.39, 0.103, 1.13, 0.14, copper);
    block(x, 18.55, 3.02, 4.93, 0.132, 3.09, copper);
  }
  lanterns(put);

  // Suspended square clock with an enamel face and raised metal bezel.
  block(0, 10.37, 1.36, 1.92, 1.92, 0.17, dark);
  for (const side of [-1, 1]) {
    block(0.94 * side, 10.37, 1.481, 0.127, 2.01, 0.12, brass);
    block(0, 10.37 + 0.94 * side, 1.485, 1.8, 0.127, 0.116, brass);
  }
  put(new T.TorusGeometry(0.637, 0.058, 8, 48), centre, 10.37, 1.51, bronze);
  put(new T.CircleGeometry(0.611, 56), centre, 10.37, 1.534, [1, 1, 1, 11]);

  // Deep timber entrance beneath the projecting metal canopy.
  for (let j = -4; j <= 4; j++) {
    const x = j * frontDoors.pitch, z = curve(x) + 0.5;
    if (frontDoors.open.includes(j)) shut(() => door(x, z));
    else door(x, z);
    block(x, 7.72, z + 0.267, 1.993, 0.149, 0.174, brass);
    for (const dir of [-1, 1])
      block(x + dir * 1.024, 5.93, z + 0.26, 0.069, 3.76, 0.178, dark);
  }
  function door(x, z) {
    block(x, 6.06, z - 0.25, 2.14, 4.13, 0.92, wood);
    for (const dir of [-1, 1]) {
      const a = x + dir * 0.516;
      post(a, 4.27, 7.53, z + 0.233, 0.946, 0.1, wood);
      for (let k = 0; k < 4; k++) {
        const y = 4.94 + 0.711 * k;
        put(
          new T.PlaneGeometry(0.707, 0.704),
          centre + a,
          y,
          z + 0.29,
          [0.45, 0.247, 0.118, 13],
        );
      }
      block(a, 4.37, z + 0.317, 0.886, 0.245, 0.07, brass);
      block(x + dir * 0.101, 5.39, z + 0.397, 0.038, 0.66, 0.073, brass);
    }
  }
  for (const s of [-1, 1]) {
    post(s * 10.34, 4, 8.1, 2.86, 1.37, 2.01, base);
    post(s * 9.84, 4.08, 8.04, 3.93, 0.183, 0.22, granite);
  }
  block(0, 7.995, 6.11, 21.32, 0.56, 0.27, copper);
  for (const y of [7.71, 8.28]) block(0, y, 6.185, 21.52, 0.083, 0.32, bronze);
  for (let i = -38; i <= 38; i++)
    block(i * 0.274, 7.993, 6.252, 0.033, 0.51, 0.055, copper);
  block(0, 7.715, 6.364, 21.27, 0.049, 0.043, light);
  lettering(put);
}

// Individual strokes stand above the roofline so the sky and window behind
// the bilingual lettering remain visible between the letters.
const glyphs = {
  R: "00 09 49 67 65 43 03|33 60",
  A: "00 39 60|13 53",
  U: "09 02 20 40 62 69",
  T: "09 69|39 30",
  I: "19 59|39 30|10 50",
  E: "69 09 00 60|04 54",
  S: "68 49 19 07 05 64 62 40 10 01",
  M: "00 09 34 69 60",
  J: "19 69 62 40 20 01",
  N: "00 09 60 69",
  V: "09 30 69",
  G: "68 49 29 07 02 20 40 62 64 34",
  O: "20 40 62 67 49 29 07 02 20",
};
function lettering(put) {
  const finish = [0.49, 0.64, 0.565, 10];
  for (const [text, start] of [
    ["RAUTATIEASEMA", -10.14],
    ["JÄRNVÄGSSTATION", -0.41],
  ]) {
    for (let i = 0; i < text.length; i++) {
      const x = start + i * 0.68;
      for (const line of glyphs[text[i] === "Ä" ? "A" : text[i]].split("|")) {
        const points = line.split(" ");
        for (let j = 1; j < points.length; j++) {
          const [a, b] = points[j - 1].split("").map(Number),
            [c, d] = points[j].split("").map(Number);
          const bar = new T.BoxGeometry(
            0.074 * Math.hypot(c - a, d - b) + 0.02,
            0.067,
            0.102,
          );
          put(
            bar.rotateZ(Math.atan2(d - b, c - a)),
            x + 0.037 * (a + c),
            8.389 + 0.037 * (b + d),
            6.004,
            finish,
          );
        }
      }
      if (text[i] === "Ä")
        for (const dx of [0.127, 0.317])
          put(
            new T.BoxGeometry(0.083, 0.075, 0.111),
            x + dx,
            9.164,
            6.004,
            finish,
          );
      put(new T.BoxGeometry(0.047, 0.16, 0.09), x + 0.22, 8.36, 5.984, dark);
    }
  }
}
