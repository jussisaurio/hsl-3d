import { coachFinish } from "./domain/vehicle-finishes.js";
import * as T from "three";

// Revolve the tyre and rim around a local +X axle. The front wheel has
// a convex cap, the rear wheel a dished centre. Offsets are measured
// from the body side, so even the recessed dish clears the livery.
export function busWheel(part, side, flank, z, front, gear) {
  // Reference mesh dimensions in metres. Scale radial features together.
  const nominalRadius = 0.533;
  const rolling = new Map(),
    arch = new Map();
  const scale = gear.radius / nominalRadius;
  function triangle(color, a, b, c, mats = rolling) {
    if (!mats.has(color)) mats.set(color, []);
    mats.get(color).push(...a, ...b, ...c);
  }
  const tau = Math.PI * 2;
  function radial(radius, depth, angle) {
    return [depth, radius * Math.cos(angle), radius * Math.sin(angle)];
  }
  const sectors = 20;
  const dish = front ? 0.114 : 0.048;
  const lip = front ? 0.132 : 0.143;
  // Radius, lateral offset, finish of the band leading to the next ring.
  const section = [
    [nominalRadius, gear.inner, "#242326"],
    [nominalRadius, gear.outer, "#09090a"],
    [0.523, 0.014, "#19191a"],
    [nominalRadius, 0.023, "#28282a"],
    [nominalRadius, 0.049, "#212125"],
    [0.512, 0.093, "#393839"],
    [0.461, 0.107, "#29292d"],
    [0.348, 0.104, "#15161b"],
    [0.315, 0.093, "#78828c"],
    [0.311, lip, "#c4cbd0"],
    [0.283, lip - 0.003, front ? "#9aa3ae" : "#414954"],
    [0.25, dish, "#929ca7"],
    [0.121, dish, "#646d77"],
    [0.103, front ? 0.152 : 0.106, front ? "#b8c2ca" : "#414650"],
  ];
  for (let i = 0; i < sectors; i++) {
    const a = (tau * i) / sectors,
      b = (tau * (i + 1)) / sectors;
    for (let j = 1; j < section.length; j++) {
      const [r, d, material] = section[j - 1],
        [radius, depth] = section[j];
      const p = radial(r, d, a),
        q = radial(r, d, b),
        u = radial(radius, depth, a),
        v = radial(radius, depth, b);
      triangle(material, p, q, u);
      triangle(material, q, v, u);
    }
    triangle(
      "#13151a",
      radial(nominalRadius, gear.inner, b),
      radial(nominalRadius, gear.inner, a),
      [gear.inner, 0, 0],
    );
    const [r, d, material] = section.at(-1);
    triangle(material, radial(r, d, a), radial(r, d, b), [d, 0, 0]);
    // Shadowed wheel well with a narrow turned-over rubber lip.
    if (i < sectors / 4 || i >= (3 * sectors) / 4) {
      const p = radial(0.6, 0.026, a),
        q = radial(0.6, 0.026, b);
      const u = radial(0.519, 0.025, a),
        v = radial(0.519, 0.025, b);
      triangle("#0c1118", p, q, u, arch);
      triangle("#0c1118", q, v, u, arch);
      const f = radial(0.593, 0.045, a),
        g = radial(0.593, 0.045, b);
      triangle("#43474a", p, q, f, arch);
      triangle("#43474a", q, g, f, arch);
    }
  }
  // Dark ventilation apertures and alternating
  // bolt heads. Combine all hardware of like finish before batching.
  for (let k = 0; k < 10; k++) {
    const a = (tau * k) / 10;
    const hole = radial(0.204, dish + 0.003, a);
    const pin = radial(0.145, dish, a + Math.PI / 10);
    const ring = (centre, r, w, h, ang) => {
      const u = r * Math.cos(ang),
        v = w * Math.sin(ang);
      return [
        centre[0] + h,
        centre[1] + u * Math.cos(a) - v * Math.sin(a),
        centre[2] + u * Math.sin(a) + v * Math.cos(a),
      ];
    };
    for (let j = 0; j < 6; j++) {
      const u = (tau * j) / 6,
        v = (tau * (j + 1)) / 6;
      const p = ring(pin, 0.025, 0.025, 0, u),
        q = ring(pin, 0.025, 0.025, 0, v);
      const f = ring(pin, 0.018, 0.018, 0.024, u),
        g = ring(pin, 0.018, 0.018, 0.024, v);
      triangle("#535964", p, q, f);
      triangle("#535964", q, g, f);
      if (j > 0 && j < 5) {
        triangle(
          "#222932",
          ring(hole, 0.033, 0.044, 0, 0),
          ring(hole, 0.033, 0.044, 0, u),
          ring(hole, 0.033, 0.044, 0, v),
        );
        triangle("#d3d6d4", ring(pin, 0.018, 0.018, 0.024, 0), f, g);
      }
    }
  }
  emit(rolling, coachFinish.wheel);
  emit(arch, 0);
  function emit(mats, finish) {
    for (const [color, vertices] of mats) {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
      g.setAttribute(
        "uv",
        new T.BufferAttribute(new Float32Array((2 * vertices.length) / 3), 2),
      );
      g.scale(1, scale, scale);
      g.computeVertexNormals();
      if (side < 0) g.rotateY(Math.PI);
      // The arch and its lip stay on the chassis as the rest spins.
      part(g, side * flank, gear.height, z, color, finish);
    }
  }
}
