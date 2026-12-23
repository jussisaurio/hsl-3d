import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import { headFinish } from "./domain/head-parts.js";
import { driverSlot } from "./domain/coach.js";
import * as T from "three";

// The muted cloth of the street crowd, in the brighter terms of a cabin.
const coats = [
  "#4a5360",
  "#7d7466",
  "#45464c",
  "#56687a",
  "#7d6460",
  "#5f6166",
  "#7c8a88",
  "#9c6a50",
  "#a39c8e",
  "#4d6a6c",
  "#7a4a50",
  "#8e7d55",
];
const scarves = ["#8d8674", "#5d3d41", "#4c5257", "#a59b86", "#3f4d5c"];
const trousers = ["#2f3b4d", "#27282d", "#4b463d", "#3f5268"];
const bags = ["#3a3f47", "#5a4333", "#4c5145"];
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
// Ends buried in a neighbouring part stay open and cost no triangles.
function loft(rows, count, point, { base = true, top = true } = {}) {
  const key = rows.length + "/" + count + "/" + base + "/" + top;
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
      if (base) indices.push(0, i + 1, i);
      if (top) indices.push(end, end + i, end + i + 1);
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
  { operator, close = false, sculpt } = {},
) {
  if (!operator || !close)
    return passenger(part, x, seatY, z, facing, index, close, operator);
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

// A seated passenger in the proportions and cloth of the street crowd, with
// sloping shoulders and trousers that bend at the knee. Hidden ends stay open,
// which pays for the rounder limbs. A distant operator holds the controls.
function passenger(part, x, seatY, z, facing, index, close, operator) {
  let seed = Math.imul(index + 1, 0x9e3779b1) >>> 0;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const pick = (palette) => palette[Math.floor(random() * palette.length)];
  const coat = operator ? "#213652" : pick(coats);
  const skin = pick(complexions),
    hair = pick(haircuts),
    collar = operator ? "#a5c1d9" : random() < 0.5 ? coat : pick(scarves);
  const wrapped = collar !== coat;
  const phone = !operator && random() < 0.34;
  const bag = !operator && !phone && random() < 0.45;
  const long = !operator && random() < 0.4;
  const height = operator ? 1 : 0.966 + random() * 0.07;
  const build = 0.905 + 0.095 * random();
  const lean = operator ? 0.038 : phone ? 0.085 : random() * 0.05;
  const swivel = operator ? 0 : (random() - 0.5) * (phone ? 0.18 : 1.04);
  const pitch = phone ? 0.33 : operator ? 0.025 : random() * 0.12 - 0.03;
  const turn = facing === -1 ? Math.PI : 0;
  function emit(g, color, finish = vehicleFinish.matte) {
    g.scale(build, height, 1);
    if (turn) g.rotateY(turn);
    part(g, x, seatY, z, color, finish);
  }
  const open = { base: false, top: false };
  // A chest is broader and flatter than an ellipse of its size.
  const swell = (v) => Math.sign(v) * Math.abs(v) ** 0.84;
  emit(
    loft(
      [
        [-0.001, 0.163, 0.13, -0.026],
        [0.16, 0.153, 0.126, -0.03 + lean * 0.25],
        [0.4, 0.158, 0.121, -0.016 + lean * 0.66],
        [0.523, 0.168, 0.092, -0.022 + lean * 0.86],
        [0.59, 0.078, 0.07, -0.02 + lean],
      ],
      8,
      ([y, w, r, cz], s, c) => [w * swell(s), y, cz + r * swell(c)],
      open,
    ),
    coat,
  );
  // A scarf wound to the jaw, or the stand collar of the coat.
  emit(
    loft(
      wrapped
        ? [
            [0.553, 0.097, 0.098, lean - 0.008],
            [0.602, 0.091, 0.1, lean - 0.001],
            [0.628, 0.064, 0.068, lean + 0.002],
          ]
        : [
            [0.562, 0.089, 0.084, lean - 0.014],
            [0.619, 0.074, 0.079, lean - 0.006],
            [0.604, 0.052, 0.054, lean - 0.004],
          ],
      6,
      // Turn a flat of the ring, not an edge, towards the throat.
      ([y, w, r, cz], s, c) => [
        w * (0.866 * s + 0.5 * c),
        y - 0.012 * (0.866 * c - 0.5 * s),
        cz + r * (0.866 * c - 0.5 * s),
      ],
      open,
    ),
    collar,
  );
  const head = (g, color, finish) => {
    // Capture undeformed face coordinates before the rider turns or leans.
    if (close && finish === headFinish.skin) {
      const p = g.attributes.position;
      const coords = new T.BufferAttribute(new Float32Array(p.count * 3), 3);
      for (let i = 0; i < p.count; i++)
        coords.setXYZ(i, p.getX(i), p.getY(i) + 0.884, p.getZ(i));
      g.setAttribute("portrait", coords);
    }
    g.translate(0, -0.651, 0)
      .rotateX(pitch)
      .rotateY(swivel)
      .translate(0, 0.651, lean - 0.009);
    emit(g, color, close ? finish : vehicleFinish.matte);
  };
  // The front meridian traces the chin, nose tip and brow. The second
  // meridian is drawn forward to flatten the cheek rather than the skull.
  head(
    loft(
      [
        [0.576, 0.05, -0.05, 0.055],
        [0.664, 0.05, -0.05, 0.056],
        [0.679, 0.052, -0.035, 0.108],
        [0.716, 0.067, -0.062, 0.117],
        [0.746, 0.075, -0.08, 0.117, 0.024],
        [0.778, 0.079, -0.086, 0.115, 0.007],
        [0.806, 0.077, -0.076, 0.121],
        [0.857, 0.056, -0.046, 0.1],
      ],
      8,
      ([y, w, back, front, nose = 0], s, c, i) => [
        w * s,
        y,
        (front + back) * 0.5 +
          (front - back) * 0.5 * (c > 0 ? Math.sqrt(c) : c) +
          (i === 0 ? nose : 0),
      ],
      open,
    ),
    skin,
    headFinish.skin,
  );
  // Height of the haircut's edge from the forehead round to the nape: past
  // the temples and the ears, or down to the collar.
  const edge = long
    ? [0.842, 0.812, 0.665, 0.598, 0.588]
    : [0.848, 0.836, 0.77, 0.744, 0.716];
  const parting = random() < 0.5 ? 1 : -1;
  const crest = 0.905 + random() * 0.014;
  head(
    loft(
      [0, 0.14, 0.55, 0.82, 1],
      8,
      (t, s, c, i) => {
        const from = edge[Math.min(i, 8 - i)] + 0.006 * parting * s;
        const y = from + (crest - from) * t;
        // Hug the skin at the edge, swell above it, then close as a dome.
        const dome = Math.sqrt(Math.max(0.06, 1 - (Math.max(0, y - 0.815) / 0.093) ** 2));
        const fall = long ? 0.07 * Math.min(1, Math.max(0, 0.76 - y) / 0.12) : 0;
        const k = (t ? 1.085 + fall : 1.015) * dome;
        return [
          s * 0.081 * k + parting * 0.006 * t,
          y,
          0.014 + k * (c > 0 ? 0.112 * Math.sqrt(c) : c * 0.106),
        ];
      },
      { base: false },
    ),
    hair,
    headFinish.hair,
  );
  // Small eye sockets stop the lit face reading as a featureless sphere.
  for (const side of [-1, 1])
    head(
      new T.PlaneGeometry(0.024, 0.007)
        .rotateY(side * 0.41)
        .translate(0.032 * side, 0.78, 0.112),
      "#372721",
      headFinish.fallback,
    );
  head(
    new T.PlaneGeometry(0.034, 0.005).translate(0, 0.712, 0.119),
    "#895044",
    headFinish.fallback,
  );
  const legs = pick(trousers);
  for (const side of [-1, 1]) {
    // One hand holds the phone and the other rests, as on the street.
    const holding = phone && side > 0;
    const elbow = [side * 0.176, 0.268, lean + (holding ? 0.05 : 0.02)];
    const wrist = operator
      ? operator.control === "lever"
        ? [side * 0.246, 0.391, 0.307]
        : [side * 0.187, 0.346, 0.385]
      : holding
        ? [0.05, 0.4, lean + 0.24]
        : [side * 0.085, bag ? 0.2 : 0.146, lean + 0.235];
    const shoulder = [side * 0.149, 0.512, lean * 0.86 - 0.014];
    const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    // Two tangent sections at the elbow preserve the bend in silhouette.
    const sections = [
      [mix(shoulder, elbow, -0.09), 0.026, elbow, shoulder],
      [mix(shoulder, elbow, 0.2), 0.05, elbow, shoulder],
      [elbow, 0.047, wrist, shoulder],
      [mix(elbow, wrist, 0.25), 0.045, wrist, elbow],
      [wrist, 0.035, wrist, elbow],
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
        open,
      ),
      coat,
    );
    if (close) {
      // A single tapered trouser leg bends from cushion to knee to ankle.
      // Keep the sole on the floor even when the torso changes height.
      const rows = [
        [0.02, 0.055, 0.083, 0.08],
        [0.4, 0.045, 0.07, 0.074],
        [0.384, -0.365, 0.05, 0.052],
        [0.478, -0.413, 0.046, 0.035],
      ];
      emit(
        loft(
          rows,
          5,
          ([z, y, w, r], s, c) => [
            side * 0.093 + w * s,
            (y - r * c * (z < 0.41 ? 0.75 : 1)) / height,
            z - (z > 0.3 && z < 0.41 ? r * c : 0),
          ],
          { base: false },
        ),
        legs,
      );
    }
    const [wx, wy, wz] = wrist;
    emit(
      new T.OctahedronGeometry(1)
        .scale(0.031, 0.026, 0.066)
        .rotateX(holding ? -0.7 : operator ? -0.44 : 0.3)
        .translate(
          wx,
          wy + (holding ? 0.024 : operator ? 0.009 : -0.012),
          wz + 0.036,
        ),
      skin,
    );
  }
  if (phone)
    emit(
      new T.BoxGeometry(0.07, 0.139, 0.011)
        .rotateX(-0.62)
        .translate(0.034, 0.458, lean + 0.3),
      "#121c27",
    );
  // A bag held on the lap.
  if (bag)
    emit(
      new T.BoxGeometry(0.25, 0.2, 0.11)
        .rotateX(-0.12)
        .translate(0, 0.19, lean + 0.19),
      pick(bags),
    );
}
