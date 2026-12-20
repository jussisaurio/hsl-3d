import { cabinRange } from "./domain/fleet-detail.js";
import * as T from "three";
import { train } from "./domain/train.js";
import { trainCushion } from "./train-cushion.js";
import { rider } from "./passengers.js";

// Approximate the three-plus-two bays in Kallerna's 2020 Sm5 photographs.
// The outer shell, internal wall liners and glazing share the same openings.
export function carriage({ box, part, car }) {
  const {
    lo,
    hi,
    centre: center,
    doors,
    cab,
    joint,
    rows,
    banks,
    monitor,
    doorWidth,
  } = car;
  const len = hi - lo;
  const stone = "#d4d1c9",
    grey = "#898688",
    inox = "#a7a5a0",
    rubber = "#242326",
    plum = "#792635";
  const slab = (x, y, z, w, h, d, c, k = 31, rx = 0, rz = 0) =>
    box(x, y, z, w, h, d, c, 0, k, rx, rz);
  // Terminate both ends inside the headrest mount. Spend the same
  // tessellation on the exposed arc on both sides of every aisle.
  const handles = new Map();
  const arc = 1.4 * Math.PI;
  for (const side of [-1, 1])
    handles.set(
      side,
      new T.TorusGeometry(0.081, 0.012, 5, 14, arc).rotateZ(
        (side < 0 ? Math.PI : 0) - arc / 2,
      ),
    );
  const pads = new Map();
  for (const facing of [-1, 1]) {
    const orient = (g) => (facing > 0 ? g : g.rotateY(Math.PI));
    pads.set(facing, {
      seat: orient(trainCushion(0.454, 0.456, 0.102, -Math.PI / 2)),
      back: orient(trainCushion(0.457, 0.677, 0.067, -0.113)),
      head: orient(trainCushion(0.326, 0.263, 0.119, -0.085)),
      seam: orient(new T.PlaneGeometry(0.358, 0.008)),
    });
  }
  const tubes = new Map();
  function tube(x, y, z, r, h, c = inox) {
    const key = r + "/" + h;
    let g = tubes.get(key);
    if (!g) {
      g = new T.CylinderGeometry(r, r, h, 8, 1, true);
      tubes.set(key, g);
    }
    part(g, x, y, z, c, 35);
  }
  const pane = (s, x, y, z, w, h) =>
    part(
      new T.PlaneGeometry(w, h).rotateY((s * Math.PI) / 2),
      s * x,
      y,
      z,
      "#344356",
      13,
    );
  slab(0, 0.761, center, 3.15, 0.202, len, "#77767a", 32);
  slab(0, 3.09, center, 3.17, 0.11, len, stone);
  slab(0, 2.994, center, 0.26, 0.09, len, "#b7b3aa");
  for (let z = lo + 0.08; z < hi - 0.25; z += 1.69) {
    const d = Math.min(1.57, hi - z - 0.06);
    slab(0, 2.944, z + d / 2, 0.165, 0.04, d, "#fff2cd", 36);
  }
  for (const s of [-1, 1]) {
    slab(s * 0.337, 3.007, center, 0.405, 0.07, len, stone, 37);
    slab(s * 1.21, 2.987, center, 0.65, 0.119, len, stone, 31, 0, -s * 0.235);
    slab(s * 1.508, 2.922, center, 0.148, 0.35, len, stone);
    slab(s * 1.546, 1.228, center, 0.085, 0.735, len, stone);
    slab(s * 1.495, 1.549, center, 0.175, 0.064, len, inox);
    slab(s * 1.59, 1.108, center, 0.018, 0.76, len, "#8147af", 0);
    slab(s * 1.59, 1.51, center, 0.018, 0.056, len, "#ebedf4", 0);
    slab(s * 1.59, 2.922, center, 0.02, 0.376, len, rubber, 0);
    slab(s * 1.59, 1.592, center, 0.02, 0.11, len, rubber, 0);
    for (const z of doors) {
      for (const k of [-1, 1]) {
        const u = z + k * 0.395;
        slab(s * 1.555, 2.092, z + k * 0.78, 0.105, 2.437, 0.111, rubber);
        slab(s * 1.586, 1.086, u, 0.103, 0.921, 0.77, "#8147af", 0);
        slab(s * 1.586, 2.96, u, 0.103, 0.435, 0.77, "#8147af", 0);
        for (const f of [-1, 1])
          slab(
            s * 1.58,
            2.143,
            u + 0.339 * f,
            0.116,
            1.207,
            0.11,
            "#8147af",
            0,
          );
        pane(s, 1.618, 2.144, u, 0.575, 1.215);
        slab(s * 1.491, 1.175, u, 0.049, 0.635, 0.773, "#747b84");
        tube(s * 1.186, 1.91, z + k * 0.95, 0.023, 2.1, "#e2af39");
        slab(s * 1.332, 2.49, z + k * 0.95, 0.308, 0.038, 0.038, inox, 35);
      }
      slab(s * 1.501, 2.843, z, 0.131, 0.207, 1.605, stone);
      slab(s * 1.496, 0.887, z, 0.19, 0.038, 1.57, "#e8c43c");
      slab(s * 1.608, 0.64, z, 0.074, 0.074, 1.56, "#ffd964", 0);
      slab(s * 1.621, 3.265, z, 0.046, 0.069, 1.6, "#98a2aa", 0);
    }
    let a = lo;
    for (const end of [...doors.map((z) => z - doorWidth / 2), hi]) {
      const span = end - a,
        mid = (a + end) / 2;
      const n = Math.max(1, Math.round(span / 1.94));
      pane(s, 1.59, 2.193, mid, span, 1.117);
      slab(s * 1.257, 2.677, mid, 0.506, 0.052, span, "#a6a4a1", 39);
      slab(s * 1.007, 2.679, mid, 0.046, 0.069, span, inox, 35);
      slab(s * 1.003, 2.712, mid, 0.035, 0.019, span, "#6b6964", 35);
      slab(s * 1.471, 2.747, mid, 0.111, 0.051, span, "#44413e", 35);
      slab(s * 1.487, 1.591, mid, 0.11, 0.031, span, "#49484c", 35);
      for (let i = 0; i <= n; i++) {
        const u = a + 0.079 + ((span - 0.158) * i) / n;
        slab(s * 1.526, 2.17, u, 0.155, 1.184, 0.157, rubber, 0);
        slab(s * 1.461, 2.186, u, 0.079, 1.203, 0.107, stone);
        slab(s * 1.252, 2.798, u, 0.535, 0.035, 0.038, inox, 35, 0, s * 0.389);
        slab(s * 1.34, 2.766, u, 0.044, 0.154, 0.04, inox, 35, 0, -s * 0.33);
        slab(s * 1.427, 2.71, u, 0.113, 0.09, 0.132, "#58595a", 35);
      }
      a = end + doorWidth;
    }
    slab(s * 1.389, 4.031, center, 0.082, 0.071, len, "#ebedf4", 0);
  }
  // Ceiling-hung route monitors over the three-seat side. The passenger
  // face points back towards its own bay, clear of the overhead shelves.
  for (const s of [-1, 1]) {
    const z = center + s * monitor;
    const x = -s * 0.673;
    for (const dx of [-0.126, 0.126]) tube(x + dx, 2.911, z, 0.017, 0.24, inox);
    slab(x, 2.607, z, 0.537, 0.502, 0.087, "#757776", 31);
    slab(x, 2.607, z + s * 0.045, 0.514, 0.478, 0.02, "#252523", 31);
    part(
      new T.PlaneGeometry(0.473, 0.437).rotateY(s > 0 ? 0 : Math.PI),
      x,
      2.607,
      z + s * 0.057,
      "#ffffff",
      43,
    );
    slab(x, 2.607, z - s * 0.047, 0.36, 0.226, 0.018, "#4f5355", 37);
  }
  // Diffuser guards, with a stepped seam between neighbouring lamps.
  for (let z = lo + 0.08; z < hi - 0.25; z += 1.69) {
    slab(0, 2.926, z, 0.196, 0.031, 0.064, "#999893", 35);
    for (const s of [-1, 1])
      // Only the underside of this flush ceiling seam faces the cabin.
      part(
        new T.PlaneGeometry(0.215, 0.017).rotateX(Math.PI / 2),
        s * 0.426,
        2.961,
        z,
        "#999893",
        35,
      );
  }
  // Suspended signs use the actual selected vehicle's destination map.
  for (const z of doors) {
    for (const s of [-1, 1]) {
      const u = z + s * 1.013;
      slab(0, 2.923, u, 1.402, 0.139, 0.123, stone);
      slab(0, 2.842, u, 1.358, 0.027, 0.108, inox, 35);
      slab(0, 0.87, u, 1.31, 0.024, 0.316, "#867563", 44);
      slab(0, 2.669, u, 1.048, 0.236, 0.093, rubber);
      for (const x of [-0.386, 0.386]) tube(x, 2.89, u, 0.019, 0.283);
      part(
        new T.PlaneGeometry(0.984, 0.181).rotateY(s > 0 ? 0 : Math.PI),
        0,
        2.673,
        u + s * 0.05,
        "#ffffff",
        42,
      );
      for (const sign of [-1, 1]) {
        slab(sign * 1.074, 1.909, u, 0.85, 2.08, 0.067, "#bdb5a8", 45);
        slab(sign * 0.662, 1.91, u, 0.043, 2.071, 0.083, inox, 35);
        slab(
          sign * 1.187,
          2.293,
          u + s * 0.052,
          0.117,
          0.146,
          0.039,
          "#f0ebdc",
        );
        slab(
          sign * 1.187,
          2.293,
          u + s * 0.074,
          0.083,
          0.061,
          0.009,
          "#218764",
        );
      }
    }
  }
  for (const end of [lo, hi]) {
    if (cab && Math.sign(end - center) === cab)
      slab(0, 1.932, end, 3.11, 2.16, 0.114, stone);
    else {
      for (const s of [-1, 1]) {
        slab(s * 1.047, 1.962, end, 0.997, 2.187, 0.085, stone);
        slab(s * 0.55, 1.917, end, 0.051, 2.09, 0.091, inox, 35);
      }
      slab(0, 2.935, end, 1.114, 0.213, 0.129, grey);
    }
  }
  if (joint != null) {
    const u = joint;
    for (const s of [-1, 1]) {
      slab(s * 1.031, 2.015, u, 0.898, 3.373, 0.448, rubber, 40);
      for (const k of [-1, 0, 1])
        slab(s * 1.49, 2.025, u + k * 0.132, 0.077, 3.349, 0.057, "#46505b", 0);
    }
    slab(0, 0.57, u, 1.23, 0.58, 0.458, grey);
    slab(0, 3.232, u, 1.21, 0.86, 0.46, grey);
  }
  // Facing pairs of benches leave the door pockets and the gangways clear.
  for (const { z, y, facing: f, places } of rows) {
    for (const { x, w } of banks) {
      slab(x, y - 0.165, z, w, 0.16, 0.41, "#373941");
      slab(x, y - 0.29, z, w * 0.62, 0.303, 0.205, "#48484c");
      slab(
        x,
        y + 0.277,
        z - f * 0.223,
        w,
        0.765,
        0.068,
        "#bcbabe",
        31,
        -f * 0.113,
      );
    }
    const pad = pads.get(f);
    for (const { x, slot: id, handle: side, occupied } of places) {
      part(pad.seat, x, y - 0.054, z, "#606073", 33);
      part(pad.back, x, y + 0.308, z - 0.174 * f, "#747382", 33);
      part(pad.head, x, y + 0.643, z - 0.157 * f, plum, 34);
      slab(x, y + 0.651, z - 0.22 * f, 0.321, 0.254, 0.052, plum, 34);
      part(pad.seam, x, y + 0.444, z - 0.119 * f, "#525263", 33);
      slab(x, y + 0.685, z - 0.252 * f, 0.294, 0.166, 0.064, "#bab8b4");
      if (side)
        part(
          handles.get(side),
          x + side * 0.18,
          y + 0.64,
          z - 0.22 * f,
          inox,
          35,
        );
      if (occupied) {
        rider(
          (g, a, b, c, colour, finish) => {
            const uv = g.attributes.uv;
            for (let k = 0; k < uv.count; k++)
              uv.setXY(k, id, g.attributes.position.getY(k));
            part(g, a, b, c, colour, finish === 15 ? 41 : finish);
          },
          x,
          y,
          z,
          f,
          id,
          false,
          true,
        );
      }
    }
  }
}

// The centre of a 75 m train can be well outside a window camera's
// normal culling radius. Rank the nearest point on its centreline.
export function detailedTrains(vehicles, selected, x, z, range, seated) {
  if (range >= cabinRange || (selected && selected.mode !== "train")) return [];
  const picks = [];
  if (selected && Math.hypot(selected.x - x, selected.z - z) < 68)
    picks.push(selected);
  if (range >= 60) return picks;
  const heading = selected ? (-selected.angle * Math.PI) / 180 : 0;
  let first,
    second,
    score = Infinity,
    runner = Infinity;
  for (const v of vehicles) {
    if (v.mode !== "train" || v === selected) continue;
    const dx = v.x - x,
      dz = v.z - z;
    if (Math.abs(dx) > 68 || Math.abs(dz) > 68) continue;
    const a = (-v.angle * Math.PI) / 180;
    const along = Math.max(
      -train.length / 2,
      Math.min(train.length / 2, dx * Math.sin(a) + dz * Math.cos(a)),
    );
    const u = dx - along * Math.sin(a),
      w = dz - along * Math.cos(a);
    let d = Math.hypot(u, w);
    if (d > (selected ? 20 : 26)) continue;
    // The window camera looks towards the positive local X side.
    if (seated && selected && u * Math.cos(heading) - w * Math.sin(heading) < 0)
      d += 6;
    if (d < score) {
      second = first;
      runner = score;
      first = v;
      score = d;
    } else if (d < runner) {
      second = v;
      runner = d;
    }
  }
  if (first) picks.push(first);
  if (second && picks.length < 2) picks.push(second);
  return picks;
}
