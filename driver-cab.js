import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import * as T from "three";
import { rider } from "./passengers.js";
import { head as sculpt } from "./pedestrian-head.js";
import { pillow, rounded } from "./coach-seat.js";
import { caption, cowl, dashboard } from "./cab-shapes.js";
import { driverHands } from "./driver-hands.js";

const graphite = "#23282d", charcoal = "#2e353b", trim = "#66727b";

export function driverCab({ fixture, panel, add, part, layout, z, start, width: w, bus }) {
  const { x } = layout.driver,
    t = layout.driver.z - z;
  const wall = "#7a858b";
  const key = (a, b, c, sx, sy, sz, colour, symbol) =>
    part(caption(symbol % 4), a, b, z + c, colour, coachFinish.key, Math.fround(sx), Math.fround(sy), Math.fround(sz));
  const place = (g, a, b, c, colour, finish, angle = 0) => {
    if (angle) g.rotateX(angle);
    add(g, a, b, c, colour, finish);
  };
  panel(x, 0.986, t - 0.29, bus ? 1.18 : 1.26, 0.73, 1.295, graphite, "XxYZ");
  // A solid driver partition with a narrow inset door, ventilation
  // louvers, and an upholstered seat with separate head restraint.
  panel(x, 1.98, t + 0.375, bus ? 1.17 : 1.26, 1.46, 0.092, wall, "XxzZ");
  for (const s of [-1, 1]) {
    panel(x + s * 0.511, 1.958, t + 0.314, 0.037, 1.458, 0.038, graphite, "Xxz");
    panel(x + s * 0.392, 2.117, t + 0.313, 0.181, 0.807, 0.039, "#3a444c", "z");
    panel(x + s * 0.394, 1.604, t + 0.284, 0.156, 0.036, 0.033, trim, "Yz");
    place(pillow(rounded(0.075, 0.5, 0.03), 0.15, { base: false }), x + s * 0.226, 1.734, t + 0.168, graphite, coachFinish.dash);
    place(pillow(rounded(0.09, 0.055, 0.02), 0.42, { base: false }), x + s * 0.305, 1.499, t + 0.043, graphite, coachFinish.dash);
  }
  panel(x, 2.446, t + 0.294, 0.535, 0.148, 0.056, graphite, "Yyz");
  for (let i = 0; i < 4; i++)
    panel(x, 2.398 + 0.031 * i, t + 0.259, 0.482, 0.007, 0.022, trim, "Yz");
  const cloth = bus ? "#2a527f" : "#24594d";
  place(pillow(rounded(0.46, 0.82, 0.09), 0.13), x, 1.587, t + 0.222, cloth, coachFinish.upholstery);
  place(pillow(rounded(0.32, 0.19, 0.055, 2), 0.13), x, 2.062, t + 0.17, cloth, coachFinish.upholstery);

  // Lower shelf across the full width, then the cockpit in front of the seat.
  panel(0, 1.297, start + 0.153, w - 0.16, 0.193, 0.318, charcoal, "YzZ", coachFinish.dash);
  const span = bus ? 0.86 : 1.4;
  add(dashboard(span, bus ? 0.05 : 0.1, 0.012), x, 0, start + 0.004, charcoal, coachFinish.dash);
  for (const s of [-1, 1])
    panel(x + (s * span) / 2, 1.24, start + 0.25, 0.014, 0.6, 0.46, graphite, s > 0 ? "XY" : "xY", coachFinish.dash);
  // A satin strip breaks the skin above the knees.
  panel(x, 1.452, start + 0.503, span * 0.86, 0.012, 0.012, trim, "YZ", coachFinish.gloss);

  rider(part, x, layout.driver.y, z + t, -1, layout.driver.seed, {
    operator: layout.driver,
    close: true,
    sculpt,
    hands: driverHands,
  });
  // Display faces turn towards the operator. From the street the
  // monitor backs show their mount and edge trim.
  const tilt = -0.194;
  function monitor(a, b, c, width, height) {
    panel(a, b - 0.113, c, 0.046, 0.169, 0.054, graphite, "XxzZ");
    place(pillow(rounded(width + 0.012, height + 0.044, 0.016), 0.04), a, b - 0.016, c - 0.003, "#0e1114", coachFinish.gloss, tilt);
    place(new T.PlaneGeometry(width - 0.024, height - 0.024), a, b + 0.004, c + 0.022, "#46667b", coachFinish.diffuser, tilt);
    panel(a, b, c - 0.03, width * 0.58, height * 0.57, 0.034, "#30373d", "XxYyz");
    // A closed brow with rounded ends shades the screen.
    place(pillow(rounded(width + 0.008, 0.017, 0.008), 0.052), a, b + height / 2 + 0.013, c - 0.002, graphite, coachFinish.dash, tilt);
    for (let j = 0; j < 5; j++)
      key(a + (j - 2) * 0.034, b - height / 2 - 0.009, c + 0.036, 0.026, 0.015, 0.012,
        j === 0 ? "#2b7d6c" : "#565f66", j);
  }
  if (layout.wheel) {
    monitor(x - 0.333, 1.746, start + 0.411, 0.209, 0.183);
    place(new T.PlaneGeometry(0.3, 0.08), x, 1.584, start + 0.376, "#254559", coachFinish.diffuser, -0.24);
    place(pillow(rounded(0.35, 0.12, 0.03), 0.05), x, 1.578, start + 0.347, "#0e1114", coachFinish.gloss, -0.24);
    place(cowl(0.385, 0.132, 0.14), x, 1.53, start + 0.25, graphite, coachFinish.dash);
    part(
      new T.TorusGeometry(0.193, 0.0165, 6, 27).rotateX(-layout.wheel.pitch),
      x,
      layout.wheel.y,
      layout.wheel.z,
      "#1b1f23",
      coachFinish.hide,
    );
    // Fit the column behind the hub. Work in the tilted wheel plane
    // so switch caps stay attached as the spokes rotate.
    const { pitch } = layout.wheel;
    const wheelPart = (a, b, h, sx, sy, sz, color, kind = coachFinish.spoke) =>
      fixture(
        x + a,
        layout.wheel.y + b * Math.cos(pitch) + h * Math.sin(pitch),
        layout.wheel.z - z - b * Math.sin(pitch) + h * Math.cos(pitch),
        sx,
        sy,
        sz,
        color,
        kind,
        -pitch,
      );
    wheelPart(0, 0, -0.116, 0.074, 0.072, 0.191, graphite, coachFinish.moulding);
    wheelPart(0, 0, 0, 0.389, 0.036, 0.027, graphite);
    wheelPart(0, -0.106, 0, 0.051, 0.172, 0.024, graphite);
    part(
      pillow(rounded(0.13, 0.118, 0.032, 2), 0.066).rotateX(-pitch),
      x,
      layout.wheel.y + 0.004 * Math.sin(pitch),
      layout.wheel.z + 0.004 * Math.cos(pitch),
      charcoal,
      coachFinish.spoke,
    );
    wheelPart(0, 0.01, 0.036, 0.039, 0.009, 0.003, "#98a7af");
    for (const s of [-1, 1]) {
      wheelPart(s * 0.109, 0, 0.017, 0.074, 0.044, 0.009, "#3c454c");
      for (const offset of [-0.024, 0, 0.024]) {
        wheelPart(s * 0.109 + offset, 0, 0.023, 0.02, 0.033, 0.005, charcoal);
        wheelPart(s * 0.109 + offset, 0.004, 0.026, 0.009, 0.002, 0.001, "#ccd6dc");
      }
    }
    // Indicator and wiper stalks leave the column on both sides.
    for (const s of [-1, 1])
      place(new T.CylinderGeometry(0.008, 0.011, 0.15, 6, 1, true).rotateZ(Math.PI / 2 + s * 0.2),
        x + s * 0.12, 1.545, t - 0.47, "#15191c", coachFinish.dash);
    place(pillow(rounded(0.24, 0.075, 0.03), 0.025), x - 0.12, 2.5, start + 0.16, "#0c0f11", coachFinish.gloss, 0.22);
  } else {
    for (const s of [-1, 1]) {
      monitor(s * 0.381, 1.645, start + 0.237, 0.292, 0.179);
      place(pillow(rounded(0.15, 0.25, 0.03), 0.03).rotateX(-Math.PI / 2), s * 0.251, 1.546, t - 0.333, graphite, coachFinish.moulding);
      place(new T.CylinderGeometry(0.014, 0.022, 0.11, 8, 1, true), s * 0.251, 1.61, t - 0.333, "#c3c9cc", coachFinish.gloss);
      place(pillow(rounded(0.115, 0.046, 0.022, 2), 0.056), s * 0.251, 1.665, t - 0.333, graphite, coachFinish.dash);
    }
    place(new T.PlaneGeometry(0.378, 0.111), 0, 1.589, start + 0.3235, "#254559", coachFinish.diffuser, -0.155);
    place(pillow(rounded(0.42, 0.146, 0.026), 0.05), 0, 1.585, start + 0.294, "#0e1114", coachFinish.gloss, -0.155);
    place(cowl(0.446, 0.164, 0.15), 0, 1.525, start + 0.185, graphite, coachFinish.dash);
  }
  // Two rows of backlit switches within reach of each hand.
  const caps = ["#8f241b", "#59626a", "#59626a", "#59626a", "#a87b16"];
  for (const s of bus ? [1] : [-1, 1])
    for (let row = 0; row < 2; row++)
      for (let i = 0; i < 5; i++)
        key(bus ? x - 0.235 + 0.036 * i - 0.12 : s * (0.115 + 0.036 * i) + s * 0.02, 1.537, start + 0.4 + row * 0.036,
          0.031, 0.02, 0.03, row ? "#59626a" : caps[i], i + 2 * row);
  // Demister vents and the fan slots along the screen.
  for (const s of [-1, 1]) {
    const a = x + s * (bus ? 0.299 : 0.56);
    panel(a, 1.532, start + 0.15, 0.123, 0.012, 0.13, "#15191c", "YZ");
    for (let i = 0; i < 4; i++)
      panel(a, 1.54, start + 0.107 + i * 0.027, 0.108, 0.006, 0.007, trim, "YZ");
  }
  for (let i = 0; i < 9; i++)
    panel(x + (i - 4) * 0.068, 1.531, start + 0.07, 0.05, 0.006, 0.016, "#0d1013", "Y");
}
