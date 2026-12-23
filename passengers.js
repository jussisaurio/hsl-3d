import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import { headFinish } from "./domain/head-parts.js";
import { driverSlot } from "./domain/coach.js";
import { complexions, haircuts, loft, passenger } from "./seated-passenger.js";
import * as T from "three";

// Tube rings follow each knuckle. Keep one transverse axis along
// the handle so a bent finger does not twist at the fingertip.
function grip(emit, skin, side, operator) {
  const pitch = operator.columnPitch;
  const tram = operator.control === "lever";
  function finger(rows, axis) {
    const points = rows.map(([x, y, z]) => new T.Vector3(side * x, y, z));
    const sections = points.map((p, i) => {
      const path = points[Math.min(points.length - 1, i + 1)]
        .clone()
        .sub(points[Math.max(0, i - 1)])
        .normalize();
      const b = new T.Vector3().crossVectors(axis, path).normalize();
      const a = new T.Vector3().crossVectors(path, b).normalize();
      return { p, a, b, r: rows[i][3] };
    });
    emit(
      loft(sections, 5, ({ p, a, b, r }, s, c) =>
        p
          .clone()
          .addScaledVector(a, r * s)
          .addScaledVector(b, r * c)
          .toArray(),
      ),
      skin,
      coachFinish.hand,
    );
  }
  const palm = tram
    ? [
        [0.216, 0.422, 0.243, 0.029, 0.026],
        [0.231, 0.439, 0.28, 0.039, 0.023],
        [0.241, 0.444, 0.324, 0.044, 0.023],
        [0.245, 0.439, 0.35, 0.041, 0.018],
        [0.245, 0.433, 0.36, 0.033, 0.011],
      ]
    : [
        [0.191, 0.315, 0.333, 0.028, 0.026],
        [0.202, 0.325, 0.364, 0.034, 0.033],
        [0.213, 0.33, 0.392, 0.032, 0.042],
        [0.218, 0.327, 0.416, 0.023, 0.04],
        [0.212, 0.32, 0.428, 0.016, 0.034],
      ];
  emit(
    loft(palm, 8, ([x, y, z, w, h], s, c) => [side * x + w * s, y - h * c, z]),
    skin,
    coachFinish.hand,
  );
  for (let i = 0; i < 4; i++) {
    const f = i - 1.5,
      r = i === 3 ? 0.0092 : 0.0108;
    if (tram) {
      const x = 0.244 + f * 0.0208,
        d = [0.005, 0.009, 0.006, -0.003][i];
      finger(
        [
          [x, 0.444, 0.34, r],
          [x, 0.433, 0.37 + d, r],
          [x, 0.413, 0.382 + d, r * 0.9],
          [x, 0.394, 0.371 + d, r * 0.74],
        ],
        new T.Vector3(1, 0, 0),
      );
    } else {
      // At three and nine o'clock the fingers follow the rim tangent.
      const spacing = f * 0.0208;
      const y = 0.324 - spacing * Math.cos(pitch),
        z = 0.417 - spacing * Math.sin(pitch);
      finger(
        [
          [0.219, y + 0.004, z - 0.012, r],
          [0.207, y - 0.012, z + 0.018, r],
          [0.179, y - 0.018, z + 0.021, r * 0.92],
          [0.165, y - 0.01, z + 0.007, r * 0.72],
        ],
        new T.Vector3(0, Math.cos(pitch), Math.sin(pitch)),
      );
    }
  }
  finger(
    tram
      ? [
          [0.216, 0.434, 0.29, 0.016],
          [0.196, 0.427, 0.314, 0.015],
          [0.187, 0.411, 0.332, 0.013],
          [0.189, 0.394, 0.342, 0.01],
        ]
      : [
          [0.193, 0.342, 0.368, 0.017],
          [0.17, 0.348, 0.383, 0.016],
          [0.162, 0.343, 0.408, 0.013],
          [0.168, 0.348, 0.436, 0.009],
        ],
    new T.Vector3(0, 1, 0),
  );
  // A short shirt cuff projects just beyond the jacket sleeve.
  const [x, y, z] = palm[0];
  emit(
    loft(
      [
        [z - 0.011, 0.036],
        [z + 0.011, 0.033],
      ],
      6,
      ([a, r], s, c) => [x * side + r * s, y - r * c, a],
    ),
    "#a3b8c5",
    vehicleFinish.matte,
  );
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
  { operator, close = false, sculpt } = {},
) {
  if (!operator || !close)
    return passenger(part, x, seatY, z, facing, index, { close, operator });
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
        5,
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
    grip(emit, skin, side, operator);
  }
}
