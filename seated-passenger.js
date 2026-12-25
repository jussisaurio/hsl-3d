import { vehicleFinish, clothKind as kind } from "./domain/vehicle-finishes.js";
import { headFinish } from "./domain/head-parts.js";
import { activity, casts, commuterGroup, commuterPursuit, hairColours, skinColours } from "./domain/commuters.js";
import { around as headAt, ear, normalAt } from "./domain/face-shape.js";
import * as T from "three";

// A winter carriage: mostly dark, a few warm neutrals and the odd bright coat.
const coats = [
  "#1d2127", "#25304a", "#33363b", "#3c4436", "#8a6d4a", "#5a2430", "#23413a", "#6d7278",
  "#1b1c20", "#a8472c", "#2c4b63", "#8d8576", "#c09a35", "#47506b", "#7c3f4e", "#4a3b31",
];
const wools = ["#8c2f2f", "#c9bfa9", "#2b3550", "#75777a", "#b98a3a", "#35524a", "#1f2024", "#6c4a63"];
const trousers = ["#2f3b4d", "#1f2024", "#4b463d", "#3a4a63", "#2b2c31"];
const bags = ["#23262b", "#5a4333", "#3d4a3c", "#7a2f2b", "#2c3d57"];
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

function build(points, uv, index) {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

// A smooth patch over a grid of points [x, y, z, u, v]. `wrap` closes each
// ring and `cap` closes the last one. Neighbours share vertices and normals.
function sheet(rows, wrap = true, cap = false) {
  const count = rows[0].length, index = [];
  for (let j = 1; j < rows.length; j++)
    for (let i = 0; i < count - (wrap ? 0 : 1); i++) {
      const a = (j - 1) * count + i, b = (j - 1) * count + ((i + 1) % count);
      index.push(a, b, a + count, b, b + count, a + count);
    }
  const end = (rows.length - 1) * count;
  if (cap) for (let i = 1; i < count - 1; i++) index.push(end, end + i, end + i + 1);
  const points = rows.flat();
  return build(points.flatMap((p) => p.slice(0, 3)), points.flatMap((p) => [p[3] ?? 0, p[4] ?? 0]), index);
}

// A tube along a path of [x, y, z, radius, flatness]. Rings stand square to
// the bend at each joint. U swings around the limb, so no seam opens in it.
function limb(path, sides, type, cap = false, end = 0.97) {
  const at = path.map((p) => new T.Vector3(...p));
  const along = new T.Vector3(), side = new T.Vector3(), up = new T.Vector3();
  return sheet(path.map(([x, y, z, r, flat = 1], j) => {
    along.set(0, 0, 0);
    if (j) along.add(up.subVectors(at[j], at[j - 1]).normalize());
    if (j < at.length - 1) along.add(up.subVectors(at[j + 1], at[j]).normalize());
    along.normalize();
    side.set(1, 0, 0).addScaledVector(along, -along.x).normalize();
    up.crossVectors(side, along);
    return Array.from({ length: sides }, (_, i) => {
      const a = ((i + 0.5) * 2 * Math.PI) / sides, s = Math.sin(a) * r, c = Math.cos(a) * r * flat;
      return [
        x + side.x * s + up.x * c, y + side.y * s + up.y * c, z + side.z * s + up.z * c,
        0.07 + 0.38 * Math.abs(((i + 0.5) * 2) / sides - 1), type + 0.03 + ((end - 0.03) * j) / (path.length - 1),
      ];
    });
  }), true, cap);
}

// Flat quads, anticlockwise from the lower left, each with the whole of UV.
function quads(list, type) {
  return build(list.flat(2),
    list.flatMap(() => [0.01, type + 0.01, 0.99, type + 0.01, 0.99, type + 0.99, 0.01, type + 0.99]),
    list.flatMap((_, i) => [0, 1, 2, 0, 2, 3].map((k) => k + i * 4)));
}
// A box that narrows towards the top, open below.
function parcel(w, h, d, top, type) {
  const [a, b, c, e] = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([x, z]) =>
    [[x * w, 0, z * d], [x * w * top, h, z * d * top]]);
  return quads([[e[0], c[0], c[1], e[1]], [b[0], a[0], a[1], b[1]], [c[0], b[0], b[1], c[1]],
    [a[0], e[0], e[1], a[1]], [e[1], c[1], b[1], a[1]]], type);
}

// The head of the street, cut more coarsely: closed all round, so whoever sits
// behind sees a nape and not the inside of a jaw. The normals are those of the
// smooth shape, whatever the number of rows.
const cutsOf = {
  fine: { heights: [1532, 1549, 1562, 1577, 1593, 1605, 1616, 1626, 1636, 1650, 1666, 1684, 1712, 1742], half: [0, 7, 14, 24, 38, 56, 82, 116, 148, 180] },
  plain: { heights: [1535, 1562, 1602, 1632, 1670, 1742], half: [0, 13, 34, 66, 115, 180] },
};
// Under the hair the skull draws in, so that no scalp shows between its rings.
const under = ([x, y, z]) => {
  const t = Math.max(0, (y - 1.66) / 0.05) * (z < 0.03 ? 1 : 0);
  return [x * (1 - 0.18 * t), y, 0.018 + (z - 0.018) * (1 - 0.3 * t)];
};
const mirror = (half) => [...half.slice(1).reverse().map((a) => -a), ...half];
const skulls = {};
function face(fine) {
  const { heights, half } = cutsOf[fine ? "fine" : "plain"];
  const g = (skulls[fine] ??= (() => {
    const angles = mirror(half).slice(1).map((a) => (a * Math.PI) / 180);
    const whole = sheet(heights.map((y) => angles.map((a) => under(headAt(y, a).map((v) => v / 1000)))));
    whole.setAttribute("normal", new T.Float32BufferAttribute(heights.flatMap((y) => angles.flatMap((a) => normalAt(y, a))), 3));
    return whole;
  })());
  return g.clone();
}

// Lower edge of each haircut from the forehead round to the nape. The shader
// paints the fine hairline and the sideburns on the skin in front of it. The
// tips fray upwards by a centimetre, and the skin below them ends at 1742.
const cuts = {
  short: [1726, 1729, 1704, 1674, 1622, 1586],
  bob: [1726, 1724, 1610, 1562, 1552, 1556],
  long: [1726, 1724, 1580, 1500, 1478, 1472],
  tied: [1727, 1729, 1700, 1668, 1620, 1604],
};
const turns = [0, 34, 66, 92, 128, 180];
const ring = (half) => mirror(half).slice(1);
const around = { plain: ring(turns), fine: ring([0, 20, 40, 60, 78, 95, 115, 145, 180]) };
const between = (row) => (angle) => {
  const i = Math.max(1, turns.findIndex((a) => a >= angle));
  return (row[i - 1] + ((row[i] - row[i - 1]) * (angle - turns[i - 1])) / (turns[i] - turns[i - 1])) / 1000;
};
// Hair or wool over the skull from an edge to the crown, `thick` clear of the
// skin. It is measured from the head itself, so a new head keeps its hair.
function dome(edge, steps, { thick = 0.006, crest = 1.802, stop = crest, fall = 0, part = 0, hang = 0, rim = 0.001, cap = true, top = 0.088, angles = around.plain }) {
  return sheet(steps.map((t) => angles.map((angle) => {
    const a = (angle * Math.PI) / 180, low = edge(Math.abs(angle)), y = low + (stop - low) * t;
    // The crown of the hair stands higher than that of the skull. Long hair
    // hangs straight down from its widest point and spreads over the collar.
    const level = y > 1.7 ? 1.7 + ((y - 1.7) * top) / (crest - 1.7) : fall ? Math.max(y, 1.66) : y;
    const [x, , z] = headAt(level * 1000, a).map((v) => v / 1000), across = x, along = z - 0.018;
    const down = Math.max(0, 1.66 - y), flare = 1 + fall * Math.min(1, down * 9);
    const size = Math.hypot(across, along) || 1, rise = Math.min(1, t * (Math.abs(angle) < 80 ? 2.4 : 5));
    const out = rim + (thick - rim) * rise + 0.004 * t * rise + 0.02 * fall * Math.sin(angle * 0.35) * Math.min(1, down * 12);
    // One side of the parting lies higher than the other, and the nape is close.
    const heap = part ? 0.005 * t * (1.2 - t) * Math.sin(a) * part : 0;
    return [across * flare + (out * across) / size + part * 0.006 * t, y + heap,
      0.018 + hang * Math.max(0, 1.62 - y) + along * (along < 0 ? flare : 1) + (out * along) / size, 0, 0.9 * t];
  })), true, cap);
}

function bun(detail) {
  const g = new T.IcosahedronGeometry(1, detail);
  g.attributes.uv.array.fill(0.5);
  return g;
}

const { doze, phone, book, rest } = activity;
// Someone on their way through town in winter. The seat number casts them, see
// commuters.js. `fine` spends more triangles on the few people who sit right
// beside a camera. Without `close` there is only a figure in the distance.
export function passenger(part, x, seatY, z, facing, index, { close = false, fine = false, operator } = {}) {
  let seed = Math.imul(index + 1, 0x9e3779b1) >>> 0;
  function random() {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let n = Math.imul(seed ^ (seed >>> 15), seed | 1);
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  }
  const pick = (palette) => palette[Math.floor(random() * palette.length)];
  const group = commuterGroup(index), pursuit = operator ? rest : commuterPursuit(index);
  const woman = group < 2, old = group % 2 === 1;
  const portrait = casts[group][index % casts[group].length];
  const skin = skinColours[portrait], hair = hairColours[portrait];
  const type = operator ? kind.wool : random() < (old ? 0.15 : 0.5) ? kind.puffer : pick([kind.shell, kind.fleece, kind.wool, kind.wool]);
  const coat = operator ? "#213652" : pick(coats), wool = pick(wools);
  const dressing = random(), headwear = random(), haircut = random();
  const scarf = !operator && dressing < 0.42, gloves = !operator && pursuit !== phone && dressing > 0.72;
  const hat = !operator && headwear < 0.36, headphones = !operator && !hat && !old && headwear > 0.84;
  const cut = !woman ? "short" : old ? (haircut < 0.7 ? "bob" : "tied") : haircut < 0.48 ? "long" : haircut < 0.66 ? "bob" : "tied";
  // The glass is on this side of whoever sits next to it.
  const near = close && Math.abs(x) > 0.6, window = Math.sign(x) * facing || 1;
  // Chin on a hand, elbow on the sill.
  const leaning = near && pursuit === rest && headwear > 0.36 && dressing < 0.6;
  const dozing = pursuit === doze, busy = pursuit === phone || pursuit === book;
  const height = operator ? 1 : (woman ? 0.963 : 0.99) - (old ? 0.012 : 0) + random() * 0.03;
  const girth = operator ? 1 : 0.9 + random() * 0.11 + (old ? 0.03 : 0) - (woman ? 0.03 : 0);
  const bulk = type === kind.puffer ? 1.09 : type === kind.wool ? 1 : 1.03;
  const lean = operator ? 0.038 : busy ? 0.05 + random() * 0.03 : dozing ? 0.006 : 0.012 + random() * 0.03;
  const swivel = operator || busy ? (random() - 0.5) * 0.12
    : dozing ? window * 0.22 : near ? window * (0.5 + random() * 0.6) : (random() - 0.5) * 1.1;
  const pitch = operator ? 0.025 : busy ? 0.32 + random() * 0.12 : dozing ? 0.15 + random() * 0.07 : leaning ? 0.08 : random() * 0.14 - 0.03;
  const roll = dozing ? -window * (0.06 + random() * 0.08) : leaning ? -window * 0.09 : (random() - 0.5) * 0.08;
  const turn = facing === -1 ? Math.PI : 0;
  function emit(g, color, finish = vehicleFinish.matte) {
    g.scale(1, height, 1);
    if (turn) g.rotateY(turn);
    part(g, x, seatY, z, color, finish);
  }

  // The coat hides its back in the seat, unless someone stands behind a bench.
  const spread = !close ? [0, 45, 95, 140, 180] : fine ? [0, 22, 45, 68, 92, 128] : [0, 32, 72, 128];
  const belly = (old ? 0.022 : 0.008) + (girth - 0.9) * 0.12, bust = woman ? 0.016 : 0;
  const body = [
    [-0.002, 0.186, 0.168, 0.05],
    [0.1, 0.166, 0.14 + belly, 0.02],
    [0.25, 0.158, 0.13 + belly, -0.004],
    [0.39, 0.168, 0.126 + bust, -0.012],
    [0.5, 0.178, 0.102, -0.02],
    [0.558, 0.144, 0.082, -0.018],
    [0.602, 0.074, 0.066, -0.01],
  ].filter((_, i) => fine || (i !== 1 && i !== 3));
  emit(sheet(body.map(([y, w, r, cz], j) => (close ? mirror : ring)(spread).map((angle) => {
    const a = (angle * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a);
    const puff = j && j < body.length - 1 ? bulk : 1;
    return [w * girth * puff * Math.sign(s) * Math.abs(s) ** 0.8, y,
      cz + lean * Math.min(1, y / 0.55) + (c > 0 ? r * puff * c ** 0.8 : Math.min(r, 0.13) * c),
      0.5 + (angle / 180) * 0.66, type + 0.97 - 0.94 * Math.max(0, y / 0.61)];
  })), !close), coat);
  // A scarf wound to the jaw, or the stand collar of the coat.
  const folds = fine ? 12 : 6;
  emit(sheet((scarf
    ? [[0.55, 0.1, 0.1], [0.592, 0.099, 0.102], [0.634, 0.066, 0.07]]
    : [[0.572, 0.086, 0.08], [0.634, 0.069, 0.073], [0.596, 0.05, 0.05]]
  ).map(([y, w, r], j) => Array.from({ length: folds }, (_, i) => {
    const a = ((i + 0.5) * 2 * Math.PI) / folds;
    return [w * Math.sin(a), y - 0.014 * Math.cos(a) * (j ? 1 : 0), lean - 0.012 + j * 0.004 + r * Math.cos(a),
      0.07 + 0.38 * Math.abs(((i + 0.5) * 2) / folds - 1), (scarf ? kind.knit : type) + 0.1 + 0.05 * j];
  }))), scarf ? wool : operator ? "#a5c1d9" : coat);
  // A bowed neck reaches forward from the collar rather than sinking into it.
  const settle = (g) => g.translate(0, -1.535, 0).rotateX(pitch).rotateY(swivel).rotateZ(roll)
    .translate(roll * -0.03, 0.651 + 0.07 * Math.max(0, pitch - 0.12), lean - 0.009);
  // The neck leans after the head and ends inside it.
  {
    const nape = settle(build([0, 1.58, -0.001, 0, 1.645, -0.004], [0, 0, 0, 0], [])).attributes.position.array;
    emit(limb([[0, 0.585, lean - 0.014, 0.052], [...nape.slice(0, 3), 0.051], [...nape.slice(3), 0.05]]
      .filter((_, i) => fine || i !== 1), fine ? 8 : 5, kind.skin, false, 0.4), skin);
  }
  function head(g, color, finish = vehicleFinish.matte) {
    // Hair keeps how far a point is from the tips, which the shader frays, and
    // an ear how far it is from the back of the rim to the bowl.
    if (finish !== vehicleFinish.matte)
      for (let i = 0, { uv } = g.attributes; i < uv.count; i++) uv.setXY(i, 0, finish === headFinish.hair || finish === headFinish.ear ? uv.getY(i) : 0);
    // Keep the coordinates of the rested face before the rider turns or leans.
    if (finish === headFinish.skin) g.setAttribute("portrait", g.attributes.position.clone());
    emit(settle(g), color, close ? finish : vehicleFinish.matte);
  }
  head(face(fine), skin, headFinish.skin);
  // The eyes and mouth of a rider whose portrait has not arrived.
  for (const side of [-1, 1])
    head(new T.PlaneGeometry(0.024, 0.007).rotateY(side * 0.285).translate(0.032 * side, 1.666, 0.105), "#372721", headFinish.fallback);
  head(new T.PlaneGeometry(0.034, 0.005).translate(0, 1.603, 0.1205), "#895044", headFinish.fallback);
  const parting = haircut < 0.5 ? 1 : -1, edge = between(cuts[cut]);
  const fall = cut === "long" ? 0.16 : cut === "bob" ? 0.12 : 0;
  // Long hair hangs straight down from a bowed head.
  const hang = fall ? Math.tan(pitch) * 0.8 : 0;
  const angles = fine ? around.fine : around.plain;
  if (hat) {
    // Hair below a knitted cap with a folded brim, and a bobble on some.
    head(dome(edge, fall ? [0, 0.45, 1] : [0, 1], { stop: 1.728, cap: false, fall, hang, thick: 0.003 }), hair, headFinish.hair);
    const crest = 1.811 + 0.014 * haircut, yarn = scarf ? wool : pick(wools);
    const knit = (g, v) => {
      const { uv, position } = g.attributes;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5, kind.knit + v(position.getY(i)));
      return g;
    };
    head(knit(dome((angle) => 1.716 - 0.018 * Math.min(1, angle / 110),
      fine ? [0, 0.02, 0.36, 0.38, 0.66, 0.9, 1] : fall ? [0, 0.45, 1] : [0, 0.3, 0.72, 1], { crest, thick: 0.012, rim: 0.0095, angles }), (y) => (y < 1.755 ? 0.8 : 0.5)), yarn);
    if (woman && haircut < 0.6)
      head(knit(fine ? new T.IcosahedronGeometry(0.031, 1) : new T.OctahedronGeometry(0.029), () => 0.05)
        .translate(0, crest + 0.018, -0.004), scarf ? wool : "#d9d2c2");
  } else {
    head(dome(edge, fine ? [0, 0.2, 0.5, 0.76, 0.92, 1] : [0, 0.38, 0.86, 1],
      { crest: 1.798 + haircut * 0.01, top: 0.0892, fall, hang, part: parting, thick: fall ? 0.01 : 0.006, angles }), hair, headFinish.hair);
    if (cut === "tied")
      head(bun(fine ? 1 : 0).scale(0.034, 0.036, 0.03)
        .translate(0, old ? 1.7 : 1.745, old ? -0.105 : -0.092), hair, headFinish.hair);
  }
  if (!hat && !fall && !headphones)
    for (const side of [-1, 1]) {
      // The ear of the street close by, a small shell of six triangles else.
      const rings = ear(fine ? 10 : 6).map((row, j) => (side > 0 ? row.toReversed() : row).map(([x, y, z]) => [(side * x) / 1000, y / 1000, z / 1000, 0, j / 3]));
      const shell = rings[1].map((p) => p.slice(0, 3)), hub = [side * 0.074, 1.652, -0.002];
      head(fine ? sheet(rings, true, true)
        : build([...shell, hub].flat(), [...shell.flatMap(() => [0, 1 / 3]), 0, 1], shell.flatMap((_, i) => [6, i, (i + 1) % 6])), skin, headFinish.ear);
    }
  if (headphones) {
    const shade = random() < 0.4 ? "#d8d8d4" : "#17181b";
    for (const side of [-1, 1])
      head(parcel(0.062, 0.028, 0.072, 0.82, kind.plastic).rotateZ((-side * Math.PI) / 2).translate(side * 0.082, 1.655, 0.006), shade);
    head(sheet([-90, -45, 0, 45, 90].map((d) => [-0.016, 0.016].map((q) => {
      const a = (d * Math.PI) / 180;
      return [Math.sin(a) * 0.1, 1.68 + Math.cos(a) * 0.141, q, 0.5, kind.plastic + 0.5];
    })), false), shade);
  }

  const legs = pick(trousers), sole = pick(["#1a1a1c", "#4a3524"]);
  const lap = !operator && pursuit === rest && !leaning && random() < 0.6;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  for (const side of [-1, 1]) {
    // Elbow and wrist of whatever this arm is doing, and the lift of the fingers.
    let elbow = [side * 0.17, 0.285, lean + 0.02], wrist = [side * 0.058, lap ? 0.24 : 0.135, lean + 0.215], lift = lap ? 0.5 : 0.1;
    const holding = pursuit === phone && side === parting;
    if (operator) {
      elbow = [side * 0.17, 0.268, lean + 0.02];
      wrist = operator.control === "lever" ? [side * 0.19, 0.391, 0.307] : [side * 0.18, 0.346, 0.35];
    } else if (leaning && side === window) {
      elbow = [side * 0.166, 0.345, lean + 0.15];
      wrist = [side * 0.098, 0.57, lean + 0.085];
      lift = 1.35;
    } else if (holding || (old && pursuit === phone)) {
      elbow = [side * 0.168, 0.27, lean + 0.055];
      wrist = [side * 0.062, 0.36, lean + 0.225];
      lift = 0.75;
    } else if (pursuit === book) {
      elbow = [side * 0.17, 0.25, lean + 0.05];
      wrist = [side * 0.1, 0.262, lean + 0.24];
      lift = 0.45;
    } else if (dozing) {
      elbow = [side * 0.17, 0.27, lean + 0.055];
      wrist = [side * -0.02, side > 0 ? 0.262 : 0.222, lean + (side > 0 ? 0.205 : 0.175)];
    }
    const shoulder = [side * 0.142 * girth, 0.522, lean - 0.022], r = 0.051 * bulk * (0.5 + 0.5 * girth);
    emit(limb([
      [...shoulder, r * 1.08], [...mix(shoulder, elbow, 0.45), r * 1.06], [...mix(elbow, shoulder, 0.08), r],
      [...mix(elbow, wrist, 0.3), r * 0.93], [...wrist, r * 0.74],
    ].filter((_, i) => fine || i !== 1), fine ? 8 : 5, type + kind.sleeve), coat);
    if (close) {
      // One trouser leg from under the coat to the ankle. The sole stays on
      // the floor whatever the height of the torso.
      const out = side * (woman ? 0.078 : 0.1), foot = side * 0.085, tuck = lap ? -0.03 : 0.02, k = 1 / height;
      emit(limb([
        [side * 0.085, 0.056, 0.05, 0.078], [out, 0.062, 0.36, 0.068], [out, 0.036, 0.43, 0.06],
        [out, -0.04, 0.45, 0.056], [foot, -0.37 * k, 0.43 + tuck, 0.049],
      ].filter((_, i) => fine || i !== 2), fine ? 8 : 4, kind.trousers), legs);
      emit(limb([[foot, -0.375 * k, 0.4 + tuck, 0.052, 1.15], [foot * 1.05, -0.41 * k, 0.5 + tuck, 0.047, 0.8],
        [foot * 1.1, -0.424 * k, 0.585 + tuck, 0.034, 0.7]].filter((_, i) => fine || i !== 1), 4, kind.boot, true), sole);
    }
    // The hand carries on from the wrist with its fingers a little bent.
    const away = new T.Vector3(...wrist).sub(new T.Vector3(...elbow)).normalize();
    const reach = (d, up, r, flat, across = 0) =>
      [wrist[0] + away.x * d - side * across, wrist[1] + away.y * d + up, wrist[2] + away.z * d, r * (gloves ? 1.12 : 1), flat];
    const wear = gloves ? kind.knit : kind.skin, dress = gloves ? "#1f2024" : skin;
    emit(limb(fine
      ? [reach(-0.012, 0, 0.024, 0.8), reach(0.03, 0, 0.038, 0.55), reach(0.068, -0.006 + lift * 0.012, 0.036, 0.45), reach(0.1, -0.02 + lift * 0.03, 0.026, 0.45)]
      : [reach(0, 0, 0.034, 0.7), reach(0.094, -0.012 + lift * 0.03, 0.031, 0.5)],
    fine ? 7 : 4, wear, true), dress);
    if (fine)
      emit(limb([reach(0.012, 0.012, 0.013, 1), reach(0.05, 0.02, 0.011, 1, 0.034), reach(0.08, 0.022, 0.008, 1, 0.036)], 5, wear, true), dress);
    if (holding) {
      const w = 0.036, h = 0.076, d = 0.005;
      for (const [faces, type, colour] of [
        [[[[w, -h, -d], [-w, -h, -d], [-w, h, -d], [w, h, -d]]], kind.phone, "#ffffff"],
        [[[[-w, -h, d], [w, -h, d], [w, h, d], [-w, h, d]], [[-w, h, d], [w, h, d], [w, h, -d], [-w, h, -d]]], kind.plastic, "#1a1c20"],
      ])
        emit(quads(faces, type).rotateX(0.7).translate(...reach(0.07, 0.045, 0, 0, 0.012).slice(0, 3)), colour);
    }
  }
  if (pursuit === book && !operator) {
    const half = (s) => [[0, 0, 0], [s * 0.135, 0.028, 0], [s * 0.135, 0.028, 0.2], [0, 0, 0.2]];
    const [a, b, c, d] = half(1), [e, f, g, h] = half(-1);
    // Pages face up towards the reader, the cover faces the row in front.
    for (const [faces, type, colour, drop] of [
      [[[b, a, d, c], [e, f, g, h]], kind.book, "#d8d0bd", 0], [[[a, b, c, d], [f, e, h, g]], kind.bag, pick(bags), 0.004],
    ])
      emit(quads(faces, type).rotateX(-0.62).translate(0, 0.262 - drop, lean + 0.25), colour);
  }
  // A bag held on the lap.
  if (lap)
    emit(parcel(0.27, 0.23, 0.13, 0.8, kind.bag).rotateX(-0.1).translate(0, 0.075, lean + 0.205), pick(bags));
}
