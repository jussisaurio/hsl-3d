import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import * as T from "three";
import { rider } from "./passengers.js";
import { addSeat, pillow, pipe, rounded, surface } from "./coach-seat.js";
import { driverCab } from "./driver-cab.js";
import { backpack, coffee, newspaper } from "./cabin-clutter.js";

// BoxGeometry groups are ordered +X, -X, +Y, -Y, +Z, -Z. A capital names
// the positive face. Fittings usually sit against something solid, so the
// worker mesh only carries the faces a rider can see.
const sides = "XxYyZz";
const unit = new T.BoxGeometry();
const blocks = new Map();
export function block(faces) {
  let g = blocks.get(faces);
  if (!g) {
    g = unit.clone();
    g.setIndex(Array.from(unit.index.array).filter((_, i) => faces.includes(sides[Math.floor(i / 6)])));
    blocks.set(faces, g);
  }
  return g;
}

const tubes = new Map();
// Open tube along Y or Z. Eight flats with shared normals read as round.
export function tube(length, radius, axis = "y", count = 8) {
  const key = [length, radius, axis, count].join("/");
  let g = tubes.get(key);
  if (!g) {
    g = new T.CylinderGeometry(radius, radius, length, count, 1, true);
    if (axis === "z") g.rotateX(Math.PI / 2);
    tubes.set(key, g);
  }
  return g;
}

// Printed and lit faces read correctly after the mirrored road body.
const cards = new Map();
function card(w, h) {
  const key = w + "/" + h;
  if (!cards.has(key)) {
    const g = new T.PlaneGeometry(w, h), { uv } = g.attributes;
    for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    cards.set(key, g);
  }
  return cards.get(key);
}

// A webbing loop over the rail, wide enough for a hand. UV.y holds the drop
// in metres, which is all the shader needs to swing it.
let loop;
function strap() {
  if (loop) return loop;
  const line = [[-0.004, 0.018], [-0.007, -0.1], [-0.047, -0.178], [-0.036, -0.212],
    [0.036, -0.212], [0.047, -0.178], [0.007, -0.1], [0.004, 0.018]];
  const pos = [], uv = [], half = 0.014;
  for (let i = 1; i < line.length; i++) {
    const [za, ya] = line[i - 1], [zb, yb] = line[i];
    const quad = [[-half, ya, za], [half, ya, za], [half, yb, zb], [-half, yb, zb]];
    for (const order of [[0, 1, 2, 0, 2, 3], [0, 2, 1, 0, 3, 2]])
      for (const k of order) {
        pos.push(...quad[k]);
        uv.push(quad[k][0] > 0 ? 1 : 0, Math.max(0, -quad[k][1]));
      }
  }
  return (loop = surface(pos, null, uv));
}

let facing;
const shell = "#cfd2cd", lining = "#aeb4b4", dark = "#4c555b", signal = "#a81d18";

export function cabin({ part, box, layout, car, bus }) {
  const { width: w, depth: d, pitch: step, design } = layout;
  const { centre: z, bays } = car;
  const side = w / 2;
  const yellow = bus ? "#f3b012" : "#e5b71c";
  const fixture = (x, y, t, a, b, c, colour, finish = coachFinish.moulding, angle = 0) =>
    box(x, y, z + t, a, b, c, colour, 0, finish, angle);
  const panel = (x, y, t, a, b, c, colour, faces, finish = coachFinish.moulding) =>
    part(block(faces), x, y, z + t, colour, finish, Math.fround(a), Math.fround(b), Math.fround(c));
  const add = (g, x, y, t, colour, finish) => part(g, x, y, z + t, colour, finish);
  const start = -d * 0.5,
    end = d * 0.5;
  const { floor } = layout.entrance;
  const inner = (s) => (s > 0 ? "x" : "X");
  panel(0, floor - 0.036, 0, w - 0.08, 0.072, d - 0.04, "#566068", "Y", coachFinish.floor);
  for (const s of [-1, 1]) {
    panel(s * (side - 0.078), 0.965, 0, 0.112, 0.84, d - 0.09, lining, inner(s) + "Y");
    panel(s * (side - 0.132), 0.69, 0, 0.016, 0.13, d - 0.09, dark, inner(s) + "Y");
  }

  // Middle ceiling panel between the lamps, raised coves over the seats and
  // a canted strip down to the head of the windows.
  panel(0, 2.676, 0, 1.12, 0.016, d - 0.05, shell, "y", coachFinish.ceiling);
  const clearCab = car.cab ? 1.27 : 0;
  for (const s of [-1, 1]) {
    panel(0.84 * s, 2.628, 0, 0.49, 0.136, d - 0.16, shell, "yzZ" + inner(s), coachFinish.ceiling);
    const cant = new T.PlaneGeometry(0.155, d - 0.1).rotateX(Math.PI / 2);
    cant.rotateZ(s * 0.42);
    add(cant, s * (side - 0.055), 2.602, 0, shell, coachFinish.moulding);
    const light = layout.diffuser;
    panel(light.offset * s, light.height, 0, light.width, light.thickness, light.length, "#ffeecd", "Xxy", coachFinish.diffuser);
    add(tube(d - 0.28 - clearCab, 0.0165, "z"), 0.47 * s, 2.368, clearCab * 0.5, yellow, coachFinish.pole);
    panel((side - 0.055) * s, 1.306, 0, 0.112, 0.171, d - 0.27, "#7d878c", inner(s) + "Yy");
    for (const a of [-1, 1])
      panel((side - 0.077) * s, 2.012, a * (end - 0.12), 0.162, 1.567, 0.275, car.cab && a < 0 ? "#333c43" : "#7f898e", inner(s) + "zZ");
  }

  // Closed ends keep a low bulkhead. Coupled ends open into the gangway.
  for (const s of [-1, 1]) {
    const coupled = s < 0 ? car.joint != null : layout.cars.at(-1) !== car;
    const t = s * (end - 0.078), face = s < 0 ? "Z" : "z";
    if (!coupled) {
      panel(0, 0.965, t, w - 0.12, 0.84, 0.112, lining, face + "Y");
      continue;
    }
    const gap = 0.54, wing = side - 0.07 - gap;
    for (const a of [-1, 1])
      panel(a * (gap + wing / 2), 1.62, t, wing, 2, 0.07, lining, "zZ" + inner(a));
    panel(0, 2.5, t, gap * 2, 0.3, 0.07, lining, "zZy");
  }
  if (car.joint != null) gangway(part, layout, car.joint);

  function button(x, y, t, a, b, c, faces) {
    panel(x, y, t, a, b, c, signal, faces, coachFinish.signal);
  }
  function seat(place) {
    addSeat(part, place, design.seat);
    const { slot: index, x, y, z: at, facing } = place;
    if (index === layout.windowSeat.slot + 3) backpack(part, place);
    else if (!place.occupied && index !== layout.windowSeat.slot && index % 20 === 13) newspaper(part, place);
    if (place.occupied)
      rider(
        (g, a, b, c, colour, finish) => {
          // Encode seat identity and height for subtle independent motion
          // without animating or duplicating the seat or adjacent passengers.
          const uv = g.attributes.uv;
          for (let n = 0; n < uv.count; n++)
            uv.setXY(n, index, g.attributes.position.getY(n));
          part(g, a, b, c, colour, finish === vehicleFinish.matte ? coachFinish.passenger : finish);
        },
        x,
        y,
        at,
        facing,
        index,
        { close: true },
      );
  }
  // Seats sit behind the window sill. Leave the articulation, door
  // pockets and driver partition clear of passengers.
  for (const [i, bay] of bays.entries()) {
    const { local: t, plinth, rows } = bay;
    for (const s of [-1, 1]) {
      const door = s < 0 && bay.door;
      // Cover the back of each window post between two fixed panes.
      if (i && !door && !(s < 0 && bays[i - 1].door))
        panel(s * (side - 0.004), 2.03, t - step / 2, 0.026, 1.29, 0.1, lining, inner(s) + "zZ");
      if (!bay.cab && !bay.pole)
        add(strap(), 0.47 * s, 2.368, t + step * 0.19, "#3b4046", coachFinish.strap);
      if (door) {
        for (const dir of [-1, 1]) {
          const at = t + dir * (step * 0.5 - 0.109);
          add(tube(1.99, 0.0185), -side + 0.24, 1.62, at, yellow, coachFinish.pole);
          button(-side + 0.24, 1.472, at, 0.064, 0.108, 0.058, "XzZ");
        }
        panel(-side + 0.198, 2.546, t, 0.159, 0.18, step - 0.03, shell, "XyzZ");
        panel(-side + 0.196, 2.45, t, 0.129, 0.025, step - 0.14, "#fff4d6", "Xy", coachFinish.diffuser);
        // Tactile strip at the edge of the landing.
        panel(-side + 0.325, floor + 0.0015, t, 0.05, 0.003, step - 0.24, "#e2b11d", "Y");
        continue;
      }
      if (bay.cab) continue;
      if (bay.display && s < 0) {
        // House the back of the line display that faces the street.
        panel(-side + 0.03, 2.426, t, 0.048, 0.405, 0.91, shell, "XyzZ");
        const map = card(0.8, 0.3);
        if (!facing) facing = map.clone().rotateY(Math.PI / 2);
        add(facing, -side + 0.0555, 2.43, t, "#ffffff", coachFinish.poster);
      }
      if (bay.accessible) {
        // Wall-mounted support and call button leave a clear path from the door.
        const wall = side - 0.18;
        add(tube(step - 0.24, 0.0185, "z"), wall, 1.385, t, yellow, coachFinish.pole);
        for (const dir of [-1, 1])
          panel(wall + 0.034, 1.385, t + dir * (step / 2 - 0.16), 0.098, 0.052, 0.052, dark, "yYzZx");
        button(wall, 1.18, t, 0.065, 0.126, 0.094, "xzZ");
        continue;
      }
      if (bay.pole) {
        const x = 0.47 * s, at = t - 0.21;
        add(tube(2.045, 0.0175), x, 1.645, at, yellow, coachFinish.pole);
        add(tube(0.075, 0.027, "y", 6), x, 2.362, at, dark, coachFinish.gloss);
        button(x, 1.542, at, 0.056, 0.1, 0.058, "XxzZ");
      }

      // Half-height wheel housings stop below knee height. The aisle
      // between the two banks remains open through each section.
      const { rise } = bay;
      if (rise > 0)
        panel(s * (side - 0.51), floor + rise / 2, t, 0.915, rise, step - 0.003, "#69747b", inner(s) + "YzZ");
      for (const { t: a, banks } of rows) {
        panel(s * (side - 0.51), plinth - 0.18, a, 0.83, 0.36, 0.276, "#2b343b", inner(s) + "Z");
        for (const place of banks[s]) seat(place);
      }
    }
  }
  if (!car.cab) return;
  // Someone's coffee on the ledge, between the rider and the seat back in front.
  const { eye } = layout.views.passenger;
  coffee(part, Math.sign(layout.windowSeat.x) * (side - 0.066), 1.392, eye.z - 0.33);
  // Passenger side of the driver's bulkhead: next stops and a line map.
  const { x } = layout.driver, back = layout.driver.z - z + 0.421;
  const frame = pillow(rounded(0.62, 0.35, 0.03, 1), 0.05);
  add(frame, x, 2.33, back + 0.024, "#14181c", coachFinish.gloss);
  add(card(0.57, 0.285), x, 2.335, back + 0.0505, "#46667b", coachFinish.screen);
  add(card(0.58, 0.39), x, 1.88, back + 0.004, "#ffffff", coachFinish.poster);
  driverCab({ fixture, panel, add, part, layout, z, start, width: w, bus });
}

// A folded rubber tunnel around the joint. The outer skin faces the street,
// the pleats face the aisle, and a plate carries the floor across.
function gangway(part, layout, joint) {
  const half = layout.width / 2 - 0.11, length = 0.65;
  const skin = (x, y, a, b, faces, colour = "#303742", finish = 0) =>
    part(block(faces), x, y, joint, colour, finish, Math.fround(a), Math.fround(b), length);
  skin(0, 1.71, half * 2, 2.58, "XxYy");
  skin(0, layout.entrance.floor - 0.02, 1.08, 0.04, "Y", "#59626a", coachFinish.floor);
  skin(0, 2.39, 1.08, 0.06, "y", "#3d4449", coachFinish.moulding);
  const folds = 5, pos = [], uv = [];
  for (const s of [-1, 1])
    for (let i = 0; i < folds * 2; i++) {
      const at = (k) => [s * (0.54 + (k % 2) * 0.05), (k / (folds * 2) - 0.5) * length];
      const [xa, za] = at(i), [xb, zb] = at(i + 1);
      const quad = [[xa, 0.62, za], [xb, 0.62, zb], [xb, 2.37, zb], [xa, 2.37, za]];
      for (const k of s > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) {
        pos.push(...quad[k]);
        uv.push(quad[k][2] / length + 0.5, k > 1 ? 1 : 0);
      }
    }
  part(surface(pos, null, uv), 0, 0, joint, "#434a50", coachFinish.dash);
}
