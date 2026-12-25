import * as T from "three";

// One topology carries four habits: a broad dome, a birch, a spruce and a
// pine. The vertex shader picks one, so a mixed park stays a single draw.
// Trees grow here in crown radii with the ground at zero. The stored heights
// are half-heights with the ground at -1.143, as the instances are scaled.
const golden = 2.39996, limbs = 9;
const { cos, sin, sqrt, max, min, PI } = Math;
const hash = (a, b) => {
  const v = sin(a * 12.9898 + b * 78.233 + 4.1) * 43758.5453;
  return v - Math.floor(v);
};
const V = (x, y, z) => new T.Vector3(x, y, z);
const turned = (a, r, y) => V(r * cos(a), y, r * sin(a));
// Typical half-heights for each crown radius.
export const slender = [1.5, 2.4, 2.4, 2.4];
// Middle, half-height, radius and taper of the crown, and where its limbs
// leave the bole and end.
const forms = [
  { middle: 1.9, half: 1.2, wide: 0.8, taper: 0.04, from: 0.72, along: 1.3, low: 1.32, high: 2.76, bole: 0.062 },
  { middle: 2.9, half: 2.05, wide: 0.72, taper: 0.3, from: 0.95, along: 3.1, low: 2, high: 4.45, bole: 0.045 },
  { middle: 2.6, half: 2.3, wide: 0.3, taper: 0.7, from: 0.7, along: 3.6, low: 0.6, high: 4.4, bole: 0.05 },
  { middle: 3.8, half: 1.05, wide: 0.92, taper: -0.12, from: 2.3, along: 2, low: 2.75, high: 4.6, bole: 0.052 },
];
const reachAt = ({ middle, half, wide, taper }, y) => {
  const q = min(1, max(-1, (y - middle) / half));
  return wide * sqrt(1 - q * q) * (1 - taper * q);
};
// No stem is quite straight.
const stem = (habit, y) => {
  const s = [1, 0.8, 0.12, 1.1][habit];
  return V(s * 0.05 * sin(1.3 * y), y, s * 0.045 * (sin(1.6 * y + 0.7) - 0.644));
};
const bend = (a, b, c, t) => a.clone().multiplyScalar((1 - t) ** 2).addScaledVector(b, 2 * t * (1 - t)).addScaledVector(c, t * t);

// Three orders of wood. Every limb leaves the bole flat and turns up towards
// the light, and carries three boughs that spread to the crown's outline.
function grow(habit) {
  const form = forms[habit], tree = [];
  for (let i = 0; i < limbs; i++) {
    const t = (i + 0.5) / limbs, a = i * golden + 0.6 * hash(i, 1);
    const start = stem(habit, form.from + form.along * t ** (habit ? 1 : 1.25));
    const y = form.low + (form.high - form.low) * t + 0.12 * (hash(i, 4) - 0.5);
    const end = turned(a, reachAt(form, y) * (0.74 + 0.14 * hash(i, 2)), y);
    const out = habit === 3 ? 0.62 : 0.52;
    const knee = start.clone().lerp(end, out).setY(start.y + (end.y - start.y) * (habit === 1 ? 0.62 : habit === 3 ? 0.2 : 0.34));
    knee.addScaledVector(V(-sin(a), 0, cos(a)), 0.2 * (hash(i, 5) - 0.5));
    if (habit === 1) end.y -= 0.12;
    // Wood that grew towards the light changes its mind on the way.
    const sway = (p, u, size, k) => p.addScaledVector(V(-sin(a), 0.7 * cos(3 * k), cos(a)), size * u * sin(5.5 * u + 6.3 * hash(i, k)));
    const crooked = [0.055, 0.03, 0.01, 0.05][habit];
    const at = (u) => sway(bend(start, knee, end, u), u, crooked, 20);
    const boughs = [0, 1, 2].map((j) => {
      const u = 0.3 + 0.24 * j + 0.08 * hash(i, j + 6), s = (i + j) % 2 ? 1 : -1;
      const foot = at(u), b = a + s * (0.95 - 0.2 * j) * (0.75 + 0.5 * hash(i, j + 9));
      const top = min(form.middle + 0.93 * form.half, foot.y + (habit === 3 ? 0.3 : 0.62) * (0.5 + 0.8 * hash(i, j + 12)));
      const tip = turned(b, reachAt(form, top) * (0.72 + 0.2 * hash(i, j + 15)), top);
      const elbow = foot.clone().lerp(tip, 0.55).addScaledVector(V(0, -1, 0), habit === 1 ? -0.1 : 0.07);
      return (v) => sway(bend(foot, elbow, tip, v), v, crooked, 21 + j);
    });
    tree.push({ a, t, at, boughs });
  }
  return tree;
}
const store = (habit, p) => p.setY(p.y / slender[habit] - 1.143);

// The wood of a crown for lights wound around it, in stored coordinates.
export function skeleton(habit = 0) {
  return grow(habit).flatMap(({ at, boughs }) =>
    [at, boughs[0], ...(boughs[1] ? [boughs[1]] : [])].map((way) => [0, 0.45, 1].map((u) => store(habit, way(u)))));
}
export const trunkAt = (y, habit = 0) => store(habit, stem(habit, (y + 1.143) * slender[habit]));

export function crownMesh(fine = true, g = new T.BufferGeometry()) {
  const shapes = forms.map(() => ({ xyz: [], normal: [] }));
  const uv = [], index = [], mark = fine ? 0 : 64;
  for (const [habit, { xyz, normal }] of shapes.entries()) {
    const form = forms[habit], tall = slender[habit];
    // Only positions differ. All habits share indices and texture coordinates.
    const first = habit === 0;
    function vertex(p, n, shade, u, v) {
      xyz.push(p.x, p.y / tall - 1.143, p.z);
      // The instance stretches normals along with the crown.
      const y = n.y / tall, s = 127 / (Math.hypot(n.x, y, n.z) || 1);
      normal.push(n.x * s, y * s, n.z * s, 127 * min(1, max(0, shade)));
      if (first) uv.push(u, v + mark);
    }
    const count = () => xyz.length / 3;
    function tube(path, sides, root) {
      let tangent = V(0.02, 0, 1), distance = 0;
      for (let j = 0; j < path.length; j++) {
        const [centre, r] = path[j];
        const axis = path[min(path.length - 1, j + 1)][0].clone()
          .sub(path[max(0, j - 1)][0]).normalize();
        tangent = tangent.clone().addScaledVector(axis, -tangent.dot(axis)).normalize();
        const side = axis.clone().cross(tangent), base = count();
        if (j) distance += centre.distanceTo(path[j - 1][0]);
        // Buttresses spread from the lowest rings into the ground.
        const flare = root ? [0.085, 0.05, 0.019, 0.005][j] ?? 0 : 0;
        for (let i = 0; i <= sides; i++) {
          const angle = (2 * PI * i) / sides, ridge = 0.5 + 0.5 * cos(5 * angle + 0.7 * sin(2 * angle));
          const n = tangent.clone().multiplyScalar(cos(angle)).addScaledVector(side, sin(angle));
          const p = centre.clone().addScaledVector(n, r + flare * (0.25 + ridge * ridge));
          if (flare) n.y += 0.2 + 8 * flare * ridge;
          vertex(p, n, 1, -2 + i / sides, distance / tall * 1.6);
          if (first && i && j) {
            const b = base + i, a = b - sides - 1;
            index.push(a - 1, a, b, b, b - 1, a - 1);
          }
        }
      }
    }
    // A spray grows out of its bough. Its card follows the outline of the
    // picture, because empty corners cost as much as twigs do.
    const hull = fine ? [0.2, 1, 0.74] : [0.72, 1];
    function spray(root, axis, length, width, roll, arch, shade, id) {
      const base = count(), right = V(axis.z, 0, -axis.x);
      if (right.lengthSq() < 1e-4) right.x = 1;
      right.normalize().applyAxisAngle(axis, roll);
      const lift = right.clone().cross(axis).multiplyScalar(arch);
      for (const [j, w] of hull.entries()) for (const s of [-0.5, 0.5]) {
        const v = j / (hull.length - 1);
        const p = root.clone().addScaledVector(axis, v * length)
          .addScaledVector(right, s * w * width).addScaledVector(lift, sin(PI * v));
        const [n, light] = shade(p, v);
        vertex(p, n, light, id + 0.5 + 0.97 * s * w, 0.012 + 0.976 * v);
        if (first && j && s > 0) {
          const b = base + 2 * j;
          index.push(b - 2, b - 1, b, b - 1, b + 1, b);
        }
      }
    }
    const top = form.middle + form.half * [0.78, 0.82, 1, 0.7][habit];
    const girth = (y) => 0.003 + form.bole * max(0, 1 - y / (top * 1.06)) ** (habit === 0 ? 0.95 : 0.8);
    // The bole of a broad crown is used up by its limbs. Only a conifer and a
    // birch keep a leader to the top.
    const end = habit ? top : form.from + 1.08 * form.along;
    const bole = (y) => girth(y) * (habit ? 1 : 0.06 + 0.94 * sqrt(max(0, 1 - (y / end) ** 4)));
    const rings = fine ? [-0.12, 0, 0.09, 0.26, 0.55, 0.38 * end, 0.6 * end, 0.8 * end, end] : [-0.03, 0.45 * end, 0.95 * end];
    tube(rings.map((y) => [stem(habit, y), bole(max(0, y))]), fine ? 11 : 4, fine);
    const heart = V(0, form.middle - 0.25 * form.half, 0);
    let made = 0, kept = 0;
    for (const [i, { a, t, at, boughs }] of grow(habit).entries()) {
      const thick = habit === 2 ? 0.008 : min(0.52 * form.bole, 0.8 * girth(at(0).y)) * (0.75 + 0.35 * hash(i, 3));
      // A limb gives a share of its wood to every bough and ends as a twig.
      const left = (u) => 0.05 + 0.95 * (1 - u) ** 1.15;
      const coarse = fine ? [0, 0.2, 0.45, 0.72, 1] : i % 3 === 2 ? [0, 1] : [0, 0.5, 1];
      tube(coarse.map((u) => [at(u), thick * left(u) * (fine ? 1 : 1.25)]), fine ? 5 : 3);
      // Two sprays end the limb and four sit along each bough. The coarse
      // crown keeps the last and the second of a bough, drawn larger.
      const sites = [[at, 1, 0], [at, 0.86, 1]];
      for (const [j, bough] of boughs.entries()) {
        const w = 0.72 * thick * left(0.3 + 0.24 * j);
        if (fine) tube([0, 0.45, 1].map((v) => [bough(v), w * left(v)]), 3);
        for (const [k, v] of [0.36, 0.62, 0.84, 1].entries()) sites.push([bough, v, k + 2]);
      }
      for (const [way, u, k] of sites) {
        let n = made++;
        if (!fine && (k === 1 || k === 2 || k === 4)) continue;
        // A spruce is ranked from the ground up instead, without gaps.
        if (habit === 2) n = kept++ * (fine ? 1 : 2);
        const id = (n * 7) % 32, s = n % 2 ? 1 : -1;
        if (habit === 2) {
          // Boughs of a spruce sag in tiers and turn up again at the tips.
          const q = (n + 0.5) / (limbs * 14), b = n * golden + 0.3 * hash(n, 1);
          const y = 0.42 + 4.42 * q ** 1.12, reach = (0.93 * (1 - q) ** 0.82 + 0.05) * (0.82 + 0.3 * hash(n, 2));
          const axis = turned(b, 1, 0.12 - 0.62 * (1 - q)).normalize();
          spray(stem(2, y).addScaledVector(axis, 0.03), axis, reach * (fine ? 1.06 : 1.12), (0.17 + 0.66 * reach) * (fine ? 1 : 1.65),
            (n & 2 ? 0.42 : -0.42), -0.06 * reach, (p, v) => [turned(b, 1, 1.1 - 0.4 * v), 0.16 + 0.84 * v ** 0.8], id);
          continue;
        }
        const root = way(u), ahead = root.clone().sub(way(u - 0.12)).normalize();
        const outward = root.clone().sub(heart);
        outward.y /= form.half / form.wide;
        outward.normalize();
        const side = V(-ahead.z, 0, ahead.x).normalize(), last = k === 0 || k === 5;
        const axis = ahead.clone().multiplyScalar(0.8).addScaledVector(outward, 0.45)
          .addScaledVector(side, last ? 0 : s * (0.65 + 0.5 * hash(n, 3)));
        axis.y += habit === 3 ? 0.35 : 0.2 + 0.25 * hash(n, 4);
        // The twigs of a birch arch out before they hang. Hung straight from the
        // boughs they would leave gaps between them, like the fronds of a palm.
        if (habit === 1) axis.multiplyScalar(0.7).add(V(0, t > 0.6 && last ? 0.1 : -0.3 - 0.35 * hash(n, 7), 0));
        if (habit === 3) axis.y *= 0.7;
        axis.normalize();
        const length = [0.46, t > 0.6 && last ? 0.45 : 0.6, 0, 0.37][habit] * (0.82 + 0.36 * hash(n, 5)) * (fine ? 1 : 1.34);
        // Start inside the fork, not on its bark. The larger sprays of the
        // coarse crown start further back and end at the same outline.
        root.addScaledVector(axis, (fine ? -0.06 : -0.24) * length);
        spray(root, axis, length, length * [0.98, 0.95, 0, 1.25][habit], hash(n, 6) * PI, (habit === 1 ? 0.1 : -0.06) * length, (p) => {
          const n = p.clone().sub(heart);
          n.y /= form.half / form.wide;
          const depth = min(1, n.length() / form.wide);
          const lift = Math.abs(p.y - root.y);
          n.normalize().addScaledVector(axis, 0.35);
          return [n, (0.24 + 0.76 * depth * depth) * (0.88 + 0.5 * lift)];
        }, id);
      }
    }
  }
  for (const [i, { xyz, normal }] of shapes.entries()) {
    g.setAttribute(["position", "birch", "spruce", "pine"][i], new T.Float32BufferAttribute(xyz, 3));
    g.setAttribute("form" + i, new T.BufferAttribute(new Int8Array(normal), 4, true));
  }
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.boundingSphere = new T.Sphere(V(0, 0, 0), 1.65);
  return g;
}
