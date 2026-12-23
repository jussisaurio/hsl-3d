import { carriageFinish as material } from "./domain/carriage-materials.js";
import { train } from "./domain/train.js";
import { caption, cowl, dashboard } from "./cab-shapes.js";
import { pillow, rounded } from "./coach-seat.js";
import * as T from "three";

// The driver's camera rides just ahead of the nose, so the desk stands there
// too. The shader draws it for that camera only. It never shows from outside.
const reach = 1.05;
const graphite = "#23282d", charcoal = "#2b3137", trim = "#6c767d";

// Window of the instrument sheet, from V = lo to V = hi.
function display(w, h, lo, hi) {
  const g = new T.PlaneGeometry(w, h), { uv } = g.attributes;
  for (let i = 0; i < uv.count; i++) uv.setY(i, lo + (hi - lo) * uv.getY(i));
  return g;
}

export function trainCab(part) {
  const { eye } = train.views.driver, start = eye.z - reach, lift = eye.y - 2.04;
  const add = (g, x, y, z, colour, finish = material.desk, tilt = 0) =>
    part(tilt ? g.clone().rotateX(tilt) : g, eye.x + x, y + lift, start + z, colour, finish);
  const box = (x, y, z, a, b, c, colour, rz = 0, rx = 0) =>
    add(new T.BoxGeometry(a, b, c).rotateZ(rz).rotateX(rx), x, y, z, colour);
  add(dashboard(2.9, 0.2, 0.03, 9), 0, 0, 0, charcoal);

  // Windscreen surround: two raked pillars, the header and a folded blind.
  for (const s of [-1, 1]) box(s * 1.27, 2.16, 0.07, 0.13, 1.45, 0.1, graphite, s * 0.05, 0.05);
  box(0, 2.8, 0.1, 2.7, 0.13, 0.12, graphite);

  // Speed in the middle, the line on the left, radio on the right.
  add(pillow(rounded(0.5, 0.18, 0.03, 2), 0.05), 0, 1.622, 0.262, "#0e1114", material.desk, -0.3);
  add(display(0.44, 0.145, 0.012, 0.32), 0, 1.63, 0.2895, "#ffffff", material.gauge, -0.3);
  add(cowl(0.56, 0.2, 0.17), 0, 1.528, 0.12, graphite);
  add(pillow(rounded(0.31, 0.3, 0.02), 0.045), -0.5, 1.68, 0.24, "#0e1114", material.desk, -0.24);
  add(display(0.268, 0.258, 1 / 3, 1), -0.5, 1.686, 0.2635, "#ffffff", material.gauge, -0.24);
  add(pillow(rounded(0.3, 0.17, 0.02), 0.05), 0.5, 1.6, 0.25, graphite, material.desk, -0.42);
  add(pillow(rounded(0.2, 0.05, 0.022, 2), 0.04), 0.5, 1.655, 0.265, "#101315", material.desk, -0.42);
  const key = (x, y, z, colour, symbol) =>
    part(caption(symbol % 4), eye.x + x, y + lift, start + z, colour, material.toggle, 0.034, 0.018, 0.028);
  for (let i = 0; i < 5; i++) key(0.42 + 0.04 * i, 1.6, 0.302, i ? "#59626a" : "#2b7d6c", i);
  for (let row = 0; row < 2; row++)
    for (let i = 0; i < 6; i++)
      key(-0.1 + 0.04 * i, 1.537, 0.36 + 0.036 * row, row || i % 5 ? "#59626a" : i ? "#a87b16" : "#8f241b", i + row);

  // One lever for traction and brake, in its slot by the right hand.
  box(0.3, 1.537, 0.36, 0.07, 0.008, 0.16, "#0d1013");
  add(new T.CylinderGeometry(0.011, 0.014, 0.1, 8, 1, true), 0.3, 1.58, 0.36, trim);
  add(pillow(rounded(0.12, 0.042, 0.02, 2), 0.044), 0.3, 1.64, 0.36, "#15191c");
  // Defroster slots under the glass.
  for (let i = 0; i < 9; i++) box((i - 4) * 0.2, 1.53, 0.07, 0.15, 0.006, 0.016, "#0d1013");
}
