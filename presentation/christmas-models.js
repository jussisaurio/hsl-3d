import { sketch } from "./street-kit-models.js";
import { skeleton, trunkAt } from "../branchwork.js";
import { hut, goods } from "../domain/christmas-square.js";

// Surface roles of the Christmas shader.
export const role = Object.freeze({
  paint: 0, metal: 1, wood: 2, light: 3, needles: 4, planks: 5, roof: 6, sign: 7, stripes: 8, mirror: 9, wire: 10,
});
const { cos, sin, PI, hypot, min, max, floor } = Math;
const tau = 2 * PI, golden = 2.39996;
export function random(seed) {
  let s = (floor(Math.abs(seed) * 7919) + 17) % 2147483647;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// Everything of one site ends up in one mesh and one cloud of bulbs.
export function batch() {
  const position = [], facing = [], pigment = [], st = [], motion = [], index = [];
  const at = [], glass = [];
  let fine = 0, large;
  return {
    // `glow` is the light of a hut lamp on the part, `spin` carries it round
    // with the carousel and `bob` is the phase of a rising horse.
    stamp({ points, corners }, x, y, z, { yaw = 0, scale = 1, glow = 0, spin = 0, bob = 0 } = {}) {
      const c = cos(yaw), s = sin(yaw), first = position.length / 3;
      for (let k = 0; k < points.length; k += 12) {
        const a = points[k] * scale, b = points[k + 2] * scale, nx = points[k + 3], nz = points[k + 5];
        position.push(x + a * c - b * s, y + points[k + 1] * scale, z + a * s + b * c);
        facing.push(126 * (nx * c - nz * s), 126 * points[k + 4], 126 * (nx * s + nz * c), 126 * glow);
        for (let e = 6; e < 9; e++) pigment.push(max(0, min(255, 255 * points[k + e])));
        pigment.push(points[k + 9]);
        st.push(points[k + 10], points[k + 11]);
        motion.push(127 * spin, 127 * bob);
      }
      for (const i of corners) index.push(first + i);
    },
    // Position, diameter in metres, colour, and how it flickers.
    bulb(x, y, z, size = 0.045, tint = warm, spin = 0, flame = 0, haze = 0) {
      const seed = Math.abs(sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453) % 1;
      at.push(x, y, z);
      glass.push(255 * tint[0], 255 * tint[1], 255 * tint[2], 255 * seed, min(255, size * 1000), 255 * spin, 255 * flame, haze * 10);
    },
    // Whatever is stamped after this is left out from a distance.
    detail() { fine = index.length; },
    // What is stamped before this is large enough to be seen from high above.
    small() { large = index.length; },
    done: () => ({
      position: new Float32Array(position), facing: new Int8Array(facing), pigment: new Uint8Array(pigment),
      st: new Float32Array(st), motion: new Int8Array(motion), index: new Uint32Array(index), coarse: fine || index.length, large: large ?? index.length,
      bulbs: new Float32Array(at), glass: new Uint8Array(glass),
    }),
  };
}
export const warm = [1, 0.70, 0.34], honey = [1, 0.60, 0.20];
const red = [0.44, 0.065, 0.05], white = [0.86, 0.85, 0.81], gold = [0.83, 0.56, 0.18], pine = [0.55, 0.36, 0.2];
const fir = [0.075, 0.165, 0.085], iron = [0.05, 0.055, 0.055], berry = [0.66, 0.04, 0.05];

// Tube with its own radius at each point, for limbs and bodies.
function loft(m, path, count) {
  const start = m.count();
  path.forEach(([x, y, z, r], j) => {
    const a = path[max(0, j - 1)], b = path[min(path.length - 1, j + 1)];
    let d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const k = hypot(...d) || 1;
    d = d.map((v) => v / k);
    // Bodies lie in the XY plane, so Z is always across.
    const u = [-d[1], d[0], 0], n = hypot(...u) || 1;
    for (let i = 0; i <= count; i++) {
      const t = (i * tau) / count, c = cos(t), s = sin(t);
      const q = [(u[0] / n) * c, (u[1] / n) * c, s];
      m.vertex([x + r * q[0], y + r * q[1], z + r * q[2]], q);
      if (j && i) {
        const v = start + j * (count + 1) + i;
        m.link(v, v - 1, v - count - 2, v, v - count - 2, v - count - 1);
      }
    }
  });
}
function model(draw) {
  const m = sketch();
  let vertices = 0;
  const vertex = m.vertex;
  m.vertex = (...args) => (vertices = vertex(...args) + 1) - 1;
  m.count = () => vertices;
  // A panel with texture coordinates in metres.
  m.panel = (a, b, c, d, n, width, height, shade = 1) => {
    const i = m.vertex(a, n, 0, 0, shade);
    m.vertex(b, n, width, 0, shade);
    m.vertex(c, n, width, height, shade);
    m.vertex(d, n, 0, height, shade);
    m.link(i, i + 1, i + 2, i, i + 2, i + 3);
  };
  m.spray = (root, tip, across, shade = 1, normal = [0, 1, 0]) => {
    const p = (o, s) => o.map((v, e) => v + s * across[e] * 0.5);
    const i = m.vertex(p(root, -1), normal, 0.02, 0.015, shade * 0.6);
    m.vertex(p(root, 1), normal, 0.98, 0.015, shade * 0.6);
    m.vertex(p(tip, 1), normal, 0.98, 0.98, shade);
    m.vertex(p(tip, -1), normal, 0.02, 0.98, shade);
    m.link(i, i + 1, i + 2, i, i + 2, i + 3);
  };
  draw(m);
  return m.done();
}

// ---- Huts. +X along the counter, +Z out over it.
const W = 1.5, D = 1.08, H = hut.eaves, R = hut.ridge, front = 1.62, back = -1.38;
const drop = (z) => R - (R - H + 0.02) * Math.abs(z) / (z > 0 ? 1.45 : 1.25);
function shell(tone) {
  return model((m) => {
    const paint = red.map((v) => v * tone);
    m.use(paint, role.planks);
    m.panel([W, 0, -D], [-W, 0, -D], [-W, H, -D], [W, H, -D], [0, 0, -1], 2 * W, H);
    for (const s of [-1, 1]) {
      m.panel([s * W, 0, s * D], [s * W, 0, -s * D], [s * W, H, -s * D], [s * W, H, s * D], [s, 0, 0], 2 * D, H);
      const i = m.vertex([s * W, H, D], [s, 0, 0], 0, 0);
      m.vertex([s * W, H, -D], [s, 0, 0], 2 * D, 0);
      m.vertex([s * W, R - 0.06, 0], [s, 0, 0], D, R - H);
      m.link(i, i + 1, i + 2);
    }
    m.panel([-W, 0, D], [W, 0, D], [W, 0.98, D], [-W, 0.98, D], [0, 0, 1], 2 * W, 1);
    m.panel([-W, 1.98, D], [W, 1.98, D], [W, H + 0.12, D], [-W, H + 0.12, D], [0, 0, 1], 2 * W, 0.3);
    m.use(white, role.paint);
    for (const s of [-1, 1]) {
      m.box(s * W, 1.05, D, 0.11, 2.1, 0.11, 0, 15);
      m.box(s * W, 1.05, -D, 0.11, 2.1, 0.11, 0, 15);
    }
    m.box(0, 1.96, D + 0.03, 2 * W, 0.07, 0.05);
    m.use(pine, role.wood).box(0, 1.0, D + 0.12, 2 * W + 0.16, 0.055, 0.5);
    // Two slopes with a thick edge of snow on top of the boards.
    for (const [z0, z1] of [[0, front], [0, back]]) {
      const y0 = R, y1 = drop(z1), n = hypot(y0 - y1, z1), s = Math.sign(z1), e = W + 0.24;
      const up = [0, Math.abs(z1) / n, (s * (y0 - y1)) / n];
      m.use([0.93, 0.95, 1], role.roof);
      const row = (y, z) => (s > 0 ? [[-e, y, z], [e, y, z]] : [[e, y, z], [-e, y, z]]);
      const [a, b] = row(y1 + 0.07, z1), [d, c] = row(y0 + 0.08, z0);
      m.panel(a, b, c, d, up, 2 * e, n);
      const [f, g] = row(y1 - 0.02, z1);
      m.panel(f, g, b, a, [0, 0.25, s], 2 * e, 0.09);
      m.use(pine.map((v) => v * 0.55), role.wood);
      const [h, i] = row(y1 - 0.03, z1), [l, k] = row(y0 - 0.02, z0);
      m.panel(i, h, l, k, [0, -1, 0], 2 * e, n);
      m.use(white, role.paint);
      for (const x of [-e, e])
        m.panel([x, y1 - 0.09, z1], [x, y0 - 0.09, z0], [x, y0 + 0.07, z0], [x, y1 + 0.06, z1], [Math.sign(x), 0, 0], n, 0.16);
    }
  });
}
// What the hut lamp shines on.
function inside(kind, seed) {
  return model((m) => {
    const rnd = random(seed), y = H - 0.02;
    m.use([0.62, 0.42, 0.24], role.planks);
    m.panel([-W, 0.9, -D + 0.05], [W, 0.9, -D + 0.05], [W, y, -D + 0.05], [-W, y, -D + 0.05], [0, 0, 1], 2 * W, 1.3);
    for (const s of [-1, 1])
      m.panel([s * (W - 0.05), 0.9, -s * D], [s * (W - 0.05), 0.9, s * D], [s * (W - 0.05), y, s * D], [s * (W - 0.05), y, -s * D], [-s, 0, 0], 2 * D, 1.3, 0.8);
    m.use(pine, role.wood);
    for (const v of [1.28, 1.66]) m.box(0, v, -D + 0.17, 2 * W - 0.2, 0.03, 0.24, 0, 17);
    const wares = [[[0.72, 0.36, 0.16], [0.86, 0.8, 0.66], [0.35, 0.12, 0.08]], [[0.5, 0.27, 0.12], [0.78, 0.55, 0.28], berry],
      [berry, white, [0.12, 0.25, 0.4], [0.18, 0.34, 0.2]], [gold, berry, [0.12, 0.33, 0.2], white]][kind];
    for (const v of [1.3, 1.68])
      for (let x = -W + 0.2; x < W - 0.18; x += 0.15 + 0.08 * rnd()) {
        const h = 0.12 + 0.16 * rnd();
        m.use(wares[floor(rnd() * wares.length)]).box(x, v + h / 2, -D + 0.18, 0.12, h, 0.14, 0, 1 + 4 + 8 + 16);
      }
  });
}
function counter(kind, seed) {
  return model((m) => {
    const rnd = random(seed + 3), top = 1.03, z = D + 0.14;
    if (kind === 0) {
      // Copper kettles of hot drinks and a row of mugs.
      for (const x of [-0.95, -0.35]) {
        m.use([0.72, 0.34, 0.16], role.metal).turn(x, z - 0.1, [[top, 0.13], [top + 0.06, 0.2], [top + 0.24, 0.2], [top + 0.3, 0.17], [top + 0.36, 0.06], [top + 0.4, 0.03]], 16);
      }
      for (let i = 0; i < 8; i++) {
        const x = 0.15 + 0.17 * i, w = z + 0.08 * (i % 2);
        m.use(i % 3 ? berry : white).turn(x, w, [[top, 0.036], [top + 0.09, 0.042], [top + 0.075, 0.03], [top + 0.07, 0]], 7);
      }
    } else if (kind === 1) {
      for (let i = 0; i < 4; i++) {
        const x = -1.08 + 0.72 * i;
        m.use(pine, role.wood).box(x, top + 0.02, z, 0.6, 0.035, 0.36, 0, 31);
        for (let j = 0; j < 6; j++)
          m.use(i % 2 ? [0.42, 0.2, 0.085] : [0.76, 0.5, 0.22]).turn(x - 0.18 + 0.18 * (j % 3), z - 0.08 + 0.16 * floor(j / 3),
            [[top + 0.035, 0.055], [top + 0.075, 0.062], [top + 0.085, 0]], 5);
      }
    } else if (kind === 2) {
      const wool = [berry, white, [0.12, 0.25, 0.4], [0.18, 0.34, 0.2], [0.55, 0.52, 0.48]];
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 3; j++)
          m.use(wool[floor(rnd() * wool.length)]).box(-1.15 + 0.46 * i, top + 0.035 + 0.065 * j, z, 0.36 - 0.02 * j, 0.06, 0.3, 0, 31);
      // Socks and mittens on a line under the eaves.
      for (let i = 0; i < 11; i++) {
        const x = -1.25 + 0.25 * i;
        m.use(wool[i % 4]).box(x, 1.76, D + 0.02, 0.09, 0.26, 0.03, 0, 15);
        m.box(x + 0.045, 1.65, D + 0.02, 0.16, 0.08, 0.03, 0, 63);
      }
    } else {
      for (let i = 0; i < 13; i++) {
        const x = -1.2 + 0.2 * i, r = 0.055 + 0.025 * rnd(), w = z - 0.12 + 0.25 * rnd();
        m.use([gold, berry, [0.1, 0.32, 0.17], white][floor(rnd() * 4)], role.metal)
          .turn(x, w, [[top, 0], [top + r * 0.35, r * 0.75], [top + r, r], [top + r * 1.65, r * 0.75], [top + 2 * r, 0]], 7);
      }
      for (let i = 0; i < 5; i++)
        m.use([0.88, 0.83, 0.7]).turn(-1 + 0.5 * i, z + 0.16, [[top, 0.03], [top + 0.14 + 0.05 * (i % 2), 0.03], [top + 0.14 + 0.05 * (i % 2), 0]], 6);
    }
  });
}
const lampModel = model((m) => m.use([1, 0.86, 0.6], role.light).turn(0, 0, [[-0.09, 0], [-0.05, 0.075], [0.03, 0.075], [0.07, 0.02]], 10));
const signModel = Array.from({ length: 16 }, (_, i) => model((m) => {
  const y = drop(front) + 0.3, z = front - 0.05, w = 1.02, h = 0.2;
  m.use([0.13, 0.075, 0.045], role.wood).box(0, y, z - 0.03, 2 * w + 0.08, 2 * h + 0.07, 0.05);
  m.use([0.15, 0.085, 0.05], role.sign);
  const k = m.vertex([-w, y - h, z], [0, 0, 1], i, 0);
  m.vertex([w, y - h, z], [0, 0, 1], i + 0.999, 0);
  m.vertex([w, y + h, z], [0, 0, 1], i + 0.999, 1);
  m.vertex([-w, y + h, z], [0, 0, 1], i, 1);
  m.link(k, k + 1, k + 2, k, k + 2, k + 3);
}));

// Short sprays around a curve make a rope of fir.
export function rope(m, path, spacing, length, seed) {
  const rnd = random(seed);
  let carry = 0;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i], d = a.map((v, e) => b[e] - v), n = hypot(...d);
    const t = d.map((v) => v / n), side = hypot(t[2], t[0]) || 1, u = [t[2] / side, 0, -t[0] / side];
    const v = [t[1] * u[2], t[2] * u[0] - t[0] * u[2], -t[1] * u[0]];
    for (; carry < n; carry += spacing) {
      const p = a.map((q, e) => q + t[e] * carry), roll = tau * rnd(), c = cos(roll), s = sin(roll), l = length * (0.8 + 0.4 * rnd());
      const out = u.map((q, e) => q * c + v[e] * s), across = u.map((q, e) => (v[e] * c - q * s) * l * 0.85);
      const flip = rnd() < 0.5 ? -1 : 1;
      m.spray(p.map((q, e) => q - t[e] * flip * l * 0.3), p.map((q, e) => q + t[e] * flip * l * 0.55 + out[e] * l * 0.42), across, 0.75 + 0.5 * rnd(),
        [out[0], 0.4 + out[1], out[2]]);
    }
    carry -= n;
  }
}
const eave = model((m) => {
  const y = drop(front) + 0.02, z = front + 0.03;
  m.use(fir, role.needles);
  rope(m, Array.from({ length: 9 }, (_, i) => [-W - 0.2 + (i * (2 * W + 0.4)) / 8, y - 0.09 * (i % 2 ? 1 : 0), z]), 0.15, 0.32, 5);
});

export function addHut(b, { x, z, yaw, sign }, ground, number) {
  const rnd = random(number + 0.37), kind = goods[sign], c = cos(yaw), s = sin(yaw);
  b.stamp(shell(0.85 + 0.35 * rnd()), x, ground, z, { yaw });
  b.stamp(inside(kind, number), x, ground, z, { yaw, glow: 1 });
  const place = (u, v, w) => [x + u * c - w * s, ground + v, z + u * s + w * c];
  for (const u of [-0.75, 0.75]) b.bulb(...place(u, 1.86, 0.35), 0.13, warm);
  for (let i = 0; i <= 22; i++) {
    const t = i / 22, u = -W - 0.2 + t * (2 * W + 0.4);
    b.bulb(...place(u, drop(front) - 0.02 - 0.07 * Math.abs(sin(t * 4 * PI)), front + 0.12), 0.04);
  }
  for (const e of [-W - 0.27, W + 0.27])
    for (let i = 1; i < 9; i++) {
      const w = back + ((front - back) * i) / 9;
      b.bulb(...place(e, drop(w) + 0.03, w), 0.036);
    }
  haze(b, ...place(0, 2, 1.6), 7);
  // Added later, behind the coarse part of the index.
  return () => {
    b.stamp(counter(kind, number), x, ground, z, { yaw, glow: 0.5 });
    b.stamp(signModel[sign], x, ground, z, { yaw, glow: 0.42 });
    b.stamp(eave, x, ground, z, { yaw, glow: 0.2 });
    for (const u of [-0.75, 0.75]) b.stamp(lampModel, ...place(u, 1.87, 0.35), { glow: 1 });
  };
}

// ---- A spruce with lights, baubles and a star.
export function addSpruce(b, x, ground, z, height, reach, { bulbs = 1500, baubles = 90, seed = 1 } = {}) {
  const rnd = random(seed), at = (t) => reach * (1 - t) ** 0.88 + 0.12, level = (t) => height * (0.075 + 0.925 * t);
  b.stamp(model((m) => {
    m.use([0.2, 0.14, 0.1]).turn(0, 0, [[0, height * 0.017], [height * 0.12, height * 0.013]], 7);
    // A dark heart, so the sky does not show between the boughs.
    m.use(fir.map((v) => v * 0.42)).turn(0, 0, [[level(0.02), at(0) * 0.6], [level(0.4), at(0.4) * 0.6], [level(0.97), 0.03]], 9);
    m.use(fir, role.needles);
    const tiers = Math.round(height * 1.9);
    for (let i = 0; i < tiers; i++) {
      const t = (i / (tiers - 1)) ** 1.12, r = at(t), count = max(6, Math.round((tau * r) / 0.62));
      for (let j = 0; j < count; j++) {
        const a = i * golden + ((j + 0.5 * rnd()) * tau) / count, c = cos(a), s = sin(a), inner = j % 3 === 2;
        const l = min(r * 0.8 + 0.25, 1.9) * (0.8 + 0.4 * rnd()), out = r * (inner ? 0.72 : 0.93 + 0.14 * rnd());
        const y = level(t) + 0.3 * (rnd() - 0.5), droop = l * (0.34 + 0.16 * rnd()), roll = 0.5 * (rnd() - 0.5);
        const w = l * 0.92;
        m.spray([c * (out - l * 0.9), y + droop * 0.62, s * (out - l * 0.9)], [c * out, y - droop * 0.38, s * out],
          [-s * w, roll * w, c * w], (inner ? 0.62 : 0.85) + 0.35 * rnd(), [c * 0.75, 0.75, s * 0.75]);
      }
    }
    m.spray([0, level(0.95), 0], [0, height + 0.25, 0], [0.4, 0, 0]);
    m.spray([0, level(0.95), 0], [0, height + 0.25, 0], [0, 0, 0.4]);
  }), x, ground, z, { glow: 0.3 });
  // Strings of light run down in a spiral, like they are really hung.
  for (let i = 0; i < bulbs; i++) {
    const t = 1 - Math.sqrt((i + 0.5) / bulbs), a = i * golden * 0.38 + 0.2 * rnd(), r = at(t) * (0.94 + 0.12 * rnd());
    b.bulb(x + r * cos(a), ground + level(t) - 0.12 * r * 0.4 + 0.1 * (rnd() - 0.5), z + r * sin(a), 0.05);
  }
  b.stamp(model((m) => {
    const y = height + 0.62;
    m.use([1, 0.78, 0.36], role.light);
    for (const s of [-1, 1]) for (let i = 0; i < 10; i++) {
      const p = (k) => { const q = k % 2 ? 0.27 : 0.68, a = (k * PI) / 5; return [q * sin(a), y + q * cos(a), 0]; };
      const k = m.vertex([0, y, s * 0.16], [0, 0, s], 0, 0, 1.15);
      m.vertex(p(i), [0, 0, s], 0, 0, 0.72 + 0.25 * (i % 2));
      m.vertex(p(i + 1), [0, 0, s], 0, 0, 0.72 + 0.25 * (i % 2));
      m.link(k, k + 1, k + 2);
    }
  }), x, ground, z, { yaw: 0.05, glow: 1 });
  b.bulb(x, ground + height + 0.62, z, 0.24, honey);
  haze(b, x, ground + height * 0.35, z, 20);
  return () => b.stamp(model((m) => {
    for (let i = 0; i < baubles; i++) {
      const t = 1 - Math.sqrt((i + 0.5) / baubles) * 0.99, a = i * golden, d = at(t) * 1.0, r = 0.085 + 0.055 * rnd();
      const y = level(t) - 0.34;
      m.use(i % 3 ? berry : gold, role.metal)
        .turn(d * cos(a), d * sin(a), [[y - r, 0], [y - r * 0.6, r * 0.8], [y + r * 0.1, r], [y + r * 0.75, r * 0.65], [y + r, 0.012]], 7);
    }
  }), x, ground, z, { glow: 0.32 });
}
export function addPresents(b, x, ground, z, radius) {
  b.stamp(model((m) => {
    m.use(red, role.planks).turn(0, 0, [[0, radius], [0.42, radius]], 20);
    m.use([0.93, 0.95, 1], role.roof).turn(0, 0, [[0.42, radius + 0.03], [0.5, radius - 0.02], [0.56, radius * 0.5], [0.56, 0.1]], 20);
    const rnd = random(4);
    for (let i = 0; i < 11; i++) {
      const a = (i * tau) / 11 + 0.2 * rnd(), r = radius + 0.42 + 0.22 * rnd(), w = 0.34 + 0.28 * rnd(), h = 0.26 + 0.3 * rnd();
      const paper = [berry, [0.1, 0.3, 0.18], white, [0.13, 0.22, 0.42], gold][i % 5], bow = i % 5 === 2 || i % 5 === 4 ? berry : gold;
      const u = r * cos(a), v = r * sin(a);
      m.use(paper).box(u, h / 2, v, w, h, w * 0.85, 0, 31);
      m.use(bow, role.metal).box(u, h / 2, v, w + 0.012, h + 0.012, 0.06, 0, 31);
      m.box(u, h / 2, v, 0.06, h + 0.014, w * 0.85 + 0.012, 0, 31);
      m.box(u + 0.05, h + 0.04, v, 0.13, 0.05, 0.05, 0.3);
      m.box(u - 0.05, h + 0.04, v, 0.13, 0.05, 0.05, -0.3);
    }
  }), x, ground, z, { glow: 0.25 });
}

// ---- The carousel, built around its own axis.
const horse = [[0.8, 0.77, 0.7], [0.3, 0.16, 0.09], [0.62, 0.6, 0.58], [0.78, 0.62, 0.42], [0.1, 0.09, 0.085]].map((coat, i) => model((m) => {
  const mane = i === 4 ? [0.55, 0.5, 0.42] : i === 0 ? [0.75, 0.55, 0.28] : [0.1, 0.075, 0.06];
  m.use(coat);
  loft(m, [[-0.5, 0.04, 0, 0.03], [-0.44, 0.03, 0, 0.13], [-0.26, 0.01, 0, 0.175], [0, -0.01, 0, 0.16], [0.24, 0.01, 0, 0.175], [0.4, 0.05, 0, 0.12], [0.46, 0.07, 0, 0.03]], 8);
  loft(m, [[0.28, 0.06, 0, 0.13], [0.45, 0.28, 0, 0.09], [0.52, 0.45, 0, 0.075], [0.55, 0.52, 0, 0.03]], 7);
  loft(m, [[0.47, 0.53, 0, 0.05], [0.58, 0.48, 0, 0.078], [0.72, 0.36, 0, 0.05], [0.77, 0.31, 0, 0.045], [0.79, 0.3, 0, 0.01]], 7);
  for (const s of [-1, 1]) {
    // Front legs reach, hind legs push off.
    loft(m, [[0.33, -0.04, 0.09 * s, 0.075], [0.52, -0.2 - 0.05 * s, 0.09 * s, 0.045], [0.42 + 0.06 * s, -0.42, 0.09 * s, 0.028], [0.5 + 0.05 * s, -0.46, 0.09 * s, 0.035]], 5);
    loft(m, [[-0.36, -0.02, 0.09 * s, 0.095], [-0.4, -0.24, 0.09 * s, 0.05], [-0.56 + 0.05 * s, -0.4, 0.09 * s, 0.03], [-0.62 + 0.05 * s, -0.49, 0.09 * s, 0.035]], 5);
    m.box(0.5, 0.58, 0.035 * s, 0.03, 0.09, 0.025);
  }
  m.use(mane);
  loft(m, [[-0.48, 0.1, 0, 0.04], [-0.64, 0.08, 0, 0.055], [-0.74, -0.1, 0, 0.05], [-0.78, -0.27, 0, 0.012]], 5);
  loft(m, [[0.54, 0.6, 0, 0.02], [0.45, 0.5, 0, 0.05], [0.36, 0.32, 0, 0.055], [0.26, 0.17, 0, 0.02]], 5);
  m.use([berry, [0.12, 0.26, 0.45], [0.1, 0.32, 0.18], berry, gold][i]).box(-0.03, 0.12, 0, 0.34, 0.12, 0.3, 0, 31);
  m.use(gold, role.metal).box(-0.03, 0.055, 0, 0.42, 0.03, 0.345);
  m.box(0.34, 0.02, 0, 0.03, 0.29, 0.32);
  loft(m, [[-0.03, -0.62, 0, 0.022], [-0.031, 1.95, 0, 0.022]], 6);
}));
export function addCarousel(b, x, ground, z) {
  const R0 = 3.55, floorY = 0.34, brim = 3.0, turned = { spin: 1, glow: 0.4 };
  haze(b, x, ground + 3, z, 16);
  b.stamp(model((m) => {
    m.use(red, role.planks).turn(0, 0, [[0, R0 + 0.32], [0.16, R0 + 0.32]], 28);
    m.use(pine, role.wood).turn(0, 0, [[0.16, R0 + 0.32], [0.16, R0 - 0.1]], 28);
  }), x, ground, z, { glow: 0.2 });
  b.stamp(model((m) => {
    m.use(white).turn(0, 0, [[0.18, R0], [floorY, R0]], 28);
    m.use(gold, role.metal).turn(0, 0, [[floorY - 0.03, R0 + 0.03], [floorY + 0.03, R0 + 0.03], [floorY + 0.03, R0 - 0.05]], 28);
    m.use(pine, role.wood).turn(0, 0, [[floorY, R0 - 0.02], [floorY, 0.4]], 28);
    // Mirrors and painted panels hide the machinery.
    for (let i = 0; i < 8; i++) {
      const a = (i * tau) / 8, c = cos(a), s = sin(a), n = [c, 0, s], half = 0.33;
      const p = (u, y, r) => [c * r - s * u, y, s * r + c * u];
      m.use(i % 2 ? [0.72, 0.09, 0.07] : [0.85, 0.82, 0.7], role.paint);
      m.panel(p(half, floorY, 0.8), p(-half, floorY, 0.8), p(-half, brim, 0.8), p(half, brim, 0.8), n, 1, 1);
      m.use([0.72, 0.66, 0.5], role.mirror);
      m.panel(p(half * 0.7, 1.0, 0.83), p(-half * 0.7, 1.0, 0.83), p(-half * 0.7, 2.35, 0.83), p(half * 0.7, 2.35, 0.83), n, 1, 1);
      m.use(gold, role.metal).box(0.86 * cos(a + PI / 8), (floorY + brim) / 2, 0.86 * sin(a + PI / 8), 0.07, brim - floorY, 0.07, 0, 15);
    }
    // Underside, striped tent and a scalloped edge.
    m.use([0.66, 0.5, 0.28], role.wood).turn(0, 0, [[brim, 0.8], [brim + 0.05, R0 + 0.12]], 32);
    m.use(white, role.stripes).turn(0, 0, [[brim + 0.3, R0 + 0.2], [brim + 0.62, R0 * 0.72], [brim + 1.12, R0 * 0.34], [brim + 1.75, 0.1]], 32);
    m.turn(0, 0, [[brim - 0.02, R0 + 0.17], [brim + 0.3, R0 + 0.2]], 32);
    for (let i = 0; i < 32; i++) {
      const a = (i * tau) / 32, e = tau / 32, r = R0 + 0.17, y = brim - 0.02;
      for (let k = 0; k < 4; k++) {
        const p = (t, d) => m.vertex([r * cos(a + e * t), y - d, r * sin(a + e * t)], [cos(a), 0, sin(a)], (i + t) / 32, 0);
        const d = (t) => 0.17 * Math.sqrt(max(0, 1 - (2 * t - 1) ** 2));
        const q = p(k / 4, 0);
        p((k + 1) / 4, 0); p((k + 1) / 4, d((k + 1) / 4)); p(k / 4, d(k / 4));
        m.link(q, q + 1, q + 2, q, q + 2, q + 3);
      }
    }
    m.use(gold, role.metal).turn(0, 0, [[brim + 0.27, R0 + 0.22], [brim + 0.33, R0 + 0.24], [brim + 0.36, R0 + 0.17]], 32);
    m.turn(0, 0, [[brim + 1.7, 0.13], [brim + 1.85, 0.05], [brim + 1.95, 0.13], [brim + 2.08, 0.13], [brim + 2.18, 0.03], [brim + 2.6, 0.012]], 9);
  }), x, ground, z, turned);
  const seats = [...Array.from({ length: 8 }, (_, i) => [2.85, (i * tau) / 8, i]), ...Array.from({ length: 6 }, (_, i) => [1.75, ((i + 0.5) * tau) / 6, i + 9])];
  for (const [r, a, i] of seats)
    b.stamp(horse[(i * 3) % 5], x + r * cos(a), ground + 1.12, z + r * sin(a),
      { yaw: a + PI / 2, spin: 1, bob: 0.08 + 0.9 * ((i * 0.37) % 1), glow: 0.48, scale: r > 2 ? 1 : 0.88 });
  const ring = (r, y, n, size, tint) => {
    for (let i = 0; i < n; i++) b.bulb(x + r * cos((i * tau) / n), ground + y, z + r * sin((i * tau) / n), size, tint, 1);
  };
  ring(R0 + 0.27, brim + 0.31, 64, 0.07, warm);
  ring(R0 + 0.2, brim - 0.02, 32, 0.06, honey);
  ring(0.9, brim - 0.1, 16, 0.07, warm);
  for (let k = 0; k < 8; k++) for (let i = 1; i < 9; i++) {
    const r = 0.9 + i * 0.3, a = (k * tau) / 8;
    b.bulb(x + r * cos(a), ground + brim - 0.04, z + r * sin(a), 0.055, warm, 1);
    const t = i / 9, h = brim + 1.75 - 1.45 * t ** 0.8;
    b.bulb(x + (0.15 + (R0 + 0.05) * t) * cos(a), ground + h + 0.06, z + (0.15 + (R0 + 0.05) * t) * sin(a), 0.055, warm, 1);
  }
}

// ---- Across the streets.
const outline = {
  star: Array.from({ length: 11 }, (_, k) => {
    const r = k % 2 ? 0.42 : 1, a = (k * PI) / 5;
    return [r * sin(a), r * cos(a)];
  }),
  bell: [[0, 1], [0.13, 0.96], [0.3, 0.72], [0.4, 0.2], [0.5, -0.3], [0.78, -0.62], [0.78, -0.74], [0.24, -0.74], [0.16, -0.95], [0, -1]],
};
outline.bell.push(...outline.bell.slice(0, -1).reverse().map(([x, y]) => [-x, y]));
function along(path, spacing, visit) {
  let carry = spacing / 2;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i], d = hypot(...a.map((v, e) => b[e] - v));
    for (; carry < d; carry += spacing) visit(a.map((v, e) => v + ((b[e] - v) * carry) / d));
    carry -= d;
  }
}
// A soft light over something bright, `across` metres wide.
const haze = (b, x, y, z, across, tint = honey) => b.bulb(x, y, z, 0.05, tint, 0, 0, across);

// A garland between two walls, [x, z, x, z, grand], over `ground`.
export function addGarland(b, [ax, az, bx, bz, grand], ground, number) {
  const span = hypot(bx - ax, bz - az), ux = (bx - ax) / span, uz = (bz - az) / span, yaw = Math.atan2(uz, ux);
  // Metres across the street from its middle, height, and along the street.
  const place = (u, y, w = 0) => [(ax + bx) / 2 + ux * u - uz * w, ground + y, (az + bz) / 2 + uz * u + ux * w];
  const half = span / 2, top = grand ? 10.7 : 8.7, sag = span * (grand ? 0.088 : 0.075);
  const main = (u) => top - sag * (1 - (u / half) ** 2);
  const curve = (from, to, y, n) => Array.from({ length: n + 1 }, (_, i) => {
    const u = from + ((to - from) * i) / n;
    return [u, y(u), 0];
  });
  const solid = model((m) => {
    m.use(fir, role.needles);
    rope(m, curve(-half, half, main, 14), grand ? 0.15 : 0.3, grand ? 0.46 : 0.34, number + 2);
    if (!grand) return;
    m.use([0.06, 0.09, 0.06], role.wire);
    const wire = (p, q) => {
      const k = m.vertex([p[0] - 0.006, p[1], 0], [0, 0, 1], -1, 0);
      m.vertex([p[0] + 0.006, p[1], 0], [0, 0, 1], 1, 0);
      m.vertex([q[0] + 0.006, q[1], 0], [0, 0, 1], 1, 1);
      m.vertex([q[0] - 0.006, q[1], 0], [0, 0, 1], -1, 1);
      m.link(k, k + 1, k + 2, k, k + 2, k + 3);
    };
    drops((u, y, l) => wire([u, y], [u, y - l]));
  });
  function drops(visit) {
    const n = floor(half / 0.52);
    for (let i = -n; i <= n; i++) {
      const u = i * 0.52;
      if (Math.abs(u) < 1.35 || Math.abs(Math.abs(u) - half * 0.56) < 0.62) continue;
      visit(u, main(u), [1.25, 0.5, 0.85, 0.5][((i % 4) + 4) % 4]);
    }
  }
  const o = place(0, 0);
  b.stamp(solid, ...o, { yaw, glow: 0.34 });
  // The string winds around the rope.
  let turn = 0;
  along(curve(-half, half, main, 20), grand ? 0.1 : 0.16, ([u, y]) => {
    const r = grand ? 0.17 : 0.1, a = (turn += 1.1);
    b.bulb(...place(u, y + r * sin(a), r * cos(a)), grand ? 0.05 : 0.045);
  });
  if (!grand) {
    // Every other small street carries single stars.
    if (number % 2) figure("star", 0, main(0) - 0.62, 0.42, 0.1);
    return;
  }
  for (const u of [-0.6, 0, 0.6]) haze(b, ...place(u * half, 8), 19);
  drops((u, y, l) => { for (let d = 0.14; d <= l; d += 0.125) b.bulb(...place(u, y - d), 0.036); });
  function figure(name, u, y, size, spacing) {
    const path = outline[name].map(([p, q]) => [u + p * size, y + q * size, 0]);
    b.stamp(model((m) => {
      m.use(gold, role.metal);
      const r = 0.018 + 0.012 * size;
      for (let i = 1; i < path.length; i++) {
        const [p, q] = [path[i - 1], path[i]], n = hypot(q[0] - p[0], q[1] - p[1]), v = [(-(q[1] - p[1]) / n) * r, ((q[0] - p[0]) / n) * r];
        for (const s of [-1, 1])
          m.panel([p[0] - v[0], p[1] - v[1], s * r], [q[0] - v[0], q[1] - v[1], s * r], [q[0] + v[0], q[1] + v[1], s * r], [p[0] + v[0], p[1] + v[1], s * r], [0, 0, s], n, r);
        m.panel([p[0] + v[0], p[1] + v[1], r], [q[0] + v[0], q[1] + v[1], r], [q[0] + v[0], q[1] + v[1], -r], [p[0] + v[0], p[1] + v[1], -r], [v[0] / r, v[1] / r, 0], n, r);
      }
    }), ...o, { yaw, glow: 0.7 });
    along(path, spacing, ([p, q]) => { for (const w of [-0.03, 0.03]) b.bulb(...place(p, q, w), 0.05, honey); });
  }
  const bell = number % 2, y = main(0) - 1.12;
  figure(bell ? "bell" : "star", 0, y, bell ? 0.88 : 1, 0.105);
  if (!bell) figure("star", 0, y, 0.55, 0.11);
  for (const s of [-1, 1]) figure("star", s * half * 0.56, main(half * 0.56) - 0.55, 0.42, 0.1);
}

// Bulbs wound around the trunk and out along the limbs of a drawn tree.
const limbs = [];
export function addTreeLights(b, [x, z, r, h, genus, turn], ground) {
  // The habits that vegetation.js draws as a birch.
  const birch = [3, 11, 13].includes(genus) ? 1 : 0, wood = limbs[birch] ??= skeleton(birch);
  const c = cos(turn), s = sin(turn);
  const seed = r * c * 3.17 + r * s * 7.31, unique = seed - floor(seed);
  const put = (p, pad, a) => {
    let u = p.x, w = p.z;
    const lean = 1 + min(1, hypot(u, w) * 1.6) * 0.13 * sin(unique * 19 + 4 * p.y + 3 * u);
    u = u * lean * r + pad * cos(a);
    w = w * lean * r + pad * sin(a);
    b.bulb(x + u * c + w * s, ground + (p.y + 1.143) * h, z - u * s + w * c, 0.045);
  };
  const thick = 0.054 * r;
  haze(b, x, ground + h, z, 9);
  for (let i = 0; i < 40; i++) put(trunkAt(-0.98 + 0.012 * i, birch), thick + 0.02, i * 0.85);
  for (const [i, path] of wood.entries())
    for (let k = 0; k < 5; k++) {
      const t = (k + 0.5 + 0.3 * sin(i * 5 + k)) / 5, e = t < 0.45 ? 0 : 1;
      put(path[e].clone().lerp(path[e + 1], e ? (t - 0.45) / 0.55 : t / 0.45), 0.03, i + k * 2.1);
    }
}

// ---- Small things at the kerb and beside doors.
const wreath = model((m) => {
  m.use(fir, role.needles);
  rope(m, Array.from({ length: 13 }, (_, i) => [0.3 * sin((i * tau) / 12), 0.3 * cos((i * tau) / 12), 0]), 0.13, 0.24, 9);
  m.use(berry);
  for (const s of [-1, 1]) {
    m.quad([0, -0.24, 0.1], [s * 0.17, -0.33, 0.1], [s * 0.17, -0.16, 0.1], [0, -0.22, 0.1], [0, 0, 1]);
    m.quad([0, -0.25, 0.095], [s * 0.05, -0.25, 0.095], [s * 0.12, -0.52, 0.095], [s * 0.05, -0.5, 0.095], [0, 0, 1], 0.8);
  }
});
// `p` is a lamp post: x, z and its heading. Its arm reaches along +X.
export function addWreath(b, [x, z, yaw], ground) {
  const c = cos(yaw), s = sin(yaw);
  b.stamp(wreath, x + 0.1 * c, ground + 3.05, z - 0.1 * s, { yaw: -yaw - PI / 2, glow: 0.3 });
  for (let i = 0; i < 9; i++) {
    const a = (i * tau) / 9, u = 0.3 * cos(a);
    b.bulb(x + 0.2 * c + u * s, ground + 3.05 + 0.3 * sin(a), z - 0.2 * s + u * c, 0.036);
  }
}
const lantern = model((m) => {
  m.use(iron, role.metal).box(0, 0.02, 0, 0.23, 0.04, 0.23);
  for (const u of [-0.095, 0.095]) for (const w of [-0.095, 0.095]) m.box(u, 0.18, w, 0.018, 0.3, 0.018, 0, 15);
  m.box(0, 0.34, 0, 0.23, 0.025, 0.23);
  m.turn(0, 0, [[0.35, 0.15], [0.43, 0.04], [0.47, 0.03]], 4);
  m.use([0.86, 0.8, 0.66]).turn(0, 0, [[0.04, 0.04], [0.17, 0.04], [0.17, 0]], 7);
});
export function addLantern(b, x, ground, z) {
  b.stamp(lantern, x, ground, z, { yaw: x * 3.1, glow: 0.8 });
  b.bulb(x, ground + 0.205, z, 0.075, honey, 0, 1);
}

// The ground under the lights as a grid of lit cells that follows the terrain.
// `twice` makes cells of double the size for views from high above. Each corner has the
// mean of the light around it, so small pools do not fall between them.
export function lightPools(pools, heightAt, { cell = 3.5, twice = false } = {}) {
  let lit = new Map();
  const key = (i, j) => (i + 4096) * 8192 + j + 4096;
  for (const [x, z, r, strength] of pools)
    for (let i = Math.ceil((x - r) / cell); i * cell < x + r; i++)
      for (let j = Math.ceil((z - r) / cell); j * cell < z + r; j++) {
        const d2 = ((i * cell - x) ** 2 + (j * cell - z) ** 2) / (r * r);
        if (d2 >= 1) continue;
        const k = key(i, j), old = lit.get(k);
        const w = strength * (1 - d2) ** 2;
        // Lights add up softly and never beyond full.
        if (old) old[2] = 1 - (1 - old[2]) * (1 - w);
        else lit.set(k, [i, j, w]);
      }
  if (twice) {
    const wide = new Map();
    for (const [i, j, w] of lit.values())
      for (let u = Math.ceil((i - 1) / 2); 2 * u <= i + 1; u++)
        for (let v = Math.ceil((j - 1) / 2); 2 * v <= j + 1; v++) {
          const k = key(u, v), part = (w * (2 - Math.abs(2 * u - i)) * (2 - Math.abs(2 * v - j))) / 16, old = wide.get(k);
          if (old) old[2] += part;
          else wide.set(k, [u, v, part]);
        }
    lit = wide;
    cell *= 2;
  }
  const position = [], light = [], index = [], numbers = new Map();
  const vertex = (i, j) => {
    const k = key(i, j);
    let n = numbers.get(k);
    if (n === undefined) {
      numbers.set(k, (n = light.length));
      position.push(i * cell, heightAt(i * cell, j * cell), j * cell);
      light.push(lit.get(k)?.[2] ?? 0);
    }
    return n;
  };
  const cells = new Set();
  for (const [i, j] of lit.values())
    for (const [u, v] of [[i, j], [i - 1, j], [i, j - 1], [i - 1, j - 1]]) {
      const k = key(u, v);
      if (cells.has(k)) continue;
      cells.add(k);
      const a = vertex(u, v), b = vertex(u + 1, v), c = vertex(u + 1, v + 1), d = vertex(u, v + 1);
      index.push(a, d, c, a, c, b);
    }
  return { position: new Float32Array(position), light: new Float32Array(light), index: new Uint32Array(index) };
}

// From above a bulb is a fraction of a pixel, drawn 2.6 pixels wide and as much darker.
// One in `n` then gives the light of all, while none has to be brighter than full.
// `lens` is the pixels of a metre at a distance of one metre.
export function bulbShare(range, lens) {
  const share = (0.3 * lens) / Math.max(range, 1) / 2.6;
  return [8, 4, 2].find((n) => n * share ** 1.15 <= 1) ?? 1;
}
// Puts the haze first, then every eighth bulb, then the rest of every fourth and so
// on, so that a part of the list is an even part of the bulbs. Returns how many of
// the first are haze.
export function spreadBulbs(bulbs, glass) {
  const n = bulbs.length / 3, turn = [0, 4, 2, 6, 1, 5, 3, 7], lists = Array.from({ length: 9 }, () => []);
  let plain = 0;
  for (let i = 0; i < n; i++) lists[glass[8 * i + 7] ? 0 : 1 + turn.indexOf(plain++ % 8)].push(i);
  const order = lists.flat(), at = bulbs.slice(), looks = glass.slice();
  for (const [to, i] of order.entries()) {
    for (let k = 0; k < 3; k++) bulbs[3 * to + k] = at[3 * i + k];
    for (let k = 0; k < 8; k++) glass[8 * to + k] = looks[8 * i + k];
  }
  return lists[0].length;
}
