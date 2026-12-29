import { geometryStream } from "./geometry-stream.js";
import { kit } from "../domain/street-kit.js";
import { surface } from "./kit-surfaces.js";
import { yardMakers } from "./yard-models.js";
export { surface };

// Templates in local metres: +X follows the kerb, +Z points away from it.
// Rows hold position, normal, colour, role and texture coordinates.
export function sketch() {
  const points = geometryStream(Float32Array), corners = [];
  const m = {
    tint: [0.2, 0.2, 0.2],
    role: surface.paint,
    use(tint, role = surface.paint) {
      m.tint = tint;
      m.role = role;
      return m;
    },
    vertex(p, n, u = 0, v = 0, shade = 1) {
      const at = points.length, data = points.append(12);
      for (let i = 0; i < 3; i++) {
        data[at + i] = p[i];
        data[at + 3 + i] = n[i];
        data[at + 6 + i] = m.tint[i] * shade;
      }
      data[at + 9] = m.role;
      data[at + 10] = u;
      data[at + 11] = v;
      return at / 12;
    },
    quad(a, b, c, d, n, shade = 1) {
      const i = m.vertex(a, n, 0, 0, shade);
      m.vertex(b, n, 1, 0, shade);
      m.vertex(c, n, 1, 1, shade);
      m.vertex(d, n, 0, 1, shade);
      corners.push(i, i + 1, i + 2, i, i + 2, i + 3);
    },
    link(...list) {
      corners.push(...list);
    },
    // Upright block, optionally leaning about X.
    box(x, y, z, w, h, d, lean = 0, sides = 63) {
      const c = Math.cos(lean), s = Math.sin(lean);
      const at = (a, b, e) => [x + (a * w) / 2, y + (b * h * c - e * d * s) / 2, z + (b * h * s + e * d * c) / 2];
      const dir = (a, b, e) => [a, b * c - e * s, b * s + e * c];
      const face = (bit, n, ...p) => {
        if (sides & bit) m.quad(...p.map((v) => at(...v)), dir(...n));
      };
      face(1, [0, 0, 1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]);
      face(2, [0, 0, -1], [1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]);
      face(4, [1, 0, 0], [1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]);
      face(8, [-1, 0, 0], [-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]);
      face(16, [0, 1, 0], [-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]);
      face(32, [0, -1, 0], [-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]);
    },
    // Turned shape. Repeat a height to keep a hard edge.
    turn(x, z, rows, count, sx = 1, sz = 1) {
      const base = points.length / 12;
      for (let j = 0; j < rows.length; j++) {
        const [y, r, shade = 1] = rows[j];
        const [y0, r0] = rows[Math.max(0, j - 1)], [y1, r1] = rows[Math.min(rows.length - 1, j + 1)];
        let ny = r0 - r1, nr = y1 - y0;
        const k = Math.hypot(ny, nr) || 1;
        ny /= k;
        nr /= k;
        for (let i = 0; i <= count; i++) {
          const a = (i * 2 * Math.PI) / count, c = Math.cos(a), s = Math.sin(a);
          m.vertex([x + r * c * sx, y, z + r * s * sz], [c * nr, ny, s * nr], i / count, j / (rows.length - 1), shade);
          if (j && i) {
            const q = base + j * (count + 1) + i;
            corners.push(q, q - 1, q - count - 2, q, q - count - 2, q - count - 1);
          }
        }
      }
    },
    // Bent bar through a polyline.
    bar(path, r, count = 5) {
      const base = points.length / 12;
      for (let j = 0; j < path.length; j++) {
        const a = path[Math.max(0, j - 1)], b = path[Math.min(path.length - 1, j + 1)];
        let d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const k = Math.hypot(...d) || 1;
        d = d.map((v) => v / k);
        const up = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
        const u = cross(d, up), v = cross(u, d);
        for (let i = 0; i <= count; i++) {
          const t = (i * 2 * Math.PI) / count, c = Math.cos(t), s = Math.sin(t);
          const n = [0, 1, 2].map((e) => u[e] * c + v[e] * s);
          m.vertex(path[j].map((p, e) => p + r * n[e]), n);
          if (j && i) {
            const q = base + j * (count + 1) + i;
            corners.push(q, q - 1, q - count - 2, q, q - count - 2, q - count - 1);
          }
        }
      }
    },
    // Flat strip in the YZ plane, for thin parts seen from afar.
    ribbon(path, w) {
      const base = points.length / 12;
      path.forEach((p, j) => {
        const a = path[Math.max(0, j - 1)], b = path[Math.min(path.length - 1, j + 1)];
        const k = Math.hypot(b[1] - a[1], b[2] - a[2]) || 1, y = (w * (b[2] - a[2])) / k, z = (w * (a[1] - b[1])) / k;
        m.vertex([p[0], p[1] + y, p[2] + z], [1, 0, 0]);
        m.vertex([p[0], p[1] - y, p[2] - z], [1, 0, 0]);
        const q = base + 2 * j;
        if (j) corners.push(q - 2, q - 1, q, q, q - 1, q + 1);
      });
    },
    done() {
      return { points: points.finish(), corners: new Uint16Array(corners), count: points.length / 12 };
    },
  };
  return m;
}
function cross(a, b) {
  const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const k = Math.hypot(...c) || 1;
  return c.map((v) => v / k);
}
const normalized = (v) => v.map((q) => q / Math.hypot(...v));
const arc = (n, make) => Array.from({ length: n + 1 }, (_, i) => make(i / n));
const random = (seed) => {
  let s = seed * 7919 + 17;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

const iron = [0.105, 0.125, 0.125], graphite = [0.2, 0.215, 0.22], steel = [0.56, 0.59, 0.6];
const oak = [0.56, 0.37, 0.21], granite = [0.5, 0.48, 0.455];

// The look of a bench: one for a seat without a back, two for stone and four for
// metal instead of wood. Sixteen lays autumn leaves under it.
function bench(m, v, fine) {
  if (v >> 4 && fine) drifted(m);
  const open = v & 1, kind = v >> 1 & 3;
  if (kind === 1) {
    m.use(granite, surface.stone).box(0, 0.4, 0, 1.8, 0.12, 0.46);
    for (const x of [-0.6, 0.6]) m.box(x, 0.17, 0, 0.26, 0.34, 0.36);
    if (!open) m.box(0, 0.65, -0.2, 1.8, 0.38, 0.1, -0.1);
    return;
  }
  const slat = kind === 2 ? [steel.map((c) => 0.7 * c), surface.metal] : [oak, surface.wood];
  if (!fine) {
    m.use(...slat).box(0, 0.44, 0.03, 1.8, 0.05, 0.4);
    if (!open) m.box(0, 0.7, -0.24, 1.8, 0.28, 0.04, -0.2, 3);
    m.use(iron).box(0, 0.21, -0.02, 1.4, 0.42, 0.05, 0, 3);
    return;
  }
  m.use(...slat);
  for (let i = 0; i < 4; i++) m.box(0, 0.445 - 0.012 * Math.sin((i * Math.PI) / 3), 0.2 - i * 0.108, 1.82, 0.034, 0.09);
  if (!open) for (let i = 0; i < 3; i++) m.box(0, 0.57 + i * 0.118, -0.225 - i * 0.03, 1.82, 0.092, 0.03, -0.24);
  m.use(iron, surface.metal);
  for (const x of [-0.72, 0.72]) {
    if (open) {
      m.bar([[x, 0.02, 0.24], [x, 0.41, 0.2], [x, 0.41, -0.13], [x, 0.02, -0.17]], 0.023);
      continue;
    }
    m.bar([[x, 0.02, 0.25], [x, 0.3, 0.19], [x, 0.42, 0.2], [x, 0.415, -0.17], [x, 0.6, -0.25], [x, 0.85, -0.315]], 0.021);
    m.bar([[x, 0.02, -0.3], [x, 0.3, -0.12], [x, 0.41, -0.05]], 0.021);
    m.bar([[x, 0.42, 0.2], [x, 0.61, 0.2], [x, 0.65, 0.12], [x, 0.64, -0.24]], 0.017);
  }
}
function bin(m, v, fine) {
  const body = v % 3 ? [0.135, 0.2, 0.175] : graphite;
  m.use(body);
  if (!fine) return m.turn(0, 0, [[0.05, 0.19], [0.92, 0.24], [1.02, 0]], 5);
  m.turn(0, 0, [[0, 0.17, 0.5], [0.05, 0.17, 0.6], [0.05, 0.205, 0.7], [0.74, 0.235], [0.76, 0.247], [0.79, 0.247], [0.8, 0.235]], 14);
  m.use([0.03, 0.033, 0.035]).turn(0, 0, [[0.8, 0.21], [0.9, 0.21]], 14);
  for (const a of [0.6, 2.1, 3.7, 5.3]) m.use(body).box(0.22 * Math.cos(a), 0.86, 0.22 * Math.sin(a), 0.035, 0.16, 0.035);
  m.use(steel, surface.metal).turn(0, 0, [[0.9, 0.245], [0.925, 0.25], [0.985, 0.2], [1.02, 0.1], [1.03, 0]], 14);
  m.use([0.93, 0.8, 0.25]).turn(0, 0, [[0.62, 0.2325], [0.68, 0.2355]], 14);
}
function bicycle(m, x, z, turn, tint, fine) {
  const wheel = 0.335;
  const at = (y, along, across = 0) => [x + across, y, z + turn * along];
  m.use([0.045, 0.045, 0.05]);
  for (const c of [-0.5, 0.52]) {
    const round = arc(fine ? 14 : 6, (t) => at(wheel + wheel * Math.sin(t * 2 * Math.PI), c + wheel * Math.cos(t * 2 * Math.PI)));
    if (!fine) {
      m.ribbon(round, 0.026);
      continue;
    }
    m.bar(round, 0.02, 3);
    m.use([0.6, 0.62, 0.64], surface.metal);
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3 + 0.3, s = 0.31 * Math.sin(a), k = 0.31 * Math.cos(a);
      m.bar([at(wheel - s, c - k), at(wheel + s, c + k)], 0.005, 3);
    }
    m.use([0.045, 0.045, 0.05]);
  }
  m.use(tint);
  const crank = at(0.29, -0.06), seat = at(0.76, -0.21), head = at(0.79, 0.33), rear = at(wheel, -0.5), front = at(wheel, 0.52);
  const tubes = [[crank, seat], [crank, at(0.7, 0.345)], [at(0.72, -0.19), at(0.77, 0.33)], [rear, crank], [rear, at(0.7, -0.19)], [front, head]];
  if (!fine) {
    for (const path of tubes) m.ribbon(path, 0.022);
    return m.ribbon([at(0.89, -0.4), at(0.89, -0.15)], 0.03);
  }
  for (const path of tubes) m.bar(path, 0.016, 5);
  m.use([0.06, 0.055, 0.05]).box(x, 0.9, z + turn * -0.27, 0.14, 0.05, 0.25);
  m.bar([seat, at(0.89, -0.25)], 0.012, 3);
  m.use(steel, surface.metal).bar([head, at(0.99, 0.29)], 0.013, 3);
  m.bar([at(1, 0.16, -0.27), at(1.01, 0.28, -0.15), at(1.01, 0.28, 0.15), at(1, 0.16, 0.27)], 0.012, 3);
}
function rack(m, v, fine) {
  m.use(steel, surface.metal);
  for (const x of [-0.78, 0, 0.78])
    if (!fine) m.ribbon([[x, 0, -0.38], [x, 0.76, -0.36], [x, 0.76, 0.36], [x, 0, 0.38]], 0.026);
    else m.bar([[x, 0, -0.38], [x, 0.62, -0.38], [x, 0.74, -0.33], [x, 0.79, -0.22], [x, 0.79, 0.22],
      [x, 0.74, 0.33], [x, 0.62, 0.38], [x, 0, 0.38]], 0.024, 6);
  const paints = [[0.62, 0.12, 0.09], [0.1, 0.22, 0.38], [0.09, 0.1, 0.11], [0.78, 0.79, 0.76], [0.16, 0.36, 0.27], [0.87, 0.62, 0.13]];
  [-0.86, -0.08, 0.7].forEach((x, i) => {
    if ((v * 5 + i * 3) % 7 < 4) bicycle(m, x, (v % 2 ? 0.04 : -0.05) * (i - 1), (v + i) % 2 ? 1 : -1, paints[(v + 2 * i) % 6], fine);
  });
}
function bollard(m, v, fine) {
  m.use(iron, surface.metal);
  if (!fine) return m.turn(0, 0, [[0, 0.07], [0.85, 0.055], [0.93, 0]], 5);
  m.turn(0, 0, [[0, 0.095], [0.07, 0.092], [0.1, 0.066], [0.7, 0.054], [0.72, 0.07], [0.76, 0.07], [0.78, 0.054], [0.84, 0.058], [0.9, 0.045], [0.93, 0]], 12);
  m.use([0.9, 0.9, 0.86]).turn(0, 0, [[0.6, 0.0575], [0.67, 0.0565]], 12);
}
// How far a planter has come, from the season (domain/season.js). Nobody
// publishes what the city plants, so in winter it holds earth and cut stalks.
export const growthAt = ([leaves]) => leaves < 0.15 ? 0 : leaves < 0.7 ? 1 : 2;
// Tables and parasols come out with the leaves and go in with them, or with
// the first snow that lies.
// So do the trampolines.
export const standsOut = (kind, growth, snowy) => kind !== kit.terrace && kind !== kit.trampoline || (growth > 0 && !snowy);
// Leaves that the wind has pushed under a seat: thick behind the front legs, a
// few on the open ground before them.
function drifted(m) {
  const next = random(41);
  for (let i = 0; i < 32; i++) {
    const x = 1.9 * next() - 0.95, z = i < 25 ? 0.42 * next() * next() - 0.3 : 0.1 + 0.45 * next();
    const a = 6.283 * next(), long = 0.045 + 0.02 * next(), c = Math.cos(a), s = Math.sin(a), y = 0.014 + 0.018 * next();
    const at = (u, w, up) => [x + long * (u * c - w * s), y + up, z + long * (u * s + w * c)];
    m.use([[0.84, 0.63, 0.16], [0.72, 0.50, 0.15], [0.52, 0.35, 0.18]][i % 3], surface.leaf);
    m.quad(at(-1, 0, 0), at(0, 0.6, 0.008), at(1.1, 0, 0.004), at(0, -0.6, 0), [0, 1, 0]);
  }
}
// While the trees let go of them, and until they are swept up.
export const leavesLie = ([leaves, turned]) => turned > 0.5 && leaves > 0.01 && leaves < 0.95;
function planter(m, look, fine) {
  const v = look & 15, growth = look >> 4;
  const next = random(v + 3);
  const tub = [[0.44, 0.26, 0.17], [0.55, 0.54, 0.515], [0.23, 0.245, 0.25]][v % 3];
  m.use(tub, v % 3 === 1 ? surface.stone : surface.paint).box(0, 0.3, 0, 1.5, 0.52, 0.62, 0, 15);
  if (fine) {
    m.box(0, 0.57, 0.3, 1.56, 0.06, 0.05, 0, 51);
    m.box(0, 0.57, -0.3, 1.56, 0.06, 0.05, 0, 51);
    m.box(0.755, 0.57, 0, 0.05, 0.06, 0.64);
    m.box(-0.755, 0.57, 0, 0.05, 0.06, 0.64);
    m.use([0.05, 0.05, 0.05]).box(0, 0.03, 0, 1.36, 0.06, 0.5, 0, 15);
  }
  m.use([0.13, 0.09, 0.06]);
  if (growth || !fine) m.box(0, 0.5, 0, 1.48, 0.06, 0.6, 0, 16);
  else {
    // Heaped earth that has sunk along the rim, with clods in it.
    const across = 14, deep = 6, height = [];
    for (let j = 0; j <= deep; j++)
      for (let i = 0; i <= across; i++) {
        const rim = Math.min(i, across - i, 2 * j, 2 * (deep - j)) / 3;
        height.push(0.5 + 0.055 * Math.min(1, rim) + 0.035 * next() * Math.min(1, rim));
      }
    const at = (i, j) => height[Math.min(deep, Math.max(0, j)) * (across + 1) + Math.min(across, Math.max(0, i))];
    const first = [];
    for (let j = 0; j <= deep; j++)
      for (let i = 0; i <= across; i++)
        first.push(m.vertex([(i / across - 0.5) * 1.48, at(i, j), (j / deep - 0.5) * 0.6],
          normalized([at(i - 1, j) - at(i + 1, j), 0.2, at(i, j - 1) - at(i, j + 1)]), 0, 0, 0.8 + 0.5 * next()));
    for (let j = 0; j < deep; j++)
      for (let i = 0; i < across; i++) {
        const q = first[j * (across + 1) + i], r = q + across + 1;
        m.link(q, r, q + 1, q + 1, r, r + 1);
      }
    for (let i = 0; i < 26; i++) {
      const x = (next() - 0.5) * 1.3, z = (next() - 0.5) * 0.42, h = 0.05 + 0.09 * next(), a = next() * 6.283, lean = 0.3 * h;
      const straw = 0.7 + 0.5 * next();
      m.use([0.34 * straw, 0.27 * straw, 0.17 * straw]).bar([[x, 0.52, z], [x + lean * Math.cos(a), 0.54 + h, z + lean * Math.sin(a)]], 0.0045, 3);
    }
  }
  if (!growth) return;
  // Loose leaf blades instead of alpha cards keep the whole kit opaque.
  const blooms = [[0.86, 0.2, 0.2], [0.93, 0.72, 0.2], [0.72, 0.42, 0.72], [0.94, 0.92, 0.86]][(v >> 1) % 4];
  const count = fine ? 72 : 11;
  for (let i = 0; i < count; i++) {
    const x = (next() - 0.5) * 1.36, z = (next() - 0.5) * 0.46, a = next() * 6.283;
    const mound = 1 - 0.5 * Math.abs(x) / 0.7;
    const h = (0.2 + 0.34 * next()) * mound * (fine ? 1 : 1.2), w = fine ? 0.042 + 0.045 * next() : 0.21;
    const spread = 0.1 + 0.2 * next();
    const c = Math.cos(a), s = Math.sin(a);
    const green = 0.55 + 0.45 * next();
    m.use([0.22 * green + 0.04, 0.42 * green, 0.15 * green], surface.leaf);
    const y = 0.51 + (fine ? 0.24 * next() * mound : 0);
    const tip = [x + spread * c, y + h, z + spread * s];
    const n = cross([-s, 0, c], [spread * c, h, spread * s]).map((q, e) => (e === 1 ? Math.abs(q) + 0.5 : q));
    const p = m.vertex([x - s * w, y, z + c * w], n, 0, 0, 0.45);
    m.vertex([x + s * w, y, z - c * w], n, 0, 0, 0.45);
    m.vertex([x + spread * c * 0.62 + s * w * 1.1, y + h * 0.72, z + spread * s * 0.62 - c * w * 1.1], n);
    m.vertex(tip, n, 0, 0, 1.2);
    m.vertex([x + spread * c * 0.62 - s * w * 1.1, y + h * 0.72, z + spread * s * 0.62 + c * w * 1.1], n);
    m.link(p, p + 1, p + 2, p, p + 2, p + 4, p + 4, p + 2, p + 3);
    if (i % 4 || growth < 2) continue;
    m.use(blooms, surface.leaf);
    if (!fine) {
      const [u, h1, w1] = tip;
      m.quad([u - 0.08, h1 - 0.03, w1], [u, h1 - 0.03, w1 + 0.08], [u + 0.08, h1 + 0.05, w1], [u, h1 + 0.05, w1 - 0.08], [0, 1, 0]);
      continue;
    }
    const r = 0.032 + 0.02 * next();
    m.turn(tip[0], tip[2], [[tip[1] - 0.01, 0.2 * r, 0.6], [tip[1] + 0.6 * r, r], [tip[1] + 0.9 * r, 0]], 4);
  }
}
function column(m, v, fine) {
  const n = fine ? 28 : 10;
  m.use(granite, surface.stone).turn(0, 0, [[0, 0.68], [0.24, 0.68], [0.24, 0.66], [0.27, 0.62]], n);
  m.use(iron, surface.metal).turn(0, 0, [[0.27, 0.625], [0.42, 0.625], [0.46, 0.605]], n);
  m.use([1, 1, 1], surface.poster).turn(0, 0, [[0.46, 0.6], [2.74, 0.6]], n);
  m.use(iron, surface.metal).turn(0, 0, [[2.74, 0.61], [2.8, 0.66], [2.88, 0.72], [2.93, 0.73], [2.97, 0.7], [3.13, 0.5], [3.27, 0.22], [3.33, 0.1], [3.42, 0.09], [3.5, 0.055], [3.56, 0]], n);
  m.use([1, 0.87, 0.64], surface.light).turn(0, 0, [[2.735, 0.64], [2.745, 0.7]], n);
}
function nameplate(m, v, fine) {
  if (v < 2) m.use(graphite, surface.metal).turn(0, 0, fine ? [[0, 0.045], [0.12, 0.045], [0.14, 0.034], [3.02, 0.03], [3.05, 0]] : [[0, 0.035], [3.02, 0.03]], fine ? 8 : 4);
  const y = v % 2 ? 2.86 : 2.5;
  m.use([0.86, 0.88, 0.88], surface.metal).box(0.6, y, 0, 1.12, 0.31, 0.022, 0, 60);
  m.use([0.03, 0.17, 0.42], surface.name);
  m.quad([0.04, y - 0.155, 0.012], [1.16, y - 0.155, 0.012], [1.16, y + 0.155, 0.012], [0.04, y + 0.155, 0.012], [0, 0, 1]);
  m.quad([1.16, y - 0.155, -0.012], [0.04, y - 0.155, -0.012], [0.04, y + 0.155, -0.012], [1.16, y + 0.155, -0.012], [0, 0, -1]);
}
function cabinet(m, v, fine) {
  const tint = [[0.45, 0.49, 0.46], [0.36, 0.38, 0.39], [0.25, 0.34, 0.3]][v % 3];
  const wide = v % 2 ? 1.02 : 0.72;
  m.use(granite, surface.stone).box(0, 0.06, 0, wide + 0.05, 0.13, 0.42, 0, 15);
  m.use(tint).box(0, 0.72, 0, wide, 1.2, 0.37, 0, 15);
  m.box(0, 1.35, 0, wide + 0.07, 0.07, 0.45, 0.05);
  if (v % 4 === 1) {
    m.use([1, 1, 1], surface.poster);
    m.quad([-0.46, 0.2, 0.19], [0.46, 0.2, 0.19], [0.46, 1.27, 0.19], [-0.46, 1.27, 0.19], [0, 0, 1]);
  } else if (fine) {
    m.use(tint.map((q) => q * 0.45));
    for (const x of v % 2 ? [0, -wide / 2 + 0.04, wide / 2 - 0.04] : [-wide / 2 + 0.04, wide / 2 - 0.04]) m.box(x, 0.72, 0.186, 0.012, 1.08, 0.004, 0, 1);
    for (let i = 0; i < 6; i++) m.box(-wide / 4, 1.05 + i * 0.03, 0.187, 0.24, 0.011, 0.005, 0, 1);
    m.use(steel, surface.metal).box(0.06, 0.78, 0.2, 0.025, 0.12, 0.03);
    m.use([0.94, 0.78, 0.13]).box(wide / 4, 1.12, 0.188, 0.1, 0.09, 0.005, 0, 1);
  }
}
function terrace(m, v, fine) {
  const cloth = [[0.9, 0.86, 0.74], [0.62, 0.17, 0.14], [0.16, 0.31, 0.26], [0.86, 0.6, 0.22]][(v >> 2) % 4];
  const n = 8, r = 1.42;
  // Pitched panels with a hanging valance, and the lit underside.
  m.use(cloth, surface.cloth);
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) * 2 * Math.PI) / n, b = ((i + 1.5) * 2 * Math.PI) / n, mid = (a + b) / 2;
    const p = (t, q, y) => [q * Math.cos(t), y, q * Math.sin(t)];
    const stripe = v % 3 && i % 2 ? 1.12 : 1;
    const top = m.vertex([0, 2.78, 0], [0.42 * Math.cos(mid), 0.9, 0.42 * Math.sin(mid)], 0, 0, stripe);
    m.vertex(p(a, r, 2.3), [0.42 * Math.cos(a), 0.9, 0.42 * Math.sin(a)], 0, 1, stripe * 0.94);
    m.vertex(p(b, r, 2.3), [0.42 * Math.cos(b), 0.9, 0.42 * Math.sin(b)], 1, 1, stripe * 0.94);
    m.link(top, top + 2, top + 1);
    const out = [Math.cos(mid), 0, Math.sin(mid)];
    m.quad(p(b, r, 2.15), p(a, r, 2.15), p(a, r, 2.3), p(b, r, 2.3), out, stripe * 0.9);
  }
  m.use([0.72, 0.68, 0.6], fine ? surface.wood : surface.paint).turn(0, 0, [[0.05, 0.026], [2.9, 0.024], [2.94, 0]], fine ? 8 : 4);
  if (fine) m.use(granite, surface.stone).turn(0, 0, [[0, 0.27], [0.07, 0.27], [0.09, 0.25], [0.1, 0]], 12);
  m.use([0.34, 0.24, 0.16], surface.wood).turn(0, 0, [[0.7, 0.36, 0.5], [0.735, 0.38], [0.74, 0.37], [0.742, 0]], fine ? 18 : 6);
  if (fine) {
    m.use([1, 0.78, 0.45], surface.light).turn(0.15, 0.13, [[0.742, 0.03], [0.82, 0.034], [0.84, 0]], 6);
  }
  const seats = v % 2 ? [0.5, 2.6, 4.7] : [0.2, 3.35];
  for (const a of seats) {
    const c = Math.cos(a), s = Math.sin(a);
    const at = (along, y, across) => [c * along - s * across, y, s * along + c * across];
    if (!fine) {
      m.use(iron).box(0.78 * c, 0.24, 0.78 * s, 0.34, 0.48, 0.34);
      continue;
    }
    m.use([0.16, 0.17, 0.17], surface.metal);
    for (const w of [-0.18, 0.18]) {
      m.bar([at(0.62, 0, w), at(0.64, 0.45, w)], 0.011, 4);
      m.bar([at(0.99, 0, w), at(0.96, 0.45, w), at(1.02, 0.84, w * 0.9)], 0.011, 4);
    }
    m.use([0.46, 0.33, 0.21], surface.wood);
    const slab = (l, r0, y0, y1, w, up) => {
      m.quad(at(l, y0, -w), at(l, y0, w), at(r0, y1, w), at(r0, y1, -w), up);
      m.quad(at(l, y0 - 0.02, w), at(l, y0 - 0.02, -w), at(r0, y1 - 0.02, -w), at(r0, y1 - 0.02, w), up.map((q) => -q), 0.6);
    };
    slab(0.61, 0.98, 0.46, 0.45, 0.2, [0, 1, 0]);
    slab(0.995, 1.02, 0.63, 0.84, 0.19, [-c, 0.1, -s]);
  }
}

// Street lamps. Both heads hang 0.92 m out along +X, over the light pools
// painted on the ground and in the shared lamp field. Three steps each: for
// arm's length, for a lamp of some hundred pixels, and for one a pixel wide.
export const lampSteps = 3;
function modernLamp(step) {
  const m = sketch(), zinc = [0.36, 0.39, 0.4], box = [0.19, 0.205, 0.21], light = [1, 0.9, 0.73];
  if (!step) {
    m.use(zinc, surface.metal).turn(0, 0, [[0, 0.15, 0.55], [0.03, 0.15, 0.7], [0.05, 0.1, 0.8], [1.05, 0.098], [1.1, 0.082], [6.35, 0.052]], 10);
    m.use([0.17, 0.185, 0.19]).box(0, 0.62, 0.094, 0.085, 0.42, 0.014);
    m.use(zinc, surface.metal).bar([[0, 6.35, 0], [0.012, 6.7, 0], [0.085, 6.93, 0], [0.24, 7.05, 0], [0.56, 7.085, 0]], 0.046, 8);
    m.use(box, surface.metal).turn(0.92, 0, [[7.03, 0.98], [7.05, 1.02], [7.085, 0.99], [7.115, 0.8], [7.13, 0.4], [7.133, 0]], 18, 0.41, 0.165);
    m.use(light, surface.light).turn(0.95, 0, [[7.03, 0.86], [7.018, 0.8], [7.012, 0]], 14, 0.38, 0.145);
  } else if (step === 1) {
    m.use(zinc, surface.metal).turn(0, 0, [[0, 0.1, 0.8], [1.05, 0.1], [1.1, 0.084], [6.35, 0.054]], 6);
    m.bar([[0, 6.35, 0], [0.05, 6.88, 0], [0.24, 7.05, 0], [0.56, 7.085, 0]], 0.047, 4);
    m.use(box, surface.metal).turn(0.92, 0, [[7.03, 1], [7.09, 1], [7.13, 0.4]], 10, 0.41, 0.165);
    m.quad([0.55, 7.13, 0.05], [1.29, 7.13, 0.05], [1.29, 7.13, -0.05], [0.55, 7.13, -0.05], [0, 1, 0]);
    m.use(light, surface.light).quad([0.63, 7.02, -0.1], [1.27, 7.02, -0.1], [1.27, 7.02, 0.1], [0.63, 7.02, 0.1], [0, -1, 0]);
  } else {
    m.use(zinc, surface.metal).turn(0, 0, [[0, 0.115, 0.8], [6.4, 0.066], [7.05, 0.06]], 3);
    m.box(0.33, 7.05, 0, 0.6, 0.08, 0.08, 0, 51);
    m.use(box, surface.metal).box(0.92, 7.08, 0, 0.76, 0.1, 0.3);
    m.use(light, surface.light).quad([0.6, 7.02, -0.12], [1.28, 7.02, -0.12], [1.28, 7.02, 0.12], [0.6, 7.02, 0.12], [0, -1, 0]);
  }
  return m.done();
}
function classicLamp(step) {
  const m = sketch(), cast = [0.075, 0.105, 0.095], light = [1, 0.84, 0.58];
  m.use(cast, surface.metal);
  if (!step) {
    m.turn(0, 0, [[0, 0.215, 0.6], [0.1, 0.215], [0.13, 0.17], [0.52, 0.135], [0.56, 0.16], [0.6, 0.16], [0.64, 0.105], [0.92, 0.074], [0.96, 0.098], [1, 0.098], [1.04, 0.062], [4.72, 0.045], [4.76, 0.075], [4.81, 0.075], [4.85, 0.044], [5.56, 0.036], [5.6, 0.06], [5.66, 0.05], [5.74, 0.018], [5.86, 0]], 10);
    m.bar([[0.03, 4.86, 0], [0.2, 4.98, 0], [0.33, 5.2, 0], [0.45, 5.47, 0], [0.64, 5.62, 0], [0.82, 5.62, 0], [0.92, 5.54, 0]], 0.022, 6);
    m.bar(arc(10, (t) => [0.17 + (0.13 - 0.07 * t) * Math.cos(1.2 + 7 * t), 5.3 + (0.13 - 0.07 * t) * Math.sin(1.2 + 7 * t), 0]), 0.012, 4);
    m.bar([[0.03, 5.42, 0], [0.42, 5.42, 0]], 0.013, 5);
    m.turn(0.92, 0, [[5.55, 0.03], [5.5, 0.045], [5.47, 0.13], [5.41, 0.235], [5.375, 0.26], [5.355, 0.255]], 16);
    m.use(light, surface.light).turn(0.92, 0, [[5.37, 0.2], [5.3, 0.225], [5.2, 0.215], [5.1, 0.155], [5.05, 0.07], [5.04, 0]], 16);
  } else if (step === 1) {
    m.turn(0, 0, [[0, 0.215, 0.6], [0.11, 0.2], [0.13, 0.17], [0.6, 0.15], [0.64, 0.105], [1.04, 0.066], [4.74, 0.048], [5.56, 0.04], [5.66, 0.055], [5.86, 0]], 6);
    m.bar([[0.03, 4.86, 0], [0.33, 5.2, 0], [0.47, 5.49, 0], [0.7, 5.63, 0], [0.92, 5.54, 0]], 0.022, 3);
    m.bar(arc(7, (t) => [0.17 + (0.13 - 0.07 * t) * Math.cos(1.2 + 7 * t), 5.3 + (0.13 - 0.07 * t) * Math.sin(1.2 + 7 * t), 0]), 0.012, 3);
    m.bar([[0.03, 5.42, 0], [0.42, 5.42, 0]], 0.013, 3);
    m.turn(0.92, 0, [[5.55, 0.03], [5.47, 0.13], [5.365, 0.26]], 9);
    m.use(light, surface.light).turn(0.92, 0, [[5.365, 0.2], [5.25, 0.225], [5.1, 0.155], [5.04, 0]], 9);
  } else {
    m.turn(0, 0, [[0, 0.2, 0.7], [0.62, 0.16], [0.7, 0.085], [5.7, 0.048]], 3);
    m.box(0.3, 5.3, 0, 0.5, 0.05, 0.05, 0, 51);
    m.box(0.66, 5.6, 0, 0.5, 0.05, 0.05, 0, 51);
    m.turn(0.92, 0, [[5.55, 0.03], [5.365, 0.26]], 5);
    m.use(light, surface.light).turn(0.92, 0, [[5.365, 0.21], [5.22, 0.21], [5.04, 0.03]], 5);
  }
  return m.done();
}

const makers = [];
makers[kit.bench] = bench;
makers[kit.bin] = bin;
makers[kit.rack] = rack;
makers[kit.bollard] = bollard;
makers[kit.planter] = planter;
makers[kit.column] = column;
makers[kit.nameplate] = nameplate;
makers[kit.cabinet] = cabinet;
makers[kit.terrace] = terrace;
// Timetable case: a lit header over printed sheets, on two posts.
makers[kit.case] = (m, v, fine) => {
  m.use(iron, surface.metal);
  for (const x of [-0.56, 0.56]) m.box(x, 1.1, 0, 0.06, 2.2, 0.06, 0, 15);
  m.box(0, 1.42, 0, 1.08, 1.24, 0.1);
  for (const side of [-1, 1]) {
    const face = (a, b, y0, y1, d) => m.quad([side * a, y0, side * d], [side * b, y0, side * d], [side * b, y1, side * d], [side * a, y1, side * d], [0, 0, side]);
    m.use([0.88, 0.89, 0.86], surface.sheet);
    face(-0.5, 0.5, 0.86, 1.84, 0.054);
    m.use([0.03, 0.17, 0.42]);
    face(-0.5, 0.5, 1.86, 2.0, 0.054);
    if (!fine) continue;
    // Printed columns, too small to read.
    m.use([0.33, 0.37, 0.42]);
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 9; j++) face(-0.46 + i * 0.32, -0.46 + i * 0.32 + 0.2 + 0.07 * ((i * 5 + j * 3 + v) % 3) / 2, 1.74 - j * 0.095, 1.765 - j * 0.095, 0.056);
    m.use([0.75, 0.14, 0.12]);
    face(-0.46, -0.3, 1.9, 1.96, 0.056);
  }
  m.use([1, 0.93, 0.8], surface.light).box(0, 2.06, 0, 1.08, 0.03, 0.15);
};
// Wind screen: framed panes on both sides of a middle post, and a slim roof.
makers[kit.screen] = (m, v, fine) => {
  m.use(iron, surface.metal);
  for (const x of [-1.24, 0, 1.24]) m.box(x, 1.12, 0, 0.055, 2.24, 0.055, 0, 15);
  for (const y of [0.16, 2.1]) m.box(0, y, 0, 2.5, 0.045, 0.045);
  m.box(0, 2.28, 0, 2.62, 0.07, 1.22);
  if (fine) for (const x of [-1.24, 1.24]) m.bar([[x, 2.24, -0.5], [x, 2.02, 0], [x, 2.24, 0.5]], 0.016, 4);
  // Frosted bands stand in for glass. The kit is drawn opaque.
  m.use([0.74, 0.82, 0.83], surface.sheet);
  for (let i = 0; i < (fine ? 7 : 3); i++) {
    const y = 0.95 + i * (fine ? 0.09 : 0.27);
    for (const x of [-0.62, 0.62]) m.quad([x - 0.59, y, 0], [x + 0.59, y, 0], [x + 0.59, y + 0.05, 0], [x - 0.59, y + 0.05, 0], [0, 0, 1]);
  }
  m.use([1, 0.9, 0.72], surface.light).box(0, 2.235, 0, 2.2, 0.02, 0.07, 0, 32);
};

// Both blades of a name post share one plate. The variant holds its name.
// Planters and hedges have one model for each stage of growth.
const grows = (kind) => kind === kit.planter || kind === kit.hedge;
export const lookOf = (kind, variant, growth = 0, littered = false) => kind === kit.nameplate ? (variant >> 15 ? 3 : 0) :
  grows(kind) ? variant + 16 * growth : kind === kit.bench && littered ? variant + 16 : variant;
export const modelKey = (kind, look, fine) => kind + 32 * (look + 64 * Number(fine));
// Every model that the pieces use, plain and fine.
export function kitModels(tiles) {
  const models = new Map();
  for (const rows of tiles)
    for (const { kind, variant } of rows) {
      for (let growth = 0; growth < (grows(kind) ? 3 : kind === kit.bench ? 2 : 1); growth++) {
        const look = lookOf(kind, variant, growth, growth > 0);
        if (models.has(modelKey(kind, look, true))) continue;
        for (const fine of [false, true]) {
          const m = sketch();
          (makers[kind] ?? yardMakers[kind])(m, look, fine);
          models.set(modelKey(kind, look, fine), m.done());
        }
      }
    }
  return models;
}
// Both lamp families, in every step, in one set of buffers. `ranges` tells
// where the triangles of family f in step s begin and how many there are:
// ranges[2 * s + f].
export function lampSheet() {
  const models = Array.from({ length: lampSteps }, (_, step) => [modernLamp(step), classicLamp(step)]).flat();
  const count = models.reduce((sum, model) => sum + model.count, 0);
  const position = new Float32Array(3 * count), facing = new Int8Array(4 * count), pigment = new Uint8Array(4 * count);
  const triangles = [], ranges = [];
  let v = 0;
  for (const { points, corners } of models) {
    ranges.push([triangles.length, corners.length]);
    for (const corner of corners) triangles.push(v + corner);
    for (let k = 0; k < points.length; k += 12, v++) {
      position.set(points.subarray(k, k + 3), 3 * v);
      for (let e = 0; e < 3; e++) {
        facing[4 * v + e] = 126 * points[k + 3 + e];
        pigment[4 * v + e] = Math.min(255, 255 * points[k + 6 + e]);
      }
      pigment[4 * v + 3] = points[k + 9];
    }
  }
  return { position, facing, pigment, index: new Uint16Array(triangles), ranges };
}
