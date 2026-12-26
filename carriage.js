import { doorTrim } from "./train-door.js";
import { carriageFinish as material } from "./domain/carriage-materials.js";
import * as T from "three";
import { trainCushion } from "./train-cushion.js";
import { commuter, neighbours } from "./passengers.js";
import { trainCab } from "./train-cab.js";
import { backpack, newspaper } from "./cabin-clutter.js";
import { train } from "./domain/train.js";

// Approximate the three-plus-two bays in Kallerna's 2020 Sm5 photographs.
// The outer shell, internal wall liners and glazing share the same openings.
const company = new Map();
const besides = (layout) => {
  if (!company.has(layout)) company.set(layout, neighbours(layout.seats, { x: -0.6, z: layout.views.seat.eye.z - 1.4 }, 1));
  return company.get(layout);
};
const purple = { side: "#8147af", trim: "#ebedf4", door: "#8147af", head: "#792635", seat: "#606073", back: "#747382", seam: "#525263" };

export function carriage({ box, part, car, layout = train, fabric = purple, tag }) {
  const beside = besides(layout);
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
    windows,
  } = car;
  const len = hi - lo;
  const stone = "#d4d1c9",
    grey = "#898688",
    inox = "#a7a5a0",
    rubber = "#242326",
    plum = fabric.head;
  const slab = (x, y, z, w, h, d, c, k = material.lining, rx = 0, rz = 0) =>
    box(x, y, z, w, h, d, c, 0, k, rx, rz);
  // Terminate both ends inside the headrest mount. Only the handles around
  // the passenger's camera are ever large enough to need a fine tube.
  const handles = new Map();
  const arc = 1.4 * Math.PI;
  const close = (z) => Math.abs(z - layout.views.seat.eye.z) < 3;
  for (const side of [-1, 1])
    for (const fine of [true, false])
      handles.set(
        side * (fine ? 2 : 1),
        new T.TorusGeometry(0.081, 0.012, fine ? 9 : 4, fine ? 24 : 10, arc).rotateZ(
          (side < 0 ? Math.PI : 0) - arc / 2,
        ),
      );
  for (const handle of handles.values()) handle.name = "seat-handle";
  const pads = new Map();
  for (const facing of [-1, 1]) {
    const orient = (g) => (facing > 0 ? g : g.rotateY(Math.PI));
    const parts = {
      seat: orient(trainCushion(0.454, 0.456, 0.102, -Math.PI / 2)),
      back: orient(trainCushion(0.457, 0.677, 0.067, -0.113)),
      head: orient(trainCushion(0.326, 0.263, 0.119, -0.085)),
      seam: orient(new T.PlaneGeometry(0.358, 0.008)),
    };
    for (const [name, geometry] of Object.entries(parts)) geometry.name = name;
    pads.set(facing, parts);
  }
  const tubes = new Map();
  function tube(x, y, z, r, h, c = inox) {
    const key = r + "/" + h;
    let g = tubes.get(key);
    if (!g) {
      g = new T.CylinderGeometry(r, r, h, 8, 1, true);
      tubes.set(key, g);
    }
    part(g, x, y, z, c, material.metal);
  }
  const pane = (s, x, y, z, w, h, slides = 0) =>
    part(
      new T.PlaneGeometry(w, h).rotateY((s * Math.PI) / 2),
      s * x,
      y,
      z,
      "#344356",
      material.glass + slides,
    );
  // The wall below the windows. Doors that open leave a gap in it.
  const gaps = tag ? doors.map(({ lo, hi }) => [lo, hi]) : [], pieces = [];
  let start = lo;
  for (const [a, b] of [...gaps, [hi, hi]]) { pieces.push([(start + a) / 2, a - start]); start = b; }
  const wall = (x, y, w, h, c, k) => { for (const [z, d] of pieces) slab(x, y, z, w, h, d, c, k); };
  slab(0, 0.761, center, 3.15, 0.202, len, "#77767a", material.floor);
  slab(0, 3.09, center, 3.17, 0.11, len, stone);
  slab(0, 2.994, center, 0.26, 0.09, len, "#b7b3aa");
  for (let z = lo + 0.08; z < hi - 0.25; z += 1.69) {
    const d = Math.min(1.57, hi - z - 0.06);
    slab(0, 2.944, z + d / 2, 0.165, 0.04, d, "#fff2cd", material.lamp);
  }
  for (const s of [-1, 1]) {
    slab(s * 0.337, 3.007, center, 0.405, 0.07, len, stone, material.grille);
    slab(s * 1.21, 2.987, center, 0.65, 0.119, len, stone, material.lining, 0, -s * 0.235);
    slab(s * 1.508, 2.922, center, 0.148, 0.35, len, stone);
    wall(s * 1.546, 1.228, 0.085, 0.735, stone);
    wall(s * 1.495, 1.549, 0.175, 0.064, inox);
    // These three meet edge to edge. Seen from a distance, overlapping skins
    // of one shell fray, because no depth buffer tells them apart.
    wall(s * 1.59, 1.105, 0.018, 0.754, fabric.side, 0);
    wall(s * 1.59, 1.5095, 0.018, 0.055, fabric.trim, 0);
    slab(s * 1.59, 2.922, center, 0.02, 0.376, len, rubber, 0);
    wall(s * 1.59, 1.592, 0.02, 0.11, rubber, 0);
    for (const opening of doors) {
      const { z, width, leaves, panel, glass, stile } = opening;
      for (const { z: u, side: way, jamb, rail } of leaves) {
        const slides = tag?.(s, way) ?? 0;
        slab(s * 1.555, 2.092, jamb, 0.105, 2.437, 0.111, rubber);
        slab(s * 1.586, 1.086, u, 0.103, 0.921, panel, fabric.door, slides);
        slab(s * 1.586, 2.96, u, 0.103, 0.435, panel, fabric.door, slides);
        for (const f of [-1, 1])
          slab(
            s * 1.58,
            2.143,
            u + stile * f,
            0.116,
            1.207,
            0.11,
            fabric.door,
            slides,
          );
        pane(s, 1.618, 2.144, u, glass, 1.215, slides);
        slab(s * 1.491, 1.175, u, 0.049, 0.635, panel + 0.003, "#747b84", material.lining + slides);
        tube(s * 1.186, 1.91, rail, 0.023, 2.1, "#e2af39");
        slab(s * 1.332, 2.49, rail, 0.308, 0.038, 0.038, inox, material.metal);
      }
      slab(s * 1.501, 2.843, z, 0.131, 0.207, width - 0.015, stone);
      slab(s * 1.496, 0.887, z, 0.19, 0.038, width - 0.05, "#e8c43c");
      doorTrim(box, s, opening);
    }
    for (const { span, mid, posts } of windows) {
      pane(s, car.glassX, 2.193, mid, span, 1.117);
      // One layer of rods. The shader cuts the gaps and rounds each rod.
      for (const face of [-1, 1])
        part(
          new T.PlaneGeometry(0.506, span).rotateX((-face * Math.PI) / 2),
          s * 1.257, 2.677, mid, "#b4b3b0", material.rack,
        );
      slab(s * 1.007, 2.679, mid, 0.046, 0.069, span, inox, material.metal);
      slab(s * 1.003, 2.712, mid, 0.035, 0.019, span, "#6b6964", material.metal);
      slab(s * 1.471, 2.747, mid, 0.111, 0.051, span, "#8f8d89", material.metal);
      slab(s * 1.487, 1.591, mid, 0.11, 0.031, span, "#49484c", material.metal);
      for (const u of posts) {
        slab(s * 1.526, 2.17, u, 0.155, 1.184, 0.157, rubber, 0);
        slab(s * 1.461, 2.186, u, 0.079, 1.203, 0.107, stone);
        slab(s * 1.252, 2.798, u, 0.535, 0.035, 0.038, inox, material.metal, 0, s * 0.389);
        slab(s * 1.34, 2.766, u, 0.044, 0.154, 0.04, inox, material.metal, 0, -s * 0.33);
        slab(s * 1.427, 2.71, u, 0.113, 0.09, 0.132, "#58595a", material.metal);
      }
    }
    slab(s * 1.389, 4.031, center, 0.082, 0.071, len, fabric.trim, 0);
  }
  // Ceiling-hung route monitors over the three-seat side. The passenger
  // face points back towards its own bay, clear of the overhead shelves.
  for (const s of [-1, 1]) {
    const z = center + s * monitor;
    const x = -s * 0.673;
    for (const dx of [-0.126, 0.126]) tube(x + dx, 2.911, z, 0.017, 0.24, inox);
    slab(x, 2.607, z, 0.537, 0.502, 0.087, "#757776", material.lining);
    slab(x, 2.607, z + s * 0.045, 0.514, 0.478, 0.02, "#252523", material.lining);
    part(
      new T.PlaneGeometry(0.473, 0.437).rotateY(s > 0 ? 0 : Math.PI),
      x,
      2.607,
      z + s * 0.057,
      "#ffffff",
      material.monitor,
    );
    slab(x, 2.607, z - s * 0.047, 0.36, 0.226, 0.018, "#4f5355", material.grille);
  }
  // Diffuser guards, with a stepped seam between neighbouring lamps.
  for (let z = lo + 0.08; z < hi - 0.25; z += 1.69) {
    slab(0, 2.926, z, 0.196, 0.031, 0.064, "#999893", material.metal);
    for (const s of [-1, 1])
      // Only the underside of this flush ceiling seam faces the cabin.
      part(
        new T.PlaneGeometry(0.215, 0.017).rotateX(Math.PI / 2),
        s * 0.426,
        2.961,
        z,
        "#999893",
        material.metal,
      );
  }
  // Suspended signs use the actual selected vehicle's destination map.
  for (const { leaves } of doors) {
    for (const { side: s, partition: u } of leaves) {
      slab(0, 2.923, u, 1.402, 0.139, 0.123, stone);
      slab(0, 2.842, u, 1.358, 0.027, 0.108, inox, material.metal);
      slab(0, 0.87, u, 1.31, 0.024, 0.316, "#867563", material.threshold);
      slab(0, 2.669, u, 1.048, 0.236, 0.093, rubber);
      for (const x of [-0.386, 0.386]) tube(x, 2.89, u, 0.019, 0.283);
      part(
        new T.PlaneGeometry(0.984, 0.181).rotateY(s > 0 ? 0 : Math.PI),
        0,
        2.673,
        u + s * 0.05,
        "#ffffff",
        material.destination,
      );
      for (const sign of [-1, 1]) {
        slab(sign * 1.074, 1.909, u, 0.85, 2.08, 0.067, "#bdb5a8", material.partition);
        slab(sign * 0.662, 1.91, u, 0.043, 2.071, 0.083, inox, material.metal);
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
  if (cab < 0) trainCab(part);
  for (const end of [lo, hi]) {
    if (cab && Math.sign(end - center) === cab)
      slab(0, 1.932, end, 3.11, 2.16, 0.114, stone);
    else {
      for (const s of [-1, 1]) {
        slab(s * 1.047, 1.962, end, 0.997, 2.187, 0.085, stone);
        slab(s * 0.55, 1.917, end, 0.051, 2.09, 0.091, inox, material.metal);
      }
      slab(0, 2.935, end, 1.114, 0.213, 0.129, grey);
    }
  }
  if (joint != null) {
    const u = joint;
    for (const s of [-1, 1]) {
      slab(s * 1.031, 2.015, u, 0.898, 3.373, 0.448, rubber, material.bellows);
      for (const k of [-1, 0, 1])
        slab(s * 1.49, 2.025, u + k * 0.132, 0.077, 3.349, 0.057, "#46505b", 0);
    }
    slab(0, 0.57, u, 1.23, 0.58, 0.458, grey);
    slab(0, 3.232, u, 1.21, 0.86, 0.46, grey);
  }
  // Two free seats across from the rider.
  const { eye } = layout.views.seat;
  const left = (x) => rows.flatMap((row) => row.facing > 0 && row.z < eye.z && eye.z - row.z < 2.6
    ? row.places.filter((p) => !p.occupied && Math.abs(p.x - x) < 0.1).map((p) => ({ x: p.x, y: row.y, z: row.z, facing: 1 })) : [])[0];
  const read = left(-0.29), packed = left(1.23);
  if (read) newspaper(part, read, material.paper);
  if (packed) backpack(part, packed, material.luggage, "#31465e");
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
        material.lining,
        -f * 0.113,
      );
    }
    const pad = pads.get(f);
    for (const place of places) {
      const { x, handle: side, occupied } = place;
      part(pad.seat, x, y - 0.054, z, fabric.seat, material.upholstery);
      part(pad.back, x, y + 0.308, z - 0.174 * f, fabric.back, material.upholstery);
      part(pad.head, x, y + 0.643, z - 0.157 * f, plum, material.headrest);
      slab(x, y + 0.651, z - 0.22 * f, 0.321, 0.254, 0.052, plum, material.headrest);
      part(pad.seam, x, y + 0.444, z - 0.119 * f, fabric.seam, material.upholstery);
      slab(x, y + 0.685, z - 0.252 * f, 0.294, 0.166, 0.064, "#bab8b4");
      if (side)
        part(
          handles.get(side * (close(z) ? 2 : 1)),
          x + side * 0.18,
          y + 0.64,
          z - 0.22 * f,
          inox,
          material.metal,
        );
      if (occupied) commuter(part, place, material.passenger, beside.has(place));
    }
  }
}
