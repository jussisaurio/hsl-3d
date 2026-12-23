import * as T from "three";

// One topology carries three habits: a broadleaf dome, a spruce and a pine.
// The vertex shader picks one, so a mixed park stays a single draw.
// Local coordinates use the crown radius horizontally and the estimated
// half-height vertically. The ground is at -1.143.
const limbs = 20, golden = 2.39996;
const { cos, sin, sqrt, max, min, PI } = Math;
const hash = (a, b) => {
  const v = sin(a * 12.9898 + b * 78.233 + 4.1) * 43758.5453;
  return v - Math.floor(v);
};
const V = (x, y, z) => new T.Vector3(x, y, z);

// A limb ends in a clump of foliage. `reach` is its distance from the bole.
function limb(habit, i) {
  const t = (i + 0.5) / limbs, a = i * golden + 0.5 * hash(i, 1);
  const inner = i % 5 === 4 ? 0.4 : 1;
  let y, reach, rise, size;
  if (habit === 1) {
    y = -0.8 + 1.63 * t;
    reach = 0.9 * (1 - t) ** 0.8 * (0.84 + 0.3 * hash(i, 2));
    rise = -0.12 * reach;
    size = 0.1 + 0.34 * reach;
  } else if (habit === 2) {
    y = 0.02 + 0.68 * t;
    reach = 0.76 * inner * sqrt(max(0.02, 1 - ((t - 0.3) / 0.74) ** 2)) * (0.75 + 0.45 * hash(i, 2));
    rise = 0.07 + 0.13 * reach;
    size = 0.35 + 0.1 * hash(i, 3);
  } else {
    y = -0.33 + 1.02 * t + 0.07 * hash(i, 4);
    const h = (y + 0.02) / (y > 0 ? 0.76 : 0.55);
    reach = 0.76 * inner * sqrt(max(0.02, 1 - h * h)) * (0.86 + 0.28 * hash(i, 2));
    rise = 0.12 + 0.52 * reach;
    size = 0.35 + 0.12 * hash(i, 3);
  }
  const out = V(cos(a), 0, sin(a));
  const end = out.clone().multiplyScalar(reach).setY(y);
  return { t, a, out, end, reach, size, foot: max(habit === 2 ? -0.1 : -0.66, y - rise) };
}
const bole = (habit, y) => {
  const s = habit === 1 ? 0.15 : 1, top = max(0, y + 1.143);
  return V(s * 0.065 * sin(2.6 * top), y, s * 0.06 * (sin(3.1 * top + 0.7) - 0.644));
};

// The wooden skeleton of a broadleaf crown, for lights wound around it.
export function skeleton() {
  return Array.from({ length: limbs }, (_, i) => {
    const { out, end, foot } = limb(0, i), start = bole(0, foot);
    const elbow = start.clone().lerp(end, 0.45).addScaledVector(V(-out.z, 0, out.x), 0.12 * (hash(i, 5) - 0.5));
    elbow.y -= 0.06;
    return [start, elbow, end];
  });
}
export const trunkAt = (y) => bole(0, y);

export function crownMesh(fine = true) {
  const shapes = [0, 1, 2].map(() => ({ xyz: [], normal: [] }));
  const uv = [], index = [], mark = fine ? 0 : 64;
  for (const [habit, { xyz, normal }] of shapes.entries()) {
    // Crowns stretch to their height. Compensate, or leaves would too.
    const tall = habit ? 2.4 : 1.7;
    // Heights and foliage clumps differ. Indices and texture coordinates
    // must not, because all three share them.
    const first = habit === 0;
    function vertex(p, n, shade, u, v) {
      xyz.push(p.x, p.y, p.z);
      const s = 127 / (n.length() || 1);
      normal.push(n.x * s, n.y * s, n.z * s, 127 * min(1, max(0, shade)));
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
        // Buttresses spread from the lowest rings into the pavement.
        const flare = root ? [0.075, 0.048, 0.012][j] ?? 0 : 0;
        for (let i = 0; i <= sides; i++) {
          const angle = (2 * PI * i) / sides, ridge = 0.5 + 0.5 * cos(5 * angle + 0.5 * sin(2 * angle));
          const n = tangent.clone().multiplyScalar(cos(angle)).addScaledVector(side, sin(angle));
          const p = centre.clone().addScaledVector(n, r + flare * ridge * ridge);
          if (flare) n.y += 0.3 + 6 * flare * ridge;
          vertex(p, n, 1, -2 + i / sides, distance * 1.6);
          if (first && i && j) {
            const b = base + i, a = b - sides - 1;
            index.push(a - 1, a, b, b, b - 1, a - 1);
          }
        }
      }
    }
    // Bend each spray along its length and shade it as part of its clump.
    function fan(root, tip, width, roll, arch, shade, id) {
      const base = count(), axis = tip.clone().sub(root);
      axis.y *= tall;
      axis.normalize();
      const right = V(axis.z, 0, -axis.x).normalize().applyAxisAngle(axis, roll);
      right.y /= tall;
      const rows = fine ? 2 : 1;
      for (let j = 0; j <= rows; j++) for (const u of [0, 1]) {
        const v = j / rows, p = root.clone().lerp(tip, v).addScaledVector(right, (u - 0.5) * width);
        p.y += arch * sin(PI * v);
        const [n, light] = shade(p, v);
        vertex(p, n, light, id + 0.02 + 0.96 * u, 0.015 + 0.97 * v);
        if (first && j && u) {
          const b = base + 2 * j;
          index.push(b - 2, b - 1, b, b - 1, b + 1, b);
        }
      }
    }
    const heights = fine ? [-1.23, -1.143, -1.07, -0.8, -0.5, -0.1, 0.3, habit ? 0.86 : 0.62] : [-1.16, -0.45, habit ? 0.7 : 0.45];
    const thick = habit === 1 ? 0.034 : 0.047;
    tube(heights.map((y) => [bole(habit, y), 0.003 + thick * 1.15 * max(0, (0.93 - y) / 2) ** 1.2]),
      fine ? 12 : 4, fine);
    for (let i = 0; i < limbs; i++) {
      const { t, out, end, size, foot, a } = limb(habit, i);
      const start = bole(habit, foot), cross = V(-out.z, 0, out.x);
      const elbow = start.clone().lerp(end, 0.45).addScaledVector(cross, 0.12 * (hash(i, 5) - 0.5));
      elbow.y += habit === 0 ? -0.06 : habit === 1 ? 0.02 : -0.03;
      const r = (habit === 1 ? 0.008 : 0.018) * (1.1 - 0.75 * t);
      if (fine) tube([[start, r], [elbow, r * 0.72], [end, r * 0.3]], 4);
      else if (i % 3 === 0) tube([[start, r * 1.3], [end, r * 0.5]], 3);
      const centre = V(0, habit === 2 ? 0.35 : 0.05, 0);
      for (let j = 0; j < 6; j++) {
        // The coarse crown keeps every other spray of a clump.
        if (!fine && j % 2) continue;
        const id = (i * 7 + j * 5) % 32;
        let root, tip, width, roll, arch, shade;
        if (habit === 1) {
          // Each tier overlaps the one below like shingles.
          const b = a + (j * PI) / 3 + 0.5 * hash(i, j + 9);
          const reach = 0.93 * (1 - t) ** 0.8 * (0.8 + 0.34 * hash(j, i)) + 0.05;
          const y = end.y + 0.07 * (hash(i, j + 20) - 0.5);
          root = V(0.02 * cos(b), y + 0.1 * reach, 0.02 * sin(b));
          tip = V(reach * cos(b), y - 0.24 * reach - 0.03, reach * sin(b));
          width = 0.12 + 0.8 * reach;
          roll = j % 2 ? 0.55 : -0.45;
          arch = 0.07 * reach;
          shade = (p, v) => [V(cos(b), 0.75 - 0.3 * v, sin(b)), 0.2 + 0.8 * v ** 0.8];
        } else {
          const k = j + 0.5, up = 1 - k / 3, ring = sqrt(1 - up * up), b = j * golden + i;
          const d = V(ring * cos(b), up, ring * sin(b));
          const outward = end.clone().sub(centre).normalize();
          d.addScaledVector(outward, 0.7);
          d.y = d.y * (habit === 2 ? 0.45 : 1) + 0.12;
          d.normalize();
          const n = d.clone().setY(d.y / tall);
          root = end.clone().addScaledVector(n, -0.32 * size);
          tip = end.clone().addScaledVector(n, size * 1.05);
          width = size * (1.25 + 0.3 * hash(i, j + 30));
          roll = hash(i, j + 40) * PI;
          arch = 0.07 / tall;
          shade = (p) => {
            const clump = p.clone().sub(end).multiply(V(1, tall, 1)), n = p.clone().sub(centre);
            n.y /= 0.85;
            const depth = min(1, n.length()), lift = clump.y / size;
            n.normalize().addScaledVector(clump.normalize(), 0.75);
            return [n, (0.28 + 0.72 * depth * depth) * (0.8 + 0.34 * lift)];
          };
        }
        if (!fine) {
          width *= 1.35;
          root.lerp(tip, -0.12);
          tip.lerp(root, -0.08);
        }
        fan(root, tip, width, roll, arch, shade, id);
        if (fine && j % 2) tube([[elbow, r * 0.5], [root.clone().lerp(tip, 0.4), r * 0.16]], 3);
      }
    }
  }
  const g = new T.BufferGeometry();
  const put = (name, values, size) => g.setAttribute(name, new T.Float32BufferAttribute(values, size));
  for (const [i, { xyz, normal }] of shapes.entries()) {
    put(["position", "spruce", "pine"][i], xyz, 3);
    g.setAttribute("form" + i, new T.BufferAttribute(new Int8Array(normal), 4, true));
  }
  put("uv", uv, 2);
  g.setIndex(index);
  g.boundingSphere = new T.Sphere(V(0, 0, 0), 1.65);
  return g;
}
