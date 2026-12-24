import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import { headFinish } from "./domain/head-parts.js";
import { driverSlot } from "./domain/coach.js";
import { complexions, haircuts, loft, passenger } from "./seated-passenger.js";
import * as T from "three";

// A rider's own neighbours are worth more triangles than anybody else.
// The slot in U lets the shader tell them apart and move each one.
export function neighbours(seats, eye, count) {
  const far = ({ x, z }) => Math.hypot(eye.x - x, eye.z - z);
  return new Set(seats.filter((seat) => seat.occupied).sort((a, b) => far(a) - far(b)).slice(0, count));
}
export function commuter(write, place, matte, fine) {
  const { slot, x, y, z, facing } = place;
  rider((g, a, b, c, colour, finish) => {
    const { uv } = g.attributes;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) + slot);
    write(g, a, b, c, colour, finish === vehicleFinish.matte ? matte : finish);
  }, x, y, z, facing, slot, { close: true, fine });
}

// Seated adult, relative to the cushion surface. All parts stay in the
// same local coach frame so they follow the same articulated transforms.
export function rider(
  part,
  x,
  seatY,
  z,
  facing,
  index,
  { operator, close = false, fine = false, sculpt, hands } = {},
) {
  if (!operator || !close)
    return passenger(part, x, seatY, z, facing, index, { close, fine, operator });
  const tram = operator.control === "lever";
  let seed = Math.imul(index + 1, 0x9e3779b1) >>> 0;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const pick = (palette) => palette[Math.floor(random() * palette.length)];
  const coat = "#213652";
  const skin = pick(complexions),
    hair = pick(haircuts);
  const build = 1.03;
  const lean = 0.038;
  const turn = facing === -1 ? Math.PI : 0;
  function emit(g, color, finish = vehicleFinish.matte) {
    g.scale(build, 1, 1);
    if (turn) g.rotateY(turn);
    part(g, x, seatY, z, color, finish);
  }
  function body(rows, color) {
    emit(
      loft(rows, 8, ([y, w, r, cz], s, c) => [s * w, y, cz + r * c]),
      color,
    );
  }
  body(
    [
      [-0.001, 0.154, 0.124, -0.026],
      [0.229, 0.142, 0.118, -0.037 + lean * 0.34],
      [0.448, 0.16, 0.127, -0.02 + lean * 0.7],
      [0.552, 0.174, 0.103, -0.026 + lean * 0.87],
      [0.598, 0.089, 0.084, -0.014 + lean],
    ],
    coat,
  );
  body(
    [
      [0.545, 0.092, 0.084, 0.014],
      [0.607, 0.082, 0.098, 0.023],
      [0.644, 0.072, 0.087, 0.026],
    ],
    "#92b1cd",
  );
  const head = (g, color, finish = vehicleFinish.matte) => {
    // Capture undeformed face coordinates before the rider turns or leans.
    if (finish === headFinish.skin) {
      const p = g.attributes.position;
      const coords = new T.BufferAttribute(new Float32Array(p.count * 3), 3);
      for (let i = 0; i < p.count; i++)
        coords.setXYZ(i, p.getX(i), p.getY(i) + 0.884, p.getZ(i));
      g.setAttribute("portrait", coords);
    }
    for (let i = 0; i < g.attributes.uv.count; i++)
      g.attributes.uv.setXY(i, driverSlot, 0);
    g.translate(0, -0.651, 0)
      .rotateX(0.025)
      .translate(0, 0.632, lean - 0.009);
    emit(g, color, finish);
  };
  // Reuse the pedestrian head at seated eye height. The cabin material
  // uses a baked colour per part, so tuck the scalp under the hair here.
  function add(g, x, y, z, { finish, colour = skin }) {
    if (finish === undefined) return;
    if (!g.attributes.uv)
      g.setAttribute(
        "uv",
        new T.BufferAttribute(
          new Float32Array(g.attributes.position.count * 2),
          2,
        ),
      );
    if (finish === headFinish.skin) {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const a = T.MathUtils.smoothstep(p.getY(i), 1.703, 1.746);
        p.setXYZ(
          i,
          p.getX(i) * (1 - 0.21 * a),
          p.getY(i) - 0.016 * a,
          p.getZ(i) * (1 - 0.21 * a) + 0.0042 * a,
        );
      }
    }
    head(g.translate(x, y - 0.884, z), colour, finish);
  }
  function oval(x, y, z, a, b, c, k) {
    add(new T.SphereGeometry(1, 6, 4).scale(a, b, c), x, y, z, k);
  }
  // Only the cabin worker brings the detailed head.
  sculpt?.({ add, oval, comb: tram ? -1 : 1 });
  // Taper the shirt, folded lapels and tie over the curved chest.
  function panel(rows, color) {
    const vertices = [],
      tex = [],
      idx = [];
    rows.forEach(([y, left, right, z], i) => {
      vertices.push(left, y, z, right, y, z);
      tex.push(0, y, 1, y);
      const j = i * 2;
      if (i) idx.push(j - 2, j - 1, j, j, j - 1, j + 1);
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(tex, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    emit(g, color);
  }
  panel(
    [
      [0.355, -0.01, 0.01, 0.139],
      [0.451, -0.052, 0.052, 0.145],
      [0.538, -0.08, 0.08, 0.123],
      [0.615, -0.059, 0.059, 0.125],
    ],
    "#afc8da",
  );
  panel(
    [
      [0.364, -0.012, 0.012, 0.148],
      [0.451, -0.021, 0.021, 0.153],
      [0.574, -0.012, 0.012, 0.139],
      [0.615, -0.022, 0.022, 0.132],
    ],
    "#0f4b76",
  );
  for (const s of [-1, 1]) {
    const mirror = (rows) =>
      rows.map(([y, a, b, d]) => [y, s < 0 ? -b : a, s < 0 ? -a : b, d]);
    panel(
      mirror([
        [0.352, 0.006, 0.014, 0.15],
        [0.461, 0.041, 0.094, 0.155],
        [0.515, 0.051, 0.112, 0.139],
        [0.532, 0.055, 0.092, 0.136],
        [0.537, 0.056, 0.126, 0.135],
        [0.604, 0.045, 0.076, 0.124],
      ]),
      "#2c4664",
    );
    panel(
      mirror([
        [0.545, 0.039, 0.041, 0.145],
        [0.581, 0.023, 0.076, 0.143],
        [0.613, 0.016, 0.068, 0.135],
        [0.644, 0.045, 0.057, 0.096],
      ]),
      "#d0dfec",
    );
  }
  emit(
    new T.BoxGeometry(0.061, 0.026, 0.008).translate(-0.111, 0.483, 0.121),
    "#d9e3ea",
  );
  emit(
    new T.BoxGeometry(0.051, 0.005, 0.006).translate(-0.111, 0.482, 0.127),
    "#487094",
  );
  for (const side of [-1, 1]) {
    const elbow = [side * 0.175, 0.274, lean + 0.042];
    const wrist = tram
      ? [side * 0.216, 0.422, 0.241]
      : [side * 0.191, 0.315, 0.331];
    const shoulder = [side * 0.157, 0.525, lean * 0.86 - 0.009];
    // Two tangent sections at the elbow preserve the bend in silhouette.
    const sections = [
      [shoulder, 0.048, elbow, shoulder],
      [
        shoulder.map((v, i) => 0.72 * v + 0.28 * elbow[i]),
        0.056,
        elbow,
        shoulder,
      ],
      [elbow, 0.054, wrist, shoulder],
      [wrist.map((v, i) => 0.2 * v + 0.8 * elbow[i]), 0.05, wrist, elbow],
      [wrist, 0.037, wrist, elbow],
    ];
    emit(
      loft(
        sections,
        6,
        ([[px, py, pz], r, a, b], s, c) => {
          const dy = a[1] - b[1],
            dz = a[2] - b[2],
            k = (r * c) / Math.hypot(dy, dz);
          return [px + s * r, py - dz * k, pz + dy * k];
        },
      ),
      coat,
      !tram ? coachFinish.sleeve : vehicleFinish.matte,
    );
    hands(emit, { skin, coat, side, operator, elbow, wrist });
  }
}
