import { coachFinish as finish } from "./domain/vehicle-finishes.js";
import { pillow, pipe, rounded, surface } from "./coach-seat.js";
import * as T from "three";

// Things people carry and leave behind. A handful in each vehicle, on free
// seats and window ledges near the rider's own.
let kit;
function build() {
  // A free sheet folded once, one half lifting off the cushion. U and V run
  // over the whole spread, which is all the printed page needs.
  const pos = [], uv = [], w = 0.29, d = 0.2;
  const leaf = (rows, v0) => {
    for (let i = 1; i < rows.length; i++) {
      const [za, ya] = rows[i - 1], [zb, yb] = rows[i];
      const quad = [[-w / 2, ya, za, 0, i - 1], [w / 2, ya, za, 1, i - 1], [w / 2, yb, zb, 1, i], [-w / 2, yb, zb, 0, i]];
      for (const k of [0, 1, 2, 0, 2, 3]) {
        const [x, y, z, u, row] = quad[k];
        pos.push(x, y, z);
        uv.push(u, v0 + row / (rows.length - 1) * 0.5);
      }
    }
  };
  leaf([[d, 0.016], [0, 0.021], [-d, 0.017]].map(([z, y]) => [z * 0.92, y]), 0);
  leaf([[d * 0.9, 0.024], [0.03, 0.036], [-d * 0.9, 0.058]], 0.5);
  const paper = surface(pos, null, uv);

  const cup = new T.CylinderGeometry(0.04, 0.029, 0.105, 10, 1, true);
  const wrap = new T.CylinderGeometry(0.0385, 0.0335, 0.05, 10, 1, true);
  const lid = new T.CylinderGeometry(0.037, 0.0425, 0.013, 10, 1, false);
  // The base of the lid sits on the cup.
  lid.setIndex(Array.from(lid.index.array).slice(0, 90));

  const bag = pillow([[-0.13, -0.2], [0.13, -0.2], [0.152, -0.16], [0.145, 0.1], [0.095, 0.19], [0, 0.215], [-0.095, 0.19], [-0.145, 0.1], [-0.152, -0.16]], 0.15, { puff: 0.35 });
  const pocket = pillow(rounded(0.21, 0.17, 0.035, 1), 0.06, { puff: 0.4 });
  const loop = pipe([[-0.035, 0, 0], [-0.03, 0.045, 0], [0.03, 0.045, 0], [0.035, 0, 0]], 0.007, 4);
  return { paper, cup, wrap, lid, bag, pocket, loop };
}

export function newspaper(part, { x, y, z, facing }, material = finish.paper) {
  kit ??= build();
  part(kit.paper.clone().rotateY(0.35 * facing), x, y, z - 0.01 * facing, "#ded9cb", material);
}

export function coffee(part, x, y, z) {
  kit ??= build();
  part(kit.cup, x, y + 0.0525, z, "#e9e4d8", finish.gloss);
  part(kit.wrap, x, y + 0.05, z, "#8a5a34", finish.dash);
  part(kit.lid, x, y + 0.111, z, "#2a2522", finish.gloss);
}

// Leaning against the backrest, with the pocket towards the knees.
export function backpack(part, { x, y, z, facing }, material = finish.dash, colour = "#2f4a3f") {
  kit ??= build();
  const lean = -0.2 * facing, at = (g, up, out) => g.clone().translate(0, up, out * facing).rotateX(lean);
  const back = z - 0.1 * facing;
  part(at(kit.bag, 0.2, 0), x, y + 0.018, back, colour, material);
  part(at(kit.pocket, 0.115, 0.085), x, y + 0.018, back, `#${new T.Color(colour).multiplyScalar(0.6).getHexString()}`, material);
  part(at(kit.loop, 0.4, -0.02), x, y + 0.018, back, "#1a1f1d", material);
}
