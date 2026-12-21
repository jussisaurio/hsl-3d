import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import { headFinish } from "./domain/head-parts.js";
import { driverSlot } from "./domain/coach.js";
import { head as sculptedHead } from "./pedestrian-head.js";
import * as T from "three";

const coats = [
  "#375675",
  "#af6441",
  "#244955",
  "#8e3542",
  "#495058",
  "#a59173",
  "#3b384b",
  "#657752",
  "#936886",
  "#202939",
];
const complexions = [
  "#d19876",
  "#ebb690",
  "#ad7254",
  "#814d38",
  "#d9a288",
  "#edbf9f",
];
const haircuts = [
  "#211a18",
  "#53362b",
  "#b79663",
  "#342320",
  "#997043",
  "#aaa49e",
];

// One closed loft per material. Share normals around the rings, then let
// the vehicle batch expand indices together with the other cabin parts.
const loftTemplates = new Map();
function loft(rows, count, point, openBase = false) {
  const key = rows.length + "/" + count + "/" + openBase;
  let template = loftTemplates.get(key);
  if (!template) {
    const indices = [], uv = [], ring = [];
    for (let i = 0; i < count; i++) {
      const a = i * 2 * Math.PI / count;
      ring.push([Math.sin(a), Math.cos(a)]);
    }
    for (let j = 0; j < rows.length; j++) {
      for (let i = 0; i < count; i++) {
        uv.push(i / count, j / (rows.length - 1));
        if (!j) continue;
        const p = j * count + i, q = j * count + ((i + 1) % count);
        indices.push(p - count, q - count, p, q - count, q, p);
      }
    }
    const end = (rows.length - 1) * count;
    for (let i = 1; i < count - 1; i++) {
      if (!openBase) indices.push(0, i + 1, i);
      indices.push(end, end + i, end + i + 1);
    }
    template = {
      ring, uv: new Float32Array(uv),
      index: new T.Uint16BufferAttribute(indices, 1),
    };
    loftTemplates.set(key, template);
  }
  const pos = new Float32Array(rows.length * count * 3);
  let k = 0;
  for (const row of rows)
    for (let i = 0; i < count; i++) {
      const pair = template.ring[i];
      const p = point(row, pair[0], pair[1], i);
      pos[k++] = p[0];
      pos[k++] = p[1];
      pos[k++] = p[2];
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(pos, 3));
  // The seat and face transforms rewrite UVs, but never the topology.
  g.setAttribute("uv", new T.BufferAttribute(template.uv.slice(), 2));
  g.setIndex(template.index);
  g.computeVertexNormals();
  return g;
}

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
  { operator, close = false } = {},
) {
  const driver = !!operator;
  const tram = operator?.control === "lever";
  let seed = Math.imul(index + 1, 0x9e3779b1) >>> 0;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const pick = (palette) => palette[Math.floor(random() * palette.length)];
  const coat = driver ? "#213652" : pick(coats);
  const skin = pick(complexions),
    hair = pick(haircuts);
  const phone = !driver && random() < 0.32;
  const long = !driver && random() < 0.32;
  const height = driver ? 1 : 0.966 + random() * 0.085;
  const build = driver && close ? 1.03 : 0.905 + 0.095 * random();
  const lean = driver ? 0.038 : phone ? 0.095 : random() * 0.055;
  const swivel = driver ? 0 : (random() - 0.5) * (phone ? 0.18 : 1.04);
  const turn = facing === -1 ? Math.PI : 0;
  function emit(g, color, finish = vehicleFinish.matte) {
    g.scale(build, height, 1);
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
  if (driver && close) {
    body(
      [
        [0.545, 0.092, 0.084, 0.014],
        [0.607, 0.082, 0.098, 0.023],
        [0.644, 0.072, 0.087, 0.026],
      ],
      "#92b1cd",
    );
  } else {
    body(
      [
        [0.554, 0.109, 0.098, lean - 0.018],
        [0.594, 0.119, 0.108, lean - 0.013],
        [0.636, 0.081, 0.079, lean - 0.018],
      ],
      driver ? "#a5c1d9" : pick(coats),
    );
  }
  const pitch = phone ? 0.35 : driver ? 0.025 : random() * 0.13 - 0.055;
  const head = (g, color, finish = vehicleFinish.matte) => {
    // Capture undeformed face coordinates before the rider turns or leans.
    if (close && finish === headFinish.skin) {
      const p = g.attributes.position;
      const coords = new T.BufferAttribute(new Float32Array(p.count * 3), 3);
      for (let i = 0; i < p.count; i++)
        coords.setXYZ(i, p.getX(i), p.getY(i) + 0.884, p.getZ(i));
      g.setAttribute("portrait", coords);
    }
    if (driver && close)
      for (let i = 0; i < g.attributes.uv.count; i++)
        g.attributes.uv.setXY(i, driverSlot, 0);
    g.translate(0, -0.651, 0)
      .rotateX(pitch)
      .rotateY(swivel)
      .translate(0, driver && close ? 0.632 : 0.651, lean - 0.009);
    emit(g, color, close ? finish : vehicleFinish.matte);
  };
  if (driver && close) {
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
    sculptedHead({ add, oval, comb: tram ? -1 : 1 });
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
  } else {
    // The front meridian traces the chin, nose tip and brow. The second
    // meridian is drawn forward to flatten the cheek rather than the skull.
    head(
      loft(
        [
          [0.586, 0.054, -0.057, 0.05],
          [0.664, 0.05, -0.055, 0.052],
          [0.678, 0.056, -0.031, 0.109],
          [0.716, 0.071, -0.059, 0.115],
          [0.748, 0.078, -0.079, 0.117, 0.026],
          [0.778, 0.08, -0.088, 0.115, 0.008],
          [0.803, 0.08, -0.089, 0.121],
          [0.848, 0.079, -0.078, 0.109],
          [0.887, 0.053, -0.045, 0.078],
        ],
        8,
        ([y, w, back, front, nose = 0], s, c, i) => [
          w * s,
          y,
          (front + back) * 0.5 +
            (front - back) * 0.5 * (c > 0 ? Math.sqrt(c) : c) +
            (i === 0 ? nose : 0),
        ],
      ),
      skin,
      headFinish.skin,
    );
    const crest = 0.906 + random() * 0.026;
    const parting = random() < 0.5 ? 1 : -1;
    head(
      loft(
        [0, 1, 2, 3],
        8,
        (row, s, c) => {
          const fringe = Math.min(1, Math.max(0, c * 1.29));
          const line =
            (long ? 0.57 : 0.72) +
            (long ? 0.26 : 0.115) * fringe +
            s * parting * 0.014;
          const h = [line, 0.849, 0.887, crest][row];
          const radius = [long ? 1.09 : 0.94, 1, 0.77, 0.39][row];
          return [
            s * 0.094 * radius + parting * 0.003 * row,
            h,
            0.012 +
              radius *
                (c > 0 ? 0.127 * Math.sqrt(c) : c * (long ? 0.14 : 0.119)),
          ];
        },
        true,
      ), // A cap across the long fringe would cover the eyes.
      hair,
      headFinish.hair,
    );
    // Small eye sockets stop the lit face reading as a featureless sphere.
    for (const side of [-1, 1]) {
      head(
        new T.PlaneGeometry(0.024, 0.007)
          .rotateY(side * 0.41)
          .translate(0.032 * side, 0.78, 0.112),
        "#372721",
        headFinish.fallback,
      );
    }
    head(
      new T.PlaneGeometry(0.034, 0.005).translate(0, 0.712, 0.116),
      "#895044",
      headFinish.fallback,
    );
  }
  for (const side of [-1, 1]) {
    const elbow = [side * 0.175, 0.274, lean + 0.042];
    const wrist =
      driver && close
        ? tram
          ? [side * 0.216, 0.422, 0.241]
          : [side * 0.191, 0.315, 0.331]
        : driver
          ? tram
            ? [side * 0.246, 0.391, 0.307]
            : [side * 0.187, 0.346, 0.385]
          : phone
            ? [side * 0.045, 0.449, lean + 0.262]
            : [side * 0.087, 0.146, lean + 0.25];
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
        close && !driver ? 4 : 5,
        ([[px, py, pz], r, a, b], s, c) => {
          const dy = a[1] - b[1],
            dz = a[2] - b[2],
            k = (r * c) / Math.hypot(dy, dz);
          return [px + s * r, py - dz * k, pz + dy * k];
        },
      ),
      coat,
      driver && close && !tram ? coachFinish.sleeve : vehicleFinish.matte,
    );
    if (driver && close) {
      grip(emit, skin, side, operator);
      continue;
    }
    if (close) {
      // A single tapered trouser leg bends from cushion to knee to ankle.
      // Keep the sole on the floor even when the torso changes height.
      const rows = [
        [0.02, 0.04, 0.078, 0.09],
        [0.394, 0.032, 0.082, 0.084],
        [0.379, -0.377, 0.054, 0.056],
        [0.462, -0.413, 0.068, 0.035],
      ];
      emit(
        loft(rows, 3, ([z, y, w, r], s, c) => [
          side * 0.093 + w * s,
          (y - r * c * (z < 0.4 ? 0.75 : 1)) / height,
          z - (z > 0.3 && z < 0.4 ? r * c : 0),
        ]),
        "#242d3b",
      );
    }
    const [wx, wy, wz] = wrist;
    emit(
      (close ? new T.OctahedronGeometry(1) : new T.SphereGeometry(1, 5, 3))
        .scale(0.036, 0.039, 0.058)
        .rotateX(phone ? -0.92 : driver ? -0.44 : 0.32)
        .translate(
          wx,
          wy + (phone ? 0.024 : driver ? 0.009 : -0.01),
          wz + 0.031,
        ),
      skin,
      vehicleFinish.matte,
    );
  }
  if (phone)
    emit(
      new T.BoxGeometry(0.076, 0.139, 0.014)
        .rotateX(-0.39)
        .translate(0, 0.501, lean + 0.288),
      "#121c27",
    );
}
