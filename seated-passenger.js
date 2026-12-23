import { vehicleFinish } from "./domain/vehicle-finishes.js";
import { headFinish } from "./domain/head-parts.js";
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
export const complexions = [
  "#d19876",
  "#ebb690",
  "#ad7254",
  "#814d38",
  "#d9a288",
  "#edbf9f",
];
export const haircuts = [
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
export function loft(rows, count, point, { base = true, top = true } = {}) {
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

// A seated passenger in the proportions and cloth of the street crowd, with
// sloping shoulders and trousers that bend at the knee. Hidden ends stay open,
// which pays for the rounder limbs. A distant operator holds the controls.
export function passenger(
  part,
  x,
  seatY,
  z,
  facing,
  index,
  { close = false, operator } = {},
) {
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
  // A knitted cap on every third rider, whatever else the dice give them.
  const capped = !operator && (Math.imul(index + 1, 0x85ebca6b) >>> 24) < 90;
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
    : [0.848, 0.836, 0.76, 0.715, 0.672];
  const parting = random() < 0.5 ? 1 : -1;
  const crest = 0.905 + random() * 0.014;
  const round = 10;
  const at = (i) => {
    const u = (Math.min(i, round - i) * 8) / round, k = Math.min(3, Math.floor(u));
    return edge[k] + (edge[k + 1] - edge[k]) * (u - k);
  };
  const dome = (rows, brim, swell, options) => loft(
      rows,
      round,
      (t, s, c, i) => {
        // A cap sits high on the forehead and low on the nape, over the hair.
        const from = brim ? brim + 0.018 * c : at(i) + 0.006 * parting * s;
        // Under a cap the hair ends inside the brim, or its facets would show.
        const top = capped && !brim ? Math.max(from, 0.822 + 0.018 * c) : crest + swell * 0.2;
        const y = from + (top - from) * t;
        // Hug the skin at the edge, swell above it, then close as a dome.
        const vault = Math.sqrt(Math.max(0.06, 1 - (Math.max(0, y - 0.815) / 0.093) ** 2));
        const fall = long ? 0.07 * Math.min(1, Math.max(0, 0.76 - y) / 0.12) : 0;
        const k = (t ? 1.085 + fall : capped && !brim ? 1.05 : 1.015) * vault + swell;
        return [
          s * 0.081 * k + parting * 0.006 * t,
          y,
          0.014 + k * (c > 0 ? 0.112 * Math.sqrt(c) : c * 0.106),
        ];
      },
      options,
  );
  const cut = dome(capped ? [0, 1] : [0, 0.66, 0.89, 1], 0, 0, { base: false, top: !capped });
  // Shade the crown as the dome it stands for, whatever the facets do.
  const curl = cut.attributes.normal, lock = new T.Vector3(), smooth = new T.Vector3();
  for (let i = 0; i < curl.count; i++) {
    lock.fromBufferAttribute(cut.attributes.position, i);
    smooth.set(lock.x / 0.0077, (lock.y - 0.79) / 0.0145, (lock.z - 0.014) / 0.0138).normalize();
    const blend = Math.min(1, Math.max(0, (lock.y - 0.72) / 0.09));
    lock.fromBufferAttribute(curl, i).lerp(smooth, blend).normalize();
    curl.setXYZ(i, lock.x, lock.y, lock.z);
  }
  head(cut, hair, headFinish.hair);
  if (capped) head(dome([0, 0.5, 0.92], 0.812, 0.075, { base: false }), wrapped ? collar : pick(scarves), vehicleFinish.matte);
  // Small eye sockets stop the lit face reading as a featureless sphere.
  // They lie on the facets beside the nose, never past the cheek.
  for (const side of [-1, 1])
    head(
      new T.PlaneGeometry(0.024, 0.007)
        .rotateY(side * 0.285)
        .translate(0.032 * side, 0.78, 0.1085),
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
