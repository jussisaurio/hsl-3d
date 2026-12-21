import { coachFinish } from "./domain/vehicle-finishes.js";
import * as T from "three";

// Build each variant once per worker. The assembler copies these immutable
// templates into the existing carriage batch. Reverse rows use the same trim.
// A continuous L profile joins the cushion and shell. The top seam is
// buried inside the head pad. The side cheeks close the two ends.
function templates(facing) {
  const profile = [
    [0.22, -0.105],
    [-0.235, -0.105],
    [-0.297, 0.61],
    [-0.206, 0.61],
    [-0.152, 0],
    [0.22, 0],
  ];
  const point = (i, side) => [
    side * 0.217,
    profile[i][1],
    profile[i][0] * facing,
  ];
  const shell = [],
    fabric = [];
  function triangle(out, a, b, c) {
    out.push(...a, ...(facing < 0 ? b : c), ...(facing < 0 ? c : b));
  }
  for (const i of [0, 1, 3, 4, 5]) {
    const target = i < 2 ? shell : fabric,
      next = (i + 1) % profile.length;
    const a = point(i, -1),
      b = point(i, 1),
      c = point(next, 1),
      d = point(next, -1);
    triangle(target, a, b, c);
    triangle(target, a, c, d);
  }
  for (const side of [-1, 1]) {
    for (const [a, b, c] of [
      [0, 1, 4],
      [4, 5, 0],
      [1, 2, 3],
      [3, 4, 1],
    ]) {
      triangle(
        shell,
        point(a, side),
        point(side < 0 ? b : c, side),
        point(side < 0 ? c : b, side),
      );
    }
  }
  function surface(points) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    const uv = [];
    for (let i = 0; i < points.length; i += 18)
      uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }
  const pad = new T.ExtrudeGeometry(
    new T.Shape(
      [
        [-0.219, -0.046],
        [0.219, -0.046],
        [0.219, 0.02],
        [0.181, 0.045],
        [-0.181, 0.045],
        [-0.219, 0.02],
      ].map(([x, y]) => new T.Vector2(x, y)),
    ),
    { depth: 0.116, bevelEnabled: false },
  ).translate(0, 0, -0.058);
  const path = new T.CatmullRomCurve3(
    [
      [-0.134, 0.646],
      [-0.134, 0.696],
      [-0.114, 0.724],
      [0, 0.73],
      [0.114, 0.724],
      [0.134, 0.696],
      [0.134, 0.646],
    ].map(([x, y]) => new T.Vector3(x, y, 0)),
  );
  const grip = new T.TubeGeometry(path, 5, 0.018, 3);
  return { shell: surface(shell), panel: surface(fabric), pad, grip };
}
const variants = new Map();
export function addSeat(part, { x, y, z, facing }, style) {
  if (!variants.has(facing)) variants.set(facing, templates(facing));
  const { shell, panel, pad, grip } = variants.get(facing);
  const back = z - 0.253 * facing;
  part(shell, x, y, z, style.shell, coachFinish.moulding);
  part(panel, x, y, z, style.fabric, coachFinish.upholstery);
  part(pad, x, y + 0.624, back, style.pad, coachFinish.pad);
  part(grip, x, y, back, "#a9b5b9", coachFinish.grip);
}
