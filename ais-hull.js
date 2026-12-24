// Canonical metres. Scale to transmitted overall length and beam on the GPU.
// The bow points along -z and +x is starboard. Surface codes:
// 1 glazing, 2 portholes, 3 lamp, 4 corrugated, 5 ship paint, 6 cabin windows,
// 7 teak, 8 low cabin windows, 9 balconies, 10 hull plating, 11 rubber.
const dimensions = {
  ropax: [200, 30],
  liner: [190, 32],
  coaster: [100, 15],
  cargo: [160, 25],
  tanker: [160, 25],
  tug: [30, 11],
  boat: [32, 8],
  pilot: [16, 5],
  fast: [40, 11],
  launch: [28, 7],
  cabin: [9, 3],
  covered: [9, 3],
  sail: [26, 6],
  utility: [75, 16],
};
const depths = { ropax: 10, coaster: 6.4, boat: 2.3, pilot: 1.7, fast: 3.4, liner: 10, cargo: 9, tanker: 9, tug: 2.45, launch: 1.75, cabin: 1.15, covered: 1.15, sail: 1.45, utility: 5.8 };
const ivory = 0xefece0,
  gray = 0xb3bfc0,
  steel = 0x6f7a7c,
  deck = 0x747e7d,
  green = 0x59706a,
  ink = 0x152430,
  rubber = 0x1b1d1f,
  rust = 0x8c372c,
  orange = 0xeb7232,
  teak = 0x94836a,
  glass = 0x213d52,
  lamp = 0xffe6c2;
// Longitudinal fraction, half-breadth, flare, and rise of the deck edge.
const lines = {
  ship: [
    [-0.5, 0.002, 0.82, 0.3],
    [-0.485, 0.17, 0.6, 0.27],
    [-0.46, 0.38, 0.45, 0.22],
    [-0.425, 0.62, 0.3, 0.15],
    [-0.37, 0.84, 0.17, 0.07],
    [-0.3, 0.96, 0.07, 0.02],
    [-0.21, 1, 0.02, 0],
    [0.26, 1, 0.02, 0],
    [0.41, 0.97, 0.07, 0],
    [0.474, 0.93, 0.16, 0],
    [0.5, 0.86, 0.24, 0],
  ],
  // Full shoulders, a high stem for pushing and a low deck for the tow.
  tug: [
    [-0.5, 0.3, 0.55, 0.75],
    [-0.485, 0.5, 0.45, 0.7],
    [-0.45, 0.7, 0.34, 0.6],
    [-0.39, 0.88, 0.2, 0.45],
    [-0.3, 0.98, 0.1, 0.25],
    [-0.18, 1, 0.05, 0.08],
    [0, 1, 0.04, -0.08],
    [0.25, 1, 0.05, -0.16],
    [0.41, 0.94, 0.09, -0.14],
    [0.474, 0.8, 0.15, -0.12],
    [0.5, 0.58, 0.22, -0.1],
  ],
  // A blunt bow over a fine waterline, then the full beam to the transom.
  ferry: [
    [-0.5, 0.03, 0.6, 0.2],
    [-0.488, 0.26, 0.62, 0.19],
    [-0.465, 0.52, 0.52, 0.16],
    [-0.43, 0.76, 0.36, 0.11],
    [-0.38, 0.92, 0.2, 0.05],
    [-0.31, 0.99, 0.08, 0.01],
    [-0.22, 1, 0.02, 0],
    [0.26, 1, 0.01, 0],
    [0.41, 0.99, 0.03, 0],
    [0.474, 0.97, 0.08, 0],
    [0.5, 0.95, 0.12, 0],
  ],
  yacht: [
    [-0.5, 0.002, 0.9, 0.42],
    [-0.47, 0.17, 0.62, 0.38],
    [-0.42, 0.37, 0.46, 0.32],
    [-0.34, 0.62, 0.32, 0.22],
    [-0.24, 0.83, 0.22, 0.12],
    [-0.12, 0.96, 0.14, 0.05],
    [0, 1, 0.1, 0.01],
    [0.2, 0.99, 0.1, 0],
    [0.36, 0.92, 0.14, 0.03],
    [0.46, 0.8, 0.2, 0.06],
    [0.5, 0.7, 0.26, 0.08],
  ],
};
const coarse = [0, 3, 5, 8, 10];

export function hullGeometry(kind, near) {
  const [length, beam] = dimensions[kind], height = depths[kind];
  const xyz = [], finish = [], index = [];
  let airDraft = 0;
  function vertex([x, y, z], paint, k) {
    if (y > airDraft) airDraft = y;
    xyz.push(x, y, z);
    finish.push(paint >> 16, (paint >> 8) & 255, paint & 255, k);
  }
  function quad(a, b, c, d, paint, k = 0) {
    const i = xyz.length / 3;
    for (const p of [a, b, c, d]) vertex(p, paint, k);
    index.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  function triangle(a, b, c, paint, k = 0) {
    const i = xyz.length / 3;
    for (const p of [a, b, c]) vertex(p, paint, k);
    index.push(i, i + 1, i + 2);
  }
  // A deckhouse from y to top between fore and aft. The upper edge can lean
  // back at either end and draw in at the sides.
  function house(y, top, fore, aft, w, paint, k = 0, { x = 0, rake = 0, stern = 0, taper = 0, ends = k, roof = deck, flat = 0 } = {}) {
    const row = (h, a, b, u) => [[x - u, h, a], [x + u, h, a], [x + u, h, b], [x - u, h, b]];
    const a = row(y, fore, aft, w / 2), b = row(top, fore + rake, aft - stern, w / 2 - taper);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      quad(a[i], a[j], b[j], b[i], paint, i % 2 ? k : ends);
    }
    quad(...b, roof, flat);
  }
  const box = (x, y, z, w, h, l, paint, k = 0) =>
    house(y, y + h, z - l / 2, z + l / 2, w, paint, k, { x, roof: paint, flat: k === 3 ? 3 : 0 });
  // Double-sided strips. At these widths boxes cost more than they show.
  function strip(a, b, r, paint, k = 0) {
    const flat = Math.abs(a[1] - b[1]) < 0.6 * Math.hypot(a[0] - b[0], a[2] - b[2]);
    const o = flat ? [0, r, 0] : Math.abs(a[0] - b[0]) > Math.abs(a[2] - b[2]) ? [0, 0, r] : [r * 0.7, 0, r * 0.7];
    const at = (p, s) => p.map((v, i) => v + s * o[i]);
    quad(at(a, -1), at(b, -1), at(b, 1), at(a, 1), paint, k);
  }
  function rail(points, h, spacing) {
    for (let j = 1; j < points.length; j++) {
      const a = points[j - 1], b = points[j];
      const n = Math.ceil(Math.hypot(a[0] - b[0], a[2] - b[2]) / spacing);
      const p = (t, u) => a.map((v, i) => v + t * (b[i] - v) + (i === 1 ? u * h : 0));
      for (const u of [0.5, 0.97]) strip(p(0, u), p(1, u), 0.033 * h, ivory);
      for (let i = 0; i < n; i++) strip(p(i / n, 0), p(i / n, 1), 0.03 * h, gray);
    }
  }
  function drum(x, y, z, r, h, paint, top = r, k = 0, n = near ? 10 : 5) {
    const at = (i, t, s) => {
      const a = (2 * Math.PI * i) / n;
      return [x + s * Math.cos(a), y + t * h, z + s * Math.sin(a)];
    };
    for (let i = 0; i < n; i++) {
      if (top > 0) {
        quad(at(i, 0, r), at(i + 1, 0, r), at(i + 1, 1, top), at(i, 1, top), paint, k);
        triangle([x, y + h, z], at(i, 1, top), at(i + 1, 1, top), paint, k);
      } else triangle(at(i, 0, r), at(i + 1, 0, r), [x, y + h, z], paint, k);
    }
  }
  // Rings that lie against the side as tyres.
  function tyre(side, x, y, z, r) {
    const n = 10, at = (i, s, d) => {
      const a = (2 * Math.PI * i) / n;
      return [side * (x + d), y + s * Math.sin(a), z + s * Math.cos(a)];
    };
    for (let i = 0; i < n; i++) {
      quad(at(i, r, 0), at(i + 1, r, 0), at(i + 1, r * 0.92, r * 0.42), at(i, r * 0.92, r * 0.42), rubber, 11);
      quad(at(i, r * 0.92, r * 0.42), at(i + 1, r * 0.92, r * 0.42), at(i + 1, r * 0.5, r * 0.36), at(i, r * 0.5, r * 0.36), 0x2c2f31, 11);
    }
  }
  function rescueBoat(side, x, y, z) {
    // Narrow keel, full rub rail and tapered weather cover.
    const ring = (w, h, l) => [[-0.45, -1], [0.45, -1], [1, -0.7], [1, 0.7], [0.45, 1], [-0.45, 1], [-1, 0.7], [-1, -0.7]]
      .map(([a, b]) => [side * x + w * a, y + h, z + l * b]);
    const keel = ring(0.55, 0, 4.4), rim = ring(1.15, 1.15, 5.2), top = ring(0.7, 2.25, 4);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      quad(keel[i], keel[j], rim[j], rim[i], ivory);
      quad(rim[i], rim[j], top[j], top[i], orange);
    }
    quad(top[0], top[1], top[4], top[5], 0xff9a47);
    quad(top[1], top[2], top[3], top[4], 0xff9a47);
    quad(top[5], top[6], top[7], top[0], 0xff9a47);
    for (const d of [-3.4, 3.4]) strip([side * (x - 1.4), y + 3.3, z + d], [side * (x + 0.2), y + 2.2, z + d], 0.16, gray);
  }
  function mast(z, y, h, spread = 0.2) {
    const r = 0.018 * h;
    house(y, y + h, z - r * 1.6, z + r * 1.6, r * 3, ivory, 0, { taper: r * 0.8, rake: r, stern: r, roof: ivory });
    box(0, y + h, z, 0.05 * h, 0.035 * h, 0.05 * h, lamp, 3);
    if (!near) return;
    for (const [u, w] of [[0.42, 1], [0.66, 0.7], [0.84, 0.4]])
      box(0, y + u * h, z, spread * h * w * 2, 0.018 * h, 0.03 * h, ivory);
    // Radar scanner on its pedestal, ahead of the mast.
    box(0, y + 0.42 * h, z - 0.08 * h, 0.05 * h, 0.05 * h, 0.05 * h, gray);
    box(0, y + 0.47 * h, z - 0.08 * h, 0.24 * h, 0.022 * h, 0.03 * h, 0xf6f6f2);
  }
  const lights = (x, y, z, r) => {
    for (const side of [-1, 1])
      box(side * x, y, z, r, r, r * 1.6, side < 0 ? 0xff3820 : 0x42ff9b, 3);
  };

  const family = kind === "tug" ? "tug" : kind === "ropax" ? "ferry" : /launch|sail|boat|pilot|cabin|covered/.test(kind) ? "yacht" : "ship";
  const profile = near ? lines[family] : coarse.map((i) => lines[family][i]);
  const point = (i, s, t, out = 0) => {
    const [z, w, flare, rise] = profile[i];
    // The side tucks in towards the bilge, most of all below the flare.
    const turn = 1 - flare * (1 - t) ** 1.4 - (t < 0 ? 0.09 * t * t * 4 : 0);
    return [s * (w * beam * 0.5 * turn + out), height * t * (t > 0 ? 1 + rise * t : 1), length * (z - z * 0.064 * (1 - t) * flare)];
  };
  const pale = /liner|sail|boat|fast|cabin|covered/.test(kind);
  const main = pale ? ivory : ink, body = pale ? 10 : 5;
  const bands = {
    liner: [[-0.5, 0.07, rust, 10], [0.07, 0.13, ink, 0], [0.13, 0.34, ivory, 10], [0.34, 0.52, ink, 5], [0.52, 0.76, ivory, 10], [0.76, 1, ivory, 2]],
    ropax: [[-0.5, 0.07, rust, 10], [0.07, 0.11, ivory, 0], [0.11, 0.5, ink, 5], [0.5, 0.56, ivory, 0], [0.56, 0.78, ivory, 10], [0.78, 1, ivory, 2]],
    boat: [[-0.5, 0.1, rust, 10], [0.1, 0.3, ink, 5], [0.3, 0.62, ivory, 10], [0.62, 1, ivory, 10]],
    pilot: [[-0.5, 0.1, rust, 10], [0.1, 0.5, ink, 5], [0.5, 0.66, ivory, 0], [0.66, 1, rubber, 11]],
    fast: [[-0.5, 0.05, ink, 0], [0.05, 0.4, ivory, 10], [0.4, 0.62, ink, 5], [0.62, 1, ivory, 10]],
    tug: [[-0.5, 0.1, rust, 10], [0.1, 0.2, ivory, 0], [0.2, 0.8, ink, 5], [0.8, 1, rubber, 11]],
  }[kind] ?? [[-0.5, 0.08, rust, 10], [0.08, 0.17, pale ? 0x274a63 : ivory, 0], [0.17, 0.6, main, body], [0.6, 1, main, body]];
  const rows = near ? bands : bands.slice(1).map((b, i) => (i ? b : [-0.5, b[1], rust, 0]));
  const planks = kind === "launch" || kind === "sail" ? teak : /liner|ropax/.test(kind) ? green : deck;
  for (let i = 1; i < profile.length; i++) {
    for (const s of [-1, 1]) {
      for (const [a, b, paint, k] of rows)
        quad(point(i - 1, s, a), point(i, s, a), point(i, s, b), point(i - 1, s, b), paint, k);
      if (!near) continue;
      // Rubbing strake just below the deck edge.
      if (!/liner|ropax|fast/.test(kind)) {
        const q = [[0.82, 0], [0.86, 0.012 * beam], [0.93, 0.012 * beam], [0.97, 0]];
        const cap = (j, [t, o]) => point(j, s, t, Math.min(o, 0.505 * beam - Math.abs(point(j, 1, t)[0])));
        for (let r = 1; r < 4; r++)
          quad(cap(i - 1, q[r - 1]), cap(i, q[r - 1]), cap(i, q[r]), cap(i - 1, q[r]), kind === "sail" ? teak : rubber, 11);
      }
    }
    quad(point(i - 1, -1, 1), point(i - 1, 1, 1), point(i, 1, 1), point(i, -1, 1), planks, family === "yacht" ? 7 : 0);
  }
  for (const i of [0, profile.length - 1])
    for (const [a, b, paint, k] of rows)
      quad(point(i, -1, a), point(i, 1, a), point(i, 1, b), point(i, -1, b), paint, k === 2 ? 0 : k);
  // Follow the deck edge with a bulwark or a rail between two stations.
  const edge = (s, from, to, inset = 0.97) => {
    const path = [];
    for (let i = 0; i < profile.length; i++)
      if (profile[i][0] >= from && profile[i][0] <= to) {
        const p = point(i, s, 1);
        path.push([p[0] * inset, p[1], p[2]]);
      }
    return path;
  };
  function bulwark(to, h, paint, k) {
    if (!near) return;
    for (const s of [-1, 1]) {
      const path = edge(s, -0.49, to, 1);
      for (let j = 1; j < path.length; j++) {
        const [a, b] = [path[j - 1], path[j]], lift = (p) => [p[0], p[1] + h, p[2]];
        quad(a, b, lift(b), lift(a), paint, k);
      }
    }
  }
  const sides = [-1, 1];

  if (kind === "ropax") {
    // Cabins stand flush with the shell: one long white slab with a bridge
    // on its brow, lounges at either end and a funnel aft of the middle.
    house(10, 16, -76, 92, 29.6, ivory, 6, { rake: 1.6, stern: 0.4, roof: green });
    house(16, 19, -72, 84, 29.6, ivory, 6, { rake: 2, stern: 0.6, ends: 1, roof: green });
    // The boat deck: a dark slot amidships, open to the weather.
    house(19, 21.8, -70, 60, 25.6, glass, 1, { rake: 1 });
    house(19, 21.8, -69.8, -44, 29.4, ivory, 1, { rake: 1.6, roof: green });
    house(19, 21.8, 44, 72, 29.4, ivory, 1, { stern: 1, roof: green });
    house(21.8, 24.8, -67, 66, 29.6, ivory, 6, { rake: 2.4, stern: 1.6, roof: 0x8d978f });
    house(24.8, 25.3, -66, -48, 30.5, ivory);
    house(25.3, 27.8, -65, -50, 30, glass, 1, { rake: -1.1, taper: 0.2 });
    house(27.8, 28.4, -67, -49, 30.5, ivory, 0, { roof: 0x9aa39c });
    house(24.8, 27.6, -46, -6, 20, ivory, 1, { rake: 1, stern: 1.6, roof: 0x8d978f });
    // Funnel casing with paired uptakes, and its grille.
    house(24.8, 28.4, 24, 48, 12, ivory, 4, { roof: 0x8d978f });
    house(28.4, 37, 27, 45, 9, ink, 5, { rake: 3.4, stern: -1.4, taper: 0.9, roof: ink });
    house(37, 38.2, 30.8, 46, 7, 0x1a2127, 0, { rake: 0.5, roof: 0x14181b });
    house(33, 34.2, 29.2, 46.6, 8.6, ivory, 0, { rake: 0.4, stern: -0.2 });
    mast(-54, 28.4, 9, 0.24);
    // Side door seams and the stern ramps in the transom.
    for (const s of sides) box(s * 6.4, 1.6, 99.75, 10.4, 6.2, 0.5, steel, 4);
    if (near) {
      for (const s of sides) {
        for (let j = 0; j < 5; j++) rescueBoat(s, 13.45, 19.2, -34 + j * 14.5);
        for (let j = 0; j < 6; j++) strip([s * 14.6, 19, -41 + j * 14.5], [s * 14.6, 21.8, -41 + j * 14.5], 0.3, ivory);
        rail([[s * 14.6, 19, -43], [s * 14.6, 19, 43]], 1.05, 3.2);
        rail([[s * 14.2, 24.8, -5], [s * 14.2, 24.8, 63]], 1.1, 3);
        rail([[s * 14.4, 16, 84], [s * 14.4, 16, 91]], 1.1, 2.4);
        for (let i = 0; i < 3; i++) drum(s * 1.9, 38.1, 34 + i * 4, 0.7, 1.3, 0x20262a);
        drum(s * 6, 28.4, -60, 1.5, 1.9, ivory, 0.7);
        for (const z of [2, 12, 54]) house(24.8, 26.4, z, z + 5, 3, gray, 4, { x: s * 9 });
        for (let j = 0; j < 10; j++) box(s * 14.5, 21.4, -40 + j * 9, 0.5, 0.22, 0.6, lamp, 3);
        drum(s * 4.4, 12, -86, 0.9, 1.2, steel);
        // Mooring openings cut in the bow and quarter.
        for (const z of [-82, 90]) box(s * (z < 0 ? 12.95 : 14.6), z < 0 ? 8.3 : 7.2, z, 0.4, 1.5, 4, 0x14191c);
      }
      lights(14.6, 26.2, -65, 0.5);
      rail([[-14.2, 24.8, 63], [14.2, 24.8, 63]], 1.1, 3);
      rail([[-14.4, 16, 91], [14.4, 16, 91]], 1.1, 2.4);
      rail([[-14.4, 19, 82], [14.4, 19, 82]], 1.1, 2.4);
      mast(-87, 12, 7);
    } else for (const s of sides) box(s * 13.4, 19.6, -5, 2, 2, 66, orange);
  } else if (kind === "liner") {
    house(10, 16, -64, 85, 31, ivory, 6, { rake: 2.2, roof: green });
    // Recessed promenade under the overhanging balcony decks.
    house(16, 19, -58, 80, 26, glass, 1, { rake: 1.4 });
    house(18.75, 19.05, -61, 84.5, 31.4, ivory, 0, { roof: green });
    house(19.05, 28, -59, 72, 31, ivory, 9, { rake: 5.5, stern: 0, ends: 6, roof: green });
    // The bridge spans the full beam and leans over the forward windows.
    house(28, 28.5, -56, -40, 32.4, ivory);
    house(28.5, 30.8, -54, -43, 32, glass, 1, { rake: -1.3 });
    house(30.8, 31.4, -56, -42, 32.4, ivory);
    house(28, 31, -40, 60, 26, glass, 1, { roof: green });
    house(31, 31.45, -42, 63, 28, ivory, 0, { roof: 0x8d978f });
    house(31.45, 34, -34, -8, 18, ivory, 1, { rake: 3, stern: 2, roof: ivory });
    // Raked funnel, its fin and a dark crown.
    house(31.45, 41, 28, 47, 10, ink, 5, { rake: 7, stern: -2, taper: 1, roof: ink });
    house(41, 42.4, 35.2, 49.3, 8.2, 0x1a2127, 0, { rake: 0.9, stern: 0.3, roof: 0x14181b });
    house(36.4, 37.6, 30.8, 49.4, 9.5, ivory, 0, { rake: 1, stern: -0.3 });
    mast(-44, 31.4, 9.5, 0.25);
    if (near) {
      for (const s of sides) {
        for (let j = 0; j < 6; j++) rescueBoat(s, 14.35, 16.35, -38 + j * 17);
        for (let j = 0; j < 9; j++) strip([s * 15.3, 16, -52 + j * 16.5], [s * 15.3, 18.8, -52 + j * 16.5], 0.28, ivory);
        rail([[s * 15.2, 16, -58], [s * 15.2, 16, 84]], 1.05, 3.2);
        rail([[s * 14, 31.45, -8], [s * 14, 31.45, 62.5]], 1.1, 3);
        rail([[s * 15.2, 28, 60], [s * 15.2, 28, 71.6]], 1.1, 2.4);
        for (let i = 0; i < 2; i++) drum(s * 2.2, 42.3, 41 + i * 4, 0.95, 2 - 0.5 * i, 0x20262a);
        drum(s * 7, 31.45, -39, 1.7, 1.2, ivory);
        drum(s * 7, 32.65, -39, 1.7, 1.5, ivory, 0.8);
        for (const z of [2, 10, 18]) house(31.45, 33, z, z + 4, 3, gray, 0, { x: s * 9 });
        for (let j = 0; j < 14; j++) box(s * 15.1, 18.35, -52 + j * 10, 0.5, 0.22, 0.6, lamp, 3);
        drum(s * 5, 13.1, -82, 1, 1.1, steel);
        box(s * 2.7, 2.2, 95 - 0.3, 4.6, 5.6, 0.5, steel, 4);
      }
      lights(15.6, 29.4, -55, 0.5);
      rail([[-15.2, 28, 71.6], [15.2, 28, 71.6]], 1.1, 2.4);
      rail([[-15.2, 19.05, 84], [15.2, 19.05, 84]], 1.1, 2.4);
      rail([[-14, 31.45, 62.5], [14, 31.45, 62.5]], 1.1, 3);
      // A sheltered pool aft of the bar.
      house(31.45, 32.1, 6, 22, 9, ivory, 0, { roof: 0x3f9db0 });
      house(28, 28.5, 62, 69, 12, ivory, 0, { roof: teak, flat: 7 });
      mast(-84, 13, 6);
    } else for (const s of sides) box(s * 14.4, 16.6, 4, 2.2, 2, 88, orange);
  } else if (kind === "cargo" || kind === "tanker") {
    house(9, 10, 46, 62, 19, ivory);
    house(10, 22, 47, 61, 17.5, ivory, 6, { roof: deck });
    house(22, 24.6, 46, 58, 21, glass, 1, { rake: -0.7 });
    house(24.6, 25.1, 44.8, 59, 24.4, ivory);
    house(9, 25.5, 63.5, 71, 6.5, ink, 5, { rake: 0.5, stern: 0.5, x: -4 });
    house(25.5, 27, 64, 70.4, 6, 0x1a2127, 0, { x: -4, roof: 0x14181b });
    mast(50, 25.1, 8);
    bulwark(-0.3, 1.3, ink, 5);
    if (near) {
      mast(-70, 11.4, 8, 0.12);
      lights(11.7, 23.6, 47, 0.45);
      for (const s of sides) {
        rail(edge(s, -0.38, 0.5), 1.1, 3.4);
        rail([[s * 8.7, 22, 47], [s * 8.7, 22, 61]], 1.1, 3);
        drum(s * 4, 10.8, -66, 0.9, 1, steel);
        for (let j = 0; j < 4; j++) box(s * 8.95, 12.8 + j * 3, 54, 0.5, 0.2, 13, gray);
      }
      // Free-fall lifeboat on its ramp over the stern.
      house(12, 14.6, 71, 78, 2.6, orange, 0, { x: 5, rake: 1, stern: 1, taper: 0.5, roof: 0xff9a47 });
      strip([5, 9, 78], [5, 12.4, 70], 0.8, gray);
    }
    if (kind === "cargo") {
      const colors = [0x8e4434, 0x597379, 0x334a60, 0x226568, 0xb05f49, 0x9e9c85, 0x5d6b3f];
      house(9, 10.4, -62, 44, 21, steel, 4, { roof: steel });
      for (let i = 0; i < 8; i++) {
        const z = -55 + 12.6 * i;
        // Neighbouring stacks differ by a tier, as after a port call.
        const n = near ? 8 : 2, w = 20 / n;
        for (let j = 0; j < n; j++) {
          const tiers = 2 + ((i * 3 + (near ? j >> 1 : j * 2) * 5) % 3) - (i === 0 ? 1 : 0);
          for (let t = 0; t < (near ? tiers : 1); t++)
            box((j - (n - 1) / 2) * w, 10.4 + t * 2.6, z, w - 0.08, near ? 2.55 : tiers * 2.6, 12.05, colors[(i * 5 + j * 3 + t * 2) % 7], 4);
        }
      }
    } else {
      for (let i = 0; i < 7; i++) house(9, 9.55, -57 + 14 * i, -46 + 14 * i, 19, rust, 0, { roof: 0x7c3a30 });
      for (const x of [-1.4, 0, 1.4]) box(x, 10, -6, 0.6, 0.6, 104, x ? gray : 0xb9874a);
      house(12.2, 12.5, -58, 44, 1.4, steel);
      if (near) {
        for (const s of sides)
          for (let i = 0; i < 9; i++) drum(6 * s, 9.55, -51 + i * 11, 1.1, 0.8, gray);
        for (let i = 0; i < 12; i++) strip([0, 9, -56 + i * 9], [0, 12.2, -56 + i * 9], 0.35, steel);
        box(0, 10.6, -4, 21, 0.6, 1, gray);
        for (const x of [-6, 6]) {
          drum(x, 9.5, 0, 0.6, 8, orange);
          strip([x, 17.2, 0], [x * 0.7, 18.5, -13], 0.4, orange);
        }
      }
    }
  } else if (kind === "coaster") {
    // Low hull, a long hold under folding covers and the house right aft.
    house(6.4, 8.2, -36, 27, 12.4, steel, 4, { roof: 0x6d5148 });
    for (let i = 0; i < 9; i++) house(8.2, 8.75, -35.6 + i * 7, -29 + i * 7, 12.8, 0x8a5b4a, 0, { roof: i % 2 ? 0x7d5244 : 0x86594a });
    house(6.4, 7.6, 29, 45, 13, ivory);
    house(7.6, 13.6, 30, 43.5, 12, ivory, 8, { roof: deck });
    house(13.6, 16.2, 29.6, 38, 12.6, glass, 1, { rake: -0.7, taper: -0.2 });
    house(16.2, 16.7, 28.6, 39.4, 14, ivory);
    house(13.6, 18, 40, 43.4, 4, ink, 5, { rake: 0.5, taper: 0.3, roof: 0x14181b });
    mast(33, 16.7, 7);
    bulwark(-0.3, 1.2, ink, 5);
    if (near) {
      mast(-43, 7.6, 7, 0.1);
      lights(6.4, 15, 29.4, 0.36);
      for (const s of sides) {
        rail(edge(s, -0.38, 0.5), 1.05, 3);
        rail([[s * 6, 13.6, 38.6], [s * 6, 13.6, 43.4]], 1.05, 2);
        drum(s * 2.6, 7.4, -40, 0.5, 0.9, ink);
      }
      // Travelling gantry for the covers, and the lifeboat ramp.
      for (const s of sides) box(s * 6.7, 6.4, 20, 0.5, 4.4, 1.4, 0xd8a63c);
      box(0, 10.4, 20, 13.9, 0.7, 1.4, 0xd8a63c);
      house(9.6, 11.8, 44, 49, 2.2, orange, 0, { x: 3.4, rake: 0.8, stern: 0.6, taper: 0.4, roof: 0xff9a47 });
    }
  } else if (kind === "boat") {
    // Day passengers: a glazed saloon, open seats above it, wheelhouse ahead.
    house(2.3, 4.7, -8.5, 11.5, 6.5, ivory, 1, { rake: 1, stern: 0.2, taper: 0.1, roof: 0xb8bdb5 });
    house(2.3, 3.05, -8.6, 11.6, 6.6, ivory);
    house(4.55, 4.75, -9, 13.6, 7, ivory, 0, { roof: teak, flat: 7 });
    house(4.75, 7, -7.6, -2.6, 4.6, glass, 1, { rake: 0.5, stern: 0.1, taper: 0.2 });
    house(4.75, 5.5, -7.7, -2.5, 4.7, ivory);
    house(7, 7.2, -8, -2, 5, ivory, 0, { roof: ivory });
    // Canvas over the after half of the upper deck.
    house(7.1, 7.25, 0, 10.5, 5.6, 0xe6e2d6, 0, { taper: 0.2, roof: 0xe9e6da });
    house(4.75, 6.9, 11, 12.4, 1.2, ink, 5, { rake: 0.2, taper: 0.1, x: 1.6, roof: 0x14181b });
    mast(-3.6, 7.2, 3.6);
    if (near) {
      for (const s of sides) {
        rail(edge(s, -0.49, -0.27, 0.95), 0.9, 1.4);
        rail(edge(s, 0.36, 0.5, 0.95), 0.9, 1.3);
        rail([[s * 3.4, 4.75, -1.8], [s * 3.4, 4.75, 13.4]], 1, 1.7);
        for (const z of [0.4, 5.2, 10]) strip([s * 2.7, 4.75, z], [s * 2.7, 7.1, z], 0.06, ivory);
        for (let j = 0; j < 5; j++) box(s * 1.5, 4.75, 1 + j * 1.9, 1.9, 0.45, 0.5, teak, 7);
        for (let j = 0; j < 4; j++) tyre(s, 3.83, 1.35, -3.6 + j * 4, 0.36);
        drum(s * 1.1, 2.7, -13, 0.12, 0.5, ink);
      }
      rail([[-3.4, 4.75, 13.4], [3.4, 4.75, 13.4]], 1, 1.7);
      lights(2.55, 6.4, -6.6, 0.18);
      drum(-1.6, 4.75, 11.7, 0.36, 0.6, orange);
    }
  } else if (kind === "pilot") {
    // A small, heavily fendered workboat with its wheelhouse amidships.
    house(1.7, 2.5, -3.6, 3.4, 3.4, ivory, 0, { rake: 0.5, taper: 0.1, roof: deck });
    house(2.5, 3.8, -3, 2.2, 3.1, glass, 1, { rake: 0.75, stern: 0.3, taper: 0.22 });
    house(3.8, 3.98, -2.6, 2.3, 2.9, orange, 0, { rake: 0.1, taper: 0.1, roof: orange });
    mast(0.8, 3.98, 2.6, 0.18);
    if (near) {
      for (const s of sides) {
        rail(edge(s, -0.49, -0.24, 0.94), 0.75, 1);
        rail([[s * 1.35, 1.9, -5.4], [s * 1.95, 1.9, 3.4]], 0.95, 1.1);
        box(s * 1.1, 4, -2.2, 0.24, 0.2, 0.2, lamp, 3);
        house(1.7, 2.7, 4, 5.2, 0.5, orange, 0, { x: s * 1.1, roof: orange });
      }
      rail([[-1.7, 1.75, 7.6], [1.7, 1.75, 7.6]], 0.8, 1);
      lights(1.6, 3.4, -2, 0.13);
      drum(0, 1.75, 5.6, 0.3, 0.6, ink);
    }
  } else if (kind === "fast") {
    house(3.4, 5.9, -12, 17, 10.6, ivory, 1, { rake: 3.4, stern: 0.6, taper: 0.4, roof: 0xc9cec9 });
    house(3.4, 4, -12.2, 17.1, 10.7, ivory, 0);
    house(5.9, 8, -6, 10, 8.6, ivory, 1, { rake: 2.6, stern: 1, taper: 0.4, roof: 0xc9cec9 });
    house(8, 9.8, -3.2, 1.6, 6, glass, 1, { rake: 1, stern: 0.2, taper: 0.3 });
    house(9.8, 10, -2.6, 2, 5.8, ivory, 0, { roof: ivory });
    mast(1, 10, 3.4);
    for (const s of sides) house(5.9, 8.6, 11.4, 14.4, 1.4, ink, 5, { x: s * 3.4, rake: 0.8, taper: 0.1, roof: 0x14181b });
    if (near) {
      for (const s of sides) {
        rail(edge(s, -0.49, -0.3, 0.95), 0.9, 1.6);
        rail([[s * 4.6, 5.9, 10.4], [s * 4.6, 5.9, 16.2]], 1, 1.5);
        for (const z of [-6, 12]) box(s * 5.15, 2.4, z, 0.4, 0.5, 3, rubber, 11);
      }
      rail([[-4.6, 5.9, 16.2], [4.6, 5.9, 16.2]], 1, 1.5);
      lights(3, 9.2, -2.2, 0.2);
    }
  } else if (kind === "tug") {
    house(2.4, 5, -8.6, 4.4, 7.2, ivory, 12, { rake: 0.4, roof: deck });
    house(5, 5.9, -7.2, -0.6, 5, ivory, 0);
    // Tall panes on every side, leaning out over the working deck.
    house(5.9, 7.7, -7.4, -0.8, 5, glass, 1, { rake: -0.6, stern: -0.5, taper: -0.4 });
    house(7.7, 7.98, -8.6, 0.3, 6.6, ivory, 0, { roof: 0xc9cdc6 });
    mast(-2.6, 7.98, 5.6, 0.17);
    for (const s of sides) {
      house(5, 8.8, 1.3, 3.3, 1.1, ink, 5, { x: s * 2.35, rake: 0.3, stern: 0.1, roof: ink });
      house(8.8, 9.3, 1.6, 3.2, 1, 0x1a2127, 0, { x: s * 2.35, roof: 0x14181b });
    }
    bulwark(-0.18, 0.75, ink, 5);
    if (near) {
      for (const s of sides) {
        for (let j = 0; j < 7; j++) tyre(s, 5.39, 1.5, -4.6 + j * 2.15, 0.5);
        rail([[s * 3.4, 5, 0.4], [s * 3.4, 5, 4.2]], 0.95, 1.2);
        rail(edge(s, 0, 0.42), 0.8, 1.5);
        drum(s * 0.75, 2, 11.4, 0.2, 1.1, ink);
        drum(s * 2.2, 3.7, -11.4, 0.22, 0.8, ink);
        box(s * 2.7, 8.1, -7.6, 0.4, 0.4, 0.3, lamp, 3);
      }
      rail([[-3.4, 5, 4.2], [3.4, 5, 4.2]], 0.95, 1.2);
      // Towing winch, its drum across the deck, and the gob bar.
      box(0, 2.1, 6.8, 3.4, 0.5, 2, steel);
      for (const x of [-1.5, 1.5]) box(x, 2.5, 6.8, 0.3, 1.4, 1.6, 0xd8a63c);
      house(2.75, 3.7, 6.3, 7.3, 2.7, 0x54483a, 11, { taper: 0, rake: 0.2, stern: 0.2, roof: 0x54483a });
      box(0, 2.55, 11.4, 2.6, 0.22, 0.24, ink);
      lights(3.15, 6.7, -7.4, 0.24);
      drum(-2.9, 5, 2.6, 0.34, 0.95, orange);
    }
  } else if (kind === "utility") {
    house(5.8, 7, -24, 15, 13, ivory);
    house(7, 10, -23.4, 14, 13, ivory, 6, { rake: 0.8, roof: deck });
    house(10, 10.6, -22, 0, 10.5, ivory);
    house(10.6, 12.9, -22.4, -9, 13.4, glass, 1, { rake: -0.9, taper: -0.3 });
    house(12.9, 13.4, -24, -8, 15.4, ivory);
    house(10, 16.4, 2, 9, 5, ink, 5, { rake: 1.4, taper: 0.4, roof: ink });
    house(16.4, 17.2, 3.6, 8.8, 4, 0x1a2127, 0, { roof: 0x14181b });
    mast(-13, 13.4, 9);
    bulwark(-0.3, 1.1, ink, 5);
    if (near) {
      for (const s of sides) {
        rail(edge(s, -0.3, 0.5), 1.05, 2.4);
        rail([[s * 6.2, 10, 1], [s * 6.2, 10, 13.6]], 1.05, 2);
        drum(s * 3.2, 6.2, -31, 0.4, 1.1, ink);
      }
      rail([[-6.2, 10, 13.6], [6.2, 10, 13.6]], 1.05, 2);
      lights(7.2, 12, -22, 0.36);
      // Deck crane folded over the stores hatch, and a workboat.
      drum(0, 5.8, 19, 0.9, 4.4, 0xd8a63c);
      strip([0, 10, 19], [0, 8.6, 32], 0.5, 0xd8a63c);
      house(5.8, 6.5, 22, 31, 7, steel);
      house(10.4, 11.7, 10, 13.4, 2, orange, 0, { x: 4, rake: 0.8, taper: 0.4, roof: 0xff9a47 });
    }
  } else if (kind === "cabin") {
    // The common small motor boat: a low cabin, a screen and an open well.
    house(1.1, 1.75, -2.9, 0.4, 1.9, ivory, 0, { rake: 1.1, taper: 0.25, roof: 0xe6e4da });
    house(1.7, 2.45, -1.5, 0.5, 1.7, glass, 1, { rake: 0.7, stern: 0.1, taper: 0.2 });
    house(2.45, 2.55, -0.9, 0.7, 1.5, ivory, 0, { roof: ivory });
    house(1.05, 1.3, 1, 3.6, 2, 0x4a5358, 0, { roof: 0x5c5347 });
    house(0.7, 1.75, 4.1, 4.5, 0.5, 0x22272b, 0, { rake: 0.05, roof: 0x22272b });
    if (near) for (const s of sides) {
      rail(edge(s, -0.49, -0.2, 0.9), 0.5, 1);
      drum(s * 1.36, 0.5, 1.4, 0.1, 0.5, 0xf3f3ee);
    }
  } else if (kind === "covered") {
    // Laid up under a tarpaulin over a ridge pole.
    const ridge = [[-4.2, 1.5], [-2.6, 2.15], [3, 2.3], [4.45, 1.95]], w = [0.35, 1.25, 1.42, 1.1];
    for (let i = 1; i < 4; i++) for (const s of sides) {
      const [a, b] = [ridge[i - 1], ridge[i]];
      quad([s * w[i - 1], 1.02, a[0]], [s * w[i], 1.02, b[0]], [0, b[1], b[0]], [0, a[1], a[0]], ink, 5);
    }
    triangle([-1.1, 1.02, 4.45], [1.1, 1.02, 4.45], [0, 1.95, 4.45], ink, 5);
  } else if (kind === "launch") {
    house(1.78, 3.35, -6.6, 7.6, 4.9, ivory, 8, { rake: 1.1, taper: 0.16, roof: 0xd9dad2 });
    house(3.35, 4.75, -5.4, 0.6, 4.3, glass, 1, { rake: 1.25, stern: 0.1, taper: 0.22 });
    house(4.75, 4.93, -4.7, 1.3, 4.5, ivory, 0, { rake: 0.3, taper: 0.1, roof: ivory });
    // Arch for the aerials, swept aft.
    for (const s of sides) strip([s * 1.75, 4.9, 0.6], [s * 1.35, 6.3, 1.7], 0.16, ivory);
    box(0, 6.25, 1.8, 2.9, 0.16, 0.42, ivory);
    mast(1.8, 6.4, 2.6);
    if (near) {
      for (const s of sides) {
        rail(edge(s, -0.49, -0.2, 0.95), 0.75, 1.3);
        rail(edge(s, 0, 0.5, 0.95), 0.75, 1.5);
        for (let j = 0; j < 4; j++) {
          drum(s * 3.43, 0.55, -2 + j * 3, 0.14, 0.85, j % 2 ? 0xf3f3ee : 0x29425c);
          strip([s * 3.43, 1.35, -2 + j * 3], [s * 3.32, 1.85, -2 + j * 3], 0.03, ivory);
        }
        drum(s * 1, 2.05, -11, 0.1, 0.45, ink);
        box(s * 1.6, 4.95, -4.2, 0.24, 0.2, 0.16, lamp, 3);
      }
      rail([[-2.3, 1.95, 13.7], [2.3, 1.95, 13.7]], 0.75, 1.2);
      for (const x of [-0.8, 0.8]) house(1.8, 2.25, 9.4, 11.6, 1.1, teak, 7, { x, roof: 0x31506b });
      drum(0, 3.35, 5, 0.42, 0.55, ivory);
      drum(1.1, 6.4, 1.8, 0.3, 0.42, ivory, 0.12);
      box(-0.9, 6.42, 1.7, 1.15, 0.12, 0.16, 0xf6f6f2);
      lights(2.2, 4.1, -4.5, 0.17);
    }
  } else {
    house(1.5, 2.25, -6.4, 3.6, 3.1, ivory, 1, { rake: 1.6, stern: 0.1, taper: 0.3, roof: ivory });
    // Pole mast, boom under its folded sail, and standing rigging.
    const step = -2.2, head = 24;
    house(1.5, head, step - 0.13, step + 0.13, 0.2, 0xdfe3e2, 0, { taper: 0.03, rake: 0.04, stern: 0.04 });
    house(3.35, 3.55, step, 6.6, 0.18, 0xdfe3e2);
    house(3.55, 4.2, step + 0.2, 6.3, 0.46, 0xe9e4d2, 0, { taper: 0.17, rake: 0.1, stern: 1.6, roof: 0xe9e4d2 });
    strip([0, 2.1, -12.6], [0, head - 1, step], 0.1, 0x3b5b76);
    box(0, head, step, 0.14, 0.2, 0.14, lamp, 3);
    if (near) {
      for (const s of sides) {
        strip([s * 2.8, 1.5, step + 0.5], [s * 1.05, 12.6, step], 0.018, gray);
        strip([s * 1.05, 12.6, step], [0, head - 0.4, step], 0.018, gray);
        strip([0, 12.6, step], [s * 1.05, 12.6, step], 0.05, 0xdfe3e2);
        rail(edge(s, -0.49, 0.5, 0.95), 0.6, 2);
        drum(s * 1.5, 1.55, 6.2, 0.12, 0.25, 0xcfd4d3);
      }
      strip([0, 1.6, 12.8], [0, head - 0.2, step], 0.018, gray);
      house(1.52, 1.8, 4, 10.6, 2.9, teak, 7, { roof: 0x2b3438 });
      house(1.7, 2.6, 8.6, 8.8, 0.3, ivory);
      drum(0, 2.2, 8.4, 0.5, 0.05, 0xb9c1c0);
      strip([0, 1.6, 12.8], [0, 3.4, 12.95], 0.04, ivory);
      lights(0.5, 2.3, -12, 0.14);
    }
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
