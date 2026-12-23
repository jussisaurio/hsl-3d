import { coachFinish, vehicleFinish } from "./domain/vehicle-finishes.js";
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
  const sectors = 28;
  // The steered wheel carries its hub proud of the rim. The driven pair is
  // deeply dished. The body is cut away, so the whole face sits in the arch.
  const dish = front ? 0.002 : -0.092;
  const lip = 0.026;
  // Radius, lateral offset, finish of the band leading to the next ring.
  const section = [
    [nominalRadius, gear.inner, "#1c1c1f"],
    [nominalRadius, gear.outer - 0.03, "#0b0b0c"],
    [0.524, gear.outer, "#1d1d1f"],
    [0.492, 0.02, "#232326"],
    [0.4, 0.028, "#18181b"],
    [0.322, 0.012, "#5f6871"],
    [0.312, lip, "#c4cbd0"],
    [0.287, lip - 0.006, "#7b858e"],
    [0.258, dish, "#929ca7"],
    [0.121, dish, "#646d77"],
    [0.103, front ? 0.044 : -0.03, front ? "#b8c2ca" : "#414650"],
  ];
  // Turned lip, housing and its back wall behind the cut in the panel.
  const housing = [
    [0.611, 0.004, "#14171a"],
    [0.606, 0.032, "#22262a"],
    [0.593, 0.03, "#090b0d"],
    [0.593, -0.31],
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
    // A coarse disc closes the back, which only shows below the skirt.
    if (i % 4 === 0)
      triangle(
        "#13151a",
        radial(nominalRadius, gear.inner, (tau * (i + 4)) / sectors),
        radial(nominalRadius, gear.inner, a),
        [gear.inner, 0, 0],
      );
    const [r, d, material] = section.at(-1);
    triangle(material, radial(r, d, a), radial(r, d, b), [d, 0, 0]);
    if (Math.abs(((i + 0.5) / sectors + 0.5) % 1 - 0.5) > 0.29) continue;
    // The well ends in a coarse dark wall behind the tyre.
    if (i % 2 === 0)
      triangle("#060708", radial(0.606, -0.31, a), radial(0.606, -0.31, (tau * (i + 2)) / sectors), [-0.31, 0, 0], arch);
    for (let j = 1; j < housing.length; j++) {
      const [r, d, material] = housing[j - 1], [radius, depth] = housing[j];
      const q = radial(r, d, b), u = radial(radius, depth, a);
      triangle(material, radial(r, d, a), q, u, arch);
      triangle(material, q, radial(radius, depth, b), u, arch);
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
    for (let j = 0; j < 5; j++) {
      const u = (tau * j) / 5,
        v = (tau * (j + 1)) / 5;
      const p = ring(pin, 0.025, 0.025, 0, u),
        q = ring(pin, 0.025, 0.025, 0, v);
      const f = ring(pin, 0.018, 0.018, 0.024, u),
        g = ring(pin, 0.018, 0.018, 0.024, v);
      triangle("#535964", p, q, f);
      triangle("#535964", q, g, f);
      if (j > 0 && j < 4) triangle("#d3d6d4", ring(pin, 0.018, 0.018, 0.024, 0), f, g);
    }
    for (let j = 1; j < 5; j++)
      triangle(
        "#222932",
        ring(hole, 0.033, 0.044, 0, 0),
        ring(hole, 0.033, 0.044, 0, (tau * j) / 6),
        ring(hole, 0.033, 0.044, 0, (tau * (j + 1)) / 6),
      );
  }
  emit(rolling, coachFinish.wheel);
  emit(arch, vehicleFinish.rubber);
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
