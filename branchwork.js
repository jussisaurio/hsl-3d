import * as T from "three";

// Local coordinates use the Puuatlas crown radius horizontally and its
// estimated half-height vertically. The ground is at -1.143.
export function crownMesh() {
  const xyz = [],
    normal = [],
    uv = [],
    indices = [];
  const up = new T.Vector3(0, 1, 0);
  let seed = 903;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function vertex(p, n, u, v) {
    xyz.push(p.x, p.y, p.z);
    normal.push(n.x, n.y, n.z);
    uv.push(u, v);
  }
  function tube(path, sides) {
    let tangent = new T.Vector3(0, 0, 1);
    let distance = 0;
    for (let j = 0; j < path.length; j++) {
      const [center, r] = path[j];
      const axis = path[Math.min(path.length - 1, j + 1)][0]
        .clone()
        .sub(path[Math.max(0, j - 1)][0])
        .normalize();
      tangent.addScaledVector(axis, -tangent.dot(axis)).normalize();
      const side = axis.clone().cross(tangent);
      if (j) distance += center.distanceTo(path[j - 1][0]);
      const base = xyz.length / 3;
      for (let i = 0; i <= sides; i++) {
        const angle = (2 * Math.PI * i) / sides;
        const n = tangent
          .clone()
          .multiplyScalar(Math.cos(angle))
          .addScaledVector(side, Math.sin(angle));
        // Flare the original trunk rings into asymmetric buttresses.
        // Continuous bark UVs avoid seams where a root meets the bole.
        const flare = path === trunk ? ([0.083, 0.062, 0.015][j] ?? 0) : 0;
        const lobe = 5 * angle + 0.48 * Math.sin(2 * angle) + 0.22 * j;
        const ridge = 0.5 + 0.5 * Math.cos(lobe);
        const width =
          r * (1 + 0.095 * Math.sin(3 * angle + 0.42 * j)) +
          flare * ridge * ridge;
        const shading = n.clone();
        if (flare) {
          const q = (flare * ridge * Math.sin(lobe) * 3) / width;
          shading
            .addScaledVector(tangent, -Math.sin(angle) * q)
            .addScaledVector(side, Math.cos(angle) * q)
            .addScaledVector(axis, 0.23 + 0.31 * ridge)
            .normalize();
        }
        vertex(
          center.clone().addScaledVector(n, width),
          shading,
          -2 + i / sides,
          distance * 1.6,
        );
        if (i && j) {
          const b = base + i,
            a = b - sides - 1;
          indices.push(a - 1, a, b, b, b - 1, a - 1);
        }
      }
    }
  }
  // Fans grow along a parent branch. Two differently inclined sprays give
  // volume from street level, from above and between adjacent crowns.
  function fan(root, tip, width, roll) {
    const first = xyz.length / 3;
    const axis = tip.clone().sub(root).normalize();
    const right = axis.clone().cross(up).normalize().applyAxisAngle(axis, roll);
    for (const v of [0, 0.5, 1]) {
      const mid = root.clone().lerp(tip, v);
      mid.y += 0.043 * Math.sin(Math.PI * v);
      for (const u of [0, 1]) {
        const p = mid.clone().addScaledVector(right, (u - 0.5) * width);
        const n = p
          .clone()
          .addScaledVector(axis, 0.23)
          .addScaledVector(right, (u - 0.5) * 0.49)
          .normalize();
        vertex(p, n, u, v);
      }
    }
    for (const i of [first, first + 2])
      indices.push(i, i + 1, i + 2, i + 1, i + 3, i + 2);
  }
  const trunk = [];
  for (const [x, y, z, r] of [
    [0, -1.23, 0, 0.108],
    [0, -1.143, 0, 0.088],
    [0.002, -1.083, 0, 0.066],
    [-0.016, -0.81, 0.008, 0.052],
    [0.012, -0.59, 0.024, 0.044],
    [0.025, -0.32, -0.012, 0.035],
    [-0.02, -0.04, 0.02, 0.026],
    [0.024, 0.27, 0.005, 0.017],
    [0, 0.58, 0.04, 0.008],
    [0.025, 0.84, 0.025, 0.002],
  ])
    trunk.push([new T.Vector3(x, y, z), r]);
  tube(trunk, 20);
  for (let i = 0; i < 17; i++) {
    const t = i / 17,
      angle = i * 2.39996 + 0.28 * random();
    const radial = new T.Vector3(Math.cos(angle), 0, Math.sin(angle));
    const cross = radial.clone().cross(up);
    const start = trunk[4 + Math.floor(t * 4)][0].clone();
    const radius = 0.56 * Math.sqrt(1 - t * t) + random() * 0.13;
    const elbow = start
      .clone()
      .addScaledVector(radial, radius * 0.32)
      .addScaledVector(cross, 0.14 * random() - 0.07);
    const end = radial
      .clone()
      .multiplyScalar(radius)
      .addScaledVector(cross, 0.17 * random() - 0.085);
    end.y = -0.32 + 0.98 * t + 0.17 * random();
    elbow.y = Math.max(start.y + 0.055, end.y - 0.16);
    const knee = elbow
      .clone()
      .lerp(end, 0.58)
      .addScaledVector(cross, 0.11 * random() - 0.055);
    knee.y += 0.09 * random() - 0.045;
    tube(
      [
        [start, 0.023 - 0.012 * t],
        [elbow, 0.018 - 0.008 * t],
        [knee, 0.011],
        [end, 0.004],
      ],
      5,
    );
    for (let j = 0; j < 4; j++) {
      const fork = j % 2 === 0 ? 1 : -1;
      const foot = j < 2 ? elbow : knee;
      const bud = foot
        .clone()
        .lerp(end, 0.58)
        .addScaledVector(cross, fork * (0.13 + 0.14 * random()));
      bud.y += 0.22 * random() - 0.054;
      tube(
        [
          [foot, 0.009],
          [bud, 0.0025],
        ],
        3,
      );
      const tip = bud
        .clone()
        .addScaledVector(radial, 0.26 + 0.22 * random())
        .addScaledVector(cross, 0.14 * fork);
      tip.y += 0.36 * random() - 0.09;
      const base = foot.clone().lerp(bud, 0.38);
      const roll = random() * Math.PI;
      fan(base, tip, 0.45 + 0.26 * random(), roll);
      tip.y += 0.14;
      fan(base, tip, 0.44 + 0.15 * random(), roll + 1.45);
    }
    const leader = end.clone().addScaledVector(radial, 0.22);
    leader.y += 0.25;
    fan(knee, leader, 0.48, angle);
    fan(knee, leader, 0.48, angle + 1.55);
  }
  const g = new T.BufferGeometry();
  for (const [name, values, stride] of [
    ["position", xyz, 3],
    ["normal", normal, 3],
    ["uv", uv, 2],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(values, stride));
  g.setIndex(indices);
  g.computeBoundingSphere();
  return g;
}

export function leafySpray() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const g = canvas.getContext("2d");
  let seed = 113;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Red is diffuse reflectance, green is a leaf normal perturbation and
  // blue separates branches from leaves for transmitted sunlight.
  function twig(x, y, tx, ty, w) {
    g.strokeStyle = "rgb(78,100,0)";
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(tx, ty);
    g.stroke();
  }
  twig(256, 510, 247, 42, 5);
  for (let j = 0; j < 19; j++) {
    const s = j % 2 ? 1 : -1;
    const base = 442 - 19 * j;
    const x =
      256 +
      s * (89 + 115 * random()) * (0.62 + 0.38 * Math.sin((j / 18) * Math.PI));
    const y = Math.max(51, base - 62 - 95 * random());
    twig(252, base, x, y, 2.4);
    for (let k = 0; k < 16; k++) {
      const t = 0.14 + 0.85 * random(),
        a = 252 + (x - 252) * t,
        b = base + (y - base) * t;
      const turn = (k % 2 ? 1 : -1) * random() * 1.34;
      const angle = Math.atan2(y - base, x - 252) + turn;
      const length = 19 + 25 * random(),
        w = length * (0.23 + 0.14 * random());
      const val = 90 + 89 * random() + 37 * t;
      g.save();
      g.translate(a, b);
      g.rotate(angle);
      for (const side of [-1, 1]) {
        g.beginPath();
        g.moveTo(0, 0);
        g.bezierCurveTo(-3, w * side, length * 0.46, w * side, length, 0);
        g.closePath();
        g.fillStyle =
          "rgb(" +
          Math.round(val + side * 24) +
          "," +
          Math.round(128 + side * 85 * Math.cos(angle)) +
          ",255)";
        g.fill();
      }
      g.restore();
    }
  }
  const tex = new T.CanvasTexture(canvas);
  tex.premultiplyAlpha = true;
  tex.anisotropy = 2;
  return tex;
}
