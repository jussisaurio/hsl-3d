import * as T from "three";
import { carriage } from "./carriage.js";
import { finishStride } from "./domain/coach-doors.js";
import { coachFinish, vehicleFinish } from "./domain/vehicle-finishes.js";
import { metro as layout } from "./domain/metro.js";
import { leafTag } from "./domain/metro-leaves.js";
import { sm5 } from "./sm5.js";
import { assemble } from "./vehicle-model.js";

const orange = "#f2600c", ink = "#0c1016";
function nose(part, box, half) {
  return (cab, sign) => {
    const index = cab.index.array, { uv } = cab.attributes;
    const zones = { paint: [], mask: [], glass: [], skirt: [] };
    for (let i = 0; i < index.length; i += 3) {
      let f = 0, y = 0;
      for (let k = 0; k < 3; k++) {
        f = Math.max(f, Math.abs(uv.getX(index[i + k]) - 0.5) * 2);
        y += (uv.getY(index[i + k]) * 3.735 + 0.29) / 3;
      }
      const zone = y < 0.76 ? "skirt" : f > 0.88 || y < 1.58 || y > 3.72 ? "paint" : f > 0.77 || y < 1.75 || y > 3.42 ? "mask" : "glass";
      zones[zone].push(index[i], index[i + 1], index[i + 2]);
    }
    for (const [zone, colour, finish] of [["paint", orange, 0], ["mask", ink, 0], ["glass", "#26394a", vehicleFinish.window], ["skirt", "#202533", 0]]) {
      const g = cab.clone();
      g.setIndex(zones[zone]);
      part(g, 0, 0, sign * half, colour, finish);
    }
    const display = new T.PlaneGeometry(1.15, 0.25).rotateX(-0.6);
    if (sign < 0) display.rotateY(Math.PI);
    part(display, 0, 3.58, sign * (half - 1.46), "#04060a", coachFinish.frontDisplay);
    // Grab rails below the mask.
    for (const s of [-1, 1]) box(s * 1.36, 1.42, sign * (half - 0.72), 0.05, 0.5, 0.05, "#c9ced2");
  };
}

// What the carriage of the commuter train wears here.
const fabric = { side: orange, trim: "#d8dcde", door: orange, head: "#c8500f", seat: "#4b4f57", back: "#555a63", seam: "#3a3d44" };

// With a cabin the walls open, and the panes come as a layer of their own.
export function buildMetro(near, open = false) {
  const body = [], panes = [], cubes = new Map();
  const part = (g, x, y, z, c, finish = 0) =>
    (open && finish % finishStride === vehicleFinish.glazing ? panes : body).push({ g, x, y, z, c, finish, sx: 1, sy: 1, sz: 1 });
  const box = (x, y, z, a, b, d, c, r = 0, finish = 0, rx = 0, rz = 0) => {
    const key = [a, b, d, rx, rz].join();
    let g = cubes.get(key);
    if (!g) {
      g = new T.BoxGeometry(a, b, d);
      if (rx) g.rotateX(rx);
      if (rz) g.rotateZ(rz);
      cubes.set(key, g);
    }
    part(g, x, y, z, c, finish);
  };
  sm5({
    box, part, near, layout, tag: leafTag,
    furnish: open ? (parts) => carriage({ ...parts, layout, fabric, tag: leafTag }) : undefined,
    livery: { white: orange, paint: orange, trim: "#8f969c", sill: "#d8dcde", nose: nose(part, box, layout.length / 2) },
  });
  return { body: assemble(body, "metro"), glass: open ? assemble(panes, "metro") : undefined };
}
