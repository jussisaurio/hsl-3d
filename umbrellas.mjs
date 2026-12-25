import { mover } from "./presentation/mover.js";
import { shelterLayout } from "./domain/shelter.js";
import { mapLens } from "./domain/projection.js";
import { shoulderTwist, weightShift } from "./domain/pedestrian-rig.js";
import * as T from "three";

// Local origin is the left hand. Tilt the shaft back toward the head.
const grip = [-1, -0.18, 1.24, 0.235];
const shades = [
  0x334560, 0x227e81, 0xcd3847, 0x4165a0, 0xf3b22f, 0x774a73, 0x343338,
];
function canopy() {
  const pos = [],
    colors = [];
  function triangle(a, b, c, k) {
    pos.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++) colors.push(k, k, k);
  }
  function quad(a, b, c, d, k) {
    triangle(a, b, c, k);
    triangle(a, c, d, k);
  }
  function point(i, r, h) {
    const t = (i * Math.PI) / 8;
    return [Math.sin(t) * r, h, Math.cos(t) * r];
  }
  for (let i = 0; i < 16; i++) {
    const light = 0.77 + 0.14 * Math.cos((i * Math.PI) / 8) + 0.045 * (i % 2);
    const rim = (j) => point(j, j % 2 ? 0.477 : 0.512, j % 2 ? 0.665 : 0.636);
    const shoulder = (j) => point(j, 0.327, 0.812);
    triangle([0, 0.87, 0], shoulder(i), shoulder(i + 1), light + 0.15);
    quad(shoulder(i), rim(i), rim(i + 1), shoulder(i + 1), light);
    const edge = (j) => point(j, j % 2 ? 0.477 : 0.512, j % 2 ? 0.655 : 0.626);
    quad(rim(i), edge(i), edge(i + 1), rim(i + 1), 0.29);
    if (i % 2 === 0) {
      quad(
        point(i - 0.035, 0.51, 0.637),
        point(i + 0.035, 0.51, 0.637),
        point(i + 0.05, 0.326, 0.814),
        point(i - 0.05, 0.326, 0.814),
        0.44,
      );
    }
  }
  for (let i = 0; i < 16; i += 4) {
    for (const [lo, hi, r] of [
      [-0.08, 0.069, 0.021],
      [0.069, 0.909, 0.008],
    ]) {
      quad(
        point(i, r, lo),
        point(i + 4, r, lo),
        point(i + 4, r, hi),
        point(i, r, hi),
        0.21,
      );
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.rotateX(-0.168);
  geo.rotateZ(-0.125);
  return geo;
}

export function umbrellas(compact, roofAt) {
  const mesh = new T.InstancedMesh(
    canopy(),
    mover(new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })),
    compact ? 48 : 96,
  );
  mesh.name = "Rain umbrellas";
  mesh.frustumCulled = mesh.visible = false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const palette = shades.map((c) => new T.Color(c)),
    matrix = new T.Matrix4();
  mesh.setColorAt(0, palette[0]);
  mesh.instanceColor.setUsage(T.DynamicDrawUsage);
  let probability;
  function begin(strength, day) {
    probability = 0.76 * strength;
    mesh.material.color.setScalar(0.23 + 0.77 * day);
    mesh.count = 0;
    mesh.visible = false;
  }
  function carry(p, base, { c, s, lift }, eye, near = mapLens.near) {
    const distance = Math.sqrt(
      (p.px - eye.x) ** 2 +
        (p.pz - eye.z) ** 2 +
        Math.max(base - eye.y, eye.y - base - 1.9, 0) ** 2,
    );
    if (
      distance > 105 ||
      (p.locked && !p.watch) ||
      p.seated ||
      p.riding ||
      p.seller ||
      p.grip ||
      p.market ||
      (p.attendance * 73.37) % 1 >= probability ||
      mesh.count >= mesh.instanceMatrix.count ||
      distance < near + 0.6
    )
      return;
    if (roofAt(p.px, p.pz, true) > base + 1.6) return;
    if (p.shelters && p.raise <= 0.42)
      for (const q of p.shelters) {
        const x = p.px - q.x,
          z = p.pz - q.z;
        if (
          Math.abs(x * q.c + z * q.s) < shelterLayout.umbrella.halfLength &&
          Math.abs(z * q.c - x * q.s) < shelterLayout.umbrella.halfDepth
        )
          return;
      }
    // Same gait sway, torso twist, ground correction and yaw as the crowd shader.
    const phase = p.phase * 2 * Math.PI;
    const turn = -shoulderTwist * Math.cos(phase) * p.walk;
    const x = grip[1] + weightShift * Math.sin(phase) * p.walk + turn * grip[3];
    const z = grip[3] - turn * grip[1];
    const open =
      T.MathUtils.smoothstep(distance, near + 0.6, near + 1.1) *
      (1 - T.MathUtils.smoothstep(distance, 85, 105));
    matrix.set(
      c * open,
      0,
      s * open,
      p.px + c * x + s * z,
      0,
      p.size * open,
      0,
      base + (grip[2] + lift - 0.018) * p.size,
      -s * open,
      0,
      c * open,
      p.pz - s * x + c * z,
      0,
      0,
      0,
      1,
    );
    mesh.setMatrixAt(mesh.count, matrix);
    mesh.setColorAt(
      mesh.count++,
      palette[Math.floor(p.attendance * 271) % palette.length],
    );
    return grip;
  }
  function finish() {
    if (!mesh.count) return;
    mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
    mesh.visible = true;
  }
  function dispose() {
    mesh.removeFromParent();
    mesh.dispose();
    mesh.geometry.dispose();
    mesh.material.dispose();
  }
  return { mesh, begin, carry, finish, dispose };
}
