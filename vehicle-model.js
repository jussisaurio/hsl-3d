import { cutBoardingBays } from "./bus-apertures.js";
import { vehicleFront } from "./vehicle-front.js";
import { cabin, boardingBay } from "./cabin.js";
import { busWheel } from "./bus-wheel.js";
import { ferry } from "./ferry.js";
import { roofEquipment } from "./vehicle-roofs.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { trainLength } from "./station.js";
import { sm5 } from "./sm5.js";
import { rearShell } from "./vehicle-shell.js";
export const specs = {
  bus: [12.8, 2.55, 1, "#0074d0", "#f4faff"],
  tram: [28, 2.4, 3, "#006c50", "#fbc038"],
  train: [trainLength, 3.2, 4, "#7345b9", "#e9edfa"],
  metro: [65, 3.15, 3, "#fa590b", "#ff7620"],
  ferry: [33.8, 8.5, 1, "#124067", "#f6f7fa"],
};
const steel = "#95a7b6",
  ink = "#101928",
  glass = "#244059",
  silver = "#dbe6f5";
export const dimensions = (mode) => specs[mode];
// Keep primitive indices until this final expansion. The train light atlas
// depends on triangle order, including repeated corners between chart edges.
function assemble(parts, mode) {
  const mirrored = mode === "tram" || mode === "bus";
  let count = 0;
  for (const { g } of parts) count += g.index?.count ?? g.attributes.position.count;
  const position = new Float32Array(count * 3);
  const normal = new Float32Array(count * 3);
  const uv = new Float32Array(count * 2);
  const coat = new Float32Array(count * 4);
  const rgb = new T.Color();
  let dst = 0;
  for (const { g, x, y, z, c, finish, sx, sy, sz } of parts) {
    const { position: p, normal: normals, uv: coords, portrait } = g.attributes;
    const index = g.index?.array;
    const pos = p.array, norm = normals.array, tex = coords.array;
    const length = index?.length ?? p.count;
    // Road vehicles are mirrored into right-hand traffic. Correct printed
    // signs and LCDs once when building the mesh in the fleet worker.
    const flip = mirrored && (finish === 6 || finish === 7 ||
      finish === 12 || finish === 16 || finish === 18 || finish === 20 || finish === 21);
    rgb.set(c);
    for (let j = 0; j < length; j++, dst++) {
      const i = index ? index[j] : j;
      const src = 3 * i, out = 3 * dst;
      position[out] = pos[src] * sx + x;
      position[out + 1] = pos[src + 1] * sy + y;
      position[out + 2] = pos[src + 2] * sz + z;
      // Preserve the identity normal matrix used by Three on translation.
      // Even the signs of zeros affect the exact vertex welding key.
      const nx = norm[src], ny = norm[src + 1], nz = norm[src + 2];
      const scale = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
      normal[out] = (nx + 0 * ny + 0 * nz) * scale;
      normal[out + 1] = (0 * nx + ny + 0 * nz) * scale;
      normal[out + 2] = (0 * nx + 0 * ny + nz) * scale;
      coat[4 * dst] = rgb.r;
      coat[4 * dst + 1] = rgb.g;
      coat[4 * dst + 2] = rgb.b;
      if (finish === 22) {
        // Seat number in integer U, head depth in fractional material ID.
        uv[2 * dst] = tex[2 * i] + 0.5 + portrait.getX(i);
        uv[2 * dst + 1] = portrait.getY(i);
        coat[4 * dst + 3] = 22.25 + portrait.getZ(i);
      } else {
        uv[2 * dst] = flip ? 1 - tex[2 * i] : tex[2 * i];
        uv[2 * dst + 1] = tex[2 * i + 1];
        coat[4 * dst + 3] = finish;
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(position, 3));
  geometry.setAttribute("normal", new T.BufferAttribute(normal, 3));
  geometry.setAttribute("uv", new T.BufferAttribute(uv, 2));
  geometry.setAttribute("coat", new T.BufferAttribute(coat, 4));
  return geometry;
}

let cube;
export function model(mode, near, glazing = null) {
  const open = !!glazing;
  const [length, w, n, paint, accent] = specs[mode];
  const pieces = [], boxes = new Map();
  const apertures = [];
  let doorStep;
  let leaf = 0;
  function part(g, x, y, z, c, finish = 0, sx = 1, sy = 1, sz = 1) {
    const piece = { g, x, y, z, c, finish:finish+leaf, sx, sy, sz };
    if (open && (finish === 6 || finish === 7)) glazing.push(piece);
    if (finish === 13) glazing.push(piece);
    else pieces.push(piece);
  }
  function box(x, y, z, a, b, d, c, r = 0, finish = 0, rx = 0, rz = 0) {
    // A unit cube has exact half-size coordinates and axis normals.
    // Round dimensions before translating as in Three's BoxGeometry.
    if (!(near && r) && !rx && !rz && a > 0 && b > 0 && d > 0) {
      cube ??= new T.BoxGeometry();
      part(cube, x, y, z, c, finish, Math.fround(a), Math.fround(b), Math.fround(d));
      return;
    }
    const key = a + "/" + b + "/" + d + "/" + r + "/" + rx + "/" + rz;
    let g = boxes.get(key);
    if (!g) {
      g = near && r
        ? new RoundedBoxGeometry(a, b, d, 1, r)
        : new T.BoxGeometry(a, b, d);
      if (rx) g.rotateX(rx);
      if (rz) g.rotateZ(rz);
      boxes.set(key, g);
    }
    part(g, x, y, z, c, finish);
  }
  const bus = mode === "bus",
    tram = mode === "tram",
    boat = mode === "ferry";
  const segment = length / n;
  if (mode === "train") sm5({ box, part, near, open });
  else if (boat) ferry({ part, box, near });
  else
    for (let j = 0; j < n; j++) {
      const z = (j - (n - 1) / 2) * segment,
        d = segment - (n === 1 ? 0 : 0.46);
      const side = w / 2;
      const coach = (y, width, height, depth, c, r = 0, finish = 0) =>
        box(0, y, z, width, height, depth, c, r, finish);
      if (j)
        box(0, 1.71, z - segment / 2, w - 0.22, 2.58, 0.65, "#303742", 0.12);
      if (!near) {
        // Stack the visible bands so millimetre-scale trim never competes
        // for the same depth sample in a high-altitude view.
        // Dark underfloor and low-poly axles keep the proxy grounded in
        // street views. One cylinder spans both tyres at each axle.
        coach(.3, w-.34, .23, d-.57, ink);
        for (const sign of [-1,1]) {
          const tyre = new T.CylinderGeometry(.39,.39,w+.015,8).rotateZ(Math.PI/2);
          part(tyre, 0, .39, z + sign * (bus ? 3.86 : d*.3), "#1c2026");
        }
        coach(0.65, w, 0.84, d, paint);
        coach(1.165, w, 0.19, d, accent);
        coach(2.07, w, 1.62, d, glass, 0, 1);
        coach(3.045, w, 0.33, d, accent);
        for (const sign of [-1, 1])
          box(0, 3.32, z + sign * d * 0.21, 1.53, 0.32, 2.4, "#8997a7");
        continue;
      }
      if (open) coach(0.418, w - 0.12, 0.296, d - 0.13, ink);
      else coach(0.59, w - 0.24, 0.64, d - 0.3, ink, 0.18);
      const panes = Math.round(d / 1.49);
      const step = (d - 0.46) / panes;
      if (open) {
        // Open the lower body all the way to the aisle. Preserve the
        // exterior radii and trim but leave out horizontal caps above
        // floor level. The interior liners meet the underside of the sill.
        for (const [y, width, h, depth, c, r] of [
          [0.749, w, 0.89, d, paint, 0.105],
          [1.268, w + 0.026, 0.251, d + 0.031, ink, 0.065],
        ]) {
          const shell = new RoundedBoxGeometry(width, h, depth, 1, r);
          const n = shell.attributes.normal,
            keep = [];
          for (let i = 0; i < n.count; i += 3) {
            const cap =
              Math.abs(n.getY(i) + n.getY(i + 1) + n.getY(i + 2)) > 2.9999;
            if (!cap || (y < 1 && n.getY(i) < 0)) keep.push(i, i + 1, i + 2);
          }
          shell.setIndex(keep);
          part(shell, 0, y, z, c);
          shell.dispose();
        }
        coach(2.825, w + 0.026, 0.301, d + 0.031, ink, 0.068);
        coach(3.017, w, 0.206, d, paint, 0.07);
        cabin({ part, box, w, d, z, j, bus, panes, step });
      } else {
        coach(1.69, w, 2.85, d, paint, 0.23);
        coach(2.07, w + 0.026, 1.84, d + 0.035, ink, 0.21);
        coach(2.11, w + 0.048, 1.26, d - 0.44, glass, 0.11, near ? 5 : 1);
      }
      coach(3.05, w - 0.018, 0.25, d - 0.04, accent, 0.12);
      if (open) {
        for (const s of [-1, 1])
          box(s * (side - 0.01), 1.1, z, 0.066, 0.14, d - 0.12, accent);
      } else coach(1.1, w + 0.046, 0.14, d - 0.12, accent, 0.04);
      coach(0.38, w + 0.04, 0.105, d - 0.16, steel);
      coach(3.17, w - 0.2, 0.096, d - 0.41, "#acb6be", 0.04);
      for (const s of [-1, 1]) {
        box(s * (side - 0.19), 3.236, z, 0.065, 0.044, d - 0.72, steel);
        if (bus)
          part(
            new T.PlaneGeometry(d - 0.38, 0.72).rotateY((s * Math.PI) / 2),
            s * (side + 0.016),
            0.68,
            z,
            paint,
            3,
          );
      }
      if (!bus) {
        if (open)
          for (const s of [-1, 1])
            box(s * (side - 0.01), 0.78, z, 0.055, 0.035, d - 0.12, accent);
        else coach(0.78, w + 0.035, 0.035, d - 0.12, accent);
      }
      if (bus || tram) roofEquipment({ box, part, mode, w, d, z, j });
      else {
        // Separate rooftop air handling units and grilles.
        for (let k = -d / 2 + 2; k < d / 2 - 1; k += 5.5) {
          box(0, 3.24, z + k, 1.78, 0.07, 2.64, "#566575", 0.03);
          box(0, 3.35, z + k, 1.67, 0.37, 2.52, "#b3c2d0", 0.13);
          box(0, 3.544, z + k, 1.34, 0.04, 1.9, "#354759");
          for (let l = -0.8; l < 0.87; l += 0.17)
            box(0, 3.58, z + k + l, 1.3, 0.04, 0.05, steel);
        }
        if (mode !== "metro" && j === 1) {
          for (const s of [-1, 1])
            box(
              0,
              s === 1 ? 3.96 : 4.71,
              z,
              0.09,
              0.09,
              2.25,
              ink,
              0,
              0,
              s * 0.34,
            );
          box(0, 5.08, z - 1.05, 1.64, 0.1, 0.09, steel);
        }
      }
      for (let s of [-1, 1]) {
        const flank = s * (side + 0.04);

        for (let i = 0; i < panes; i++) {
          const a = z - d / 2 + 0.23 + (i + 0.5) * step;
          const door = boardingBay(bus, j, i, s);
          if (door && (bus || tram)) {
            // HFP reports any door. Simulate all curbside bays together.
            doorStep = step;
            const rim = tram ? accent : ink;
            apertures.push(a);
            const x=flank+s*.075;
            for (const dir of [-1,1]) {
              const centre=a+dir*step*.243;
              const span=step*.474;
              // Whole leaves must share the same path, including trim and glass.
              const split = tram && (j !== 0 || i !== 0);
              leaf = (split ? 128 : 0) + (dir < 0 ? 128 : 64);
              box(x-s*.043,.844,centre,.032,1.05,step*.49,ink);
              const g=new T.PlaneGeometry(span-.058,1.971).rotateY(s*Math.PI/2);
              part(g,x,1.5405,centre,glass,open?13:1);
              for (const lip of [-1,1])
                box(x,1.515,centre+lip*(span/2-.031),.055,2.258,.071,rim);
              box(x,2.587,centre,.061,.142,span,rim);
              box(x,.465,centre,.061,.188,span,rim);
              box(x+s*.033,1.164,centre,.022,.046,span,accent);
              box(x,.377,centre,.053,.059,span,"#ffb128",0,2);
              if(dir<0)box(x,1.52,a,.05,2.36,.053,ink);
              leaf=0;
            }
            box(x,2.663,a,.091,.092,step,ink);
            for(const dir of [-1,1])
              box(flank,1.526,a+dir*(step/2-.016),.135,2.424,.076,ink);
            const button=new T.CylinderGeometry(.062,.062,.025,12).rotateZ(Math.PI/2);
            part(button,x+s*.049,1.295,a+step*.5-.056,"#62e492",2);
            // The medium shell has no seats. A dark vestibule fills
            // its recess while the interior batch resolves.
            if(!open)box(-1.07,1.6,a,.025,2.02,step,ink);
            box(-side+.045,.599,a,.29,.052,step-.052,"#ffb128");
            continue;
          }
          if (open) {
            const rim = tram ? accent : ink;
            const pane = (center, width, low, high, x) => {
              const g = new T.PlaneGeometry(width, high - low).rotateY(
                (s * Math.PI) / 2,
              );
              part(g, x, (low + high) * 0.5, center, glass, 13);
            };
            if (door) {
              box(flank, 0.844, a, 0.1, 1.05, step - 0.04, ink);
              const x = flank + s * 0.075;
              for (const dir of [-1, 1]) {
                const centre = a + dir * step * 0.243;
                const span = step * 0.474;
                pane(centre, span - 0.058, 0.555, 2.526, x);
                for (const lip of [-1, 1])
                  box(
                    x,
                    1.515,
                    centre + lip * (span / 2 - 0.031),
                    0.055,
                    2.258,
                    0.071,
                    rim,
                  );
                box(x, 2.587, centre, 0.061, 0.142, span, rim);
                box(x, 0.465, centre, 0.061, 0.188, span, rim);
                box(x + s * 0.033, 1.164, centre, 0.022, 0.046, span, accent);
                box(x, 0.377, centre, 0.053, 0.059, span, "#ffb128", 2);
              }
              box(x, 1.52, a, 0.05, 2.36, 0.053, ink);
              box(x, 2.663, a, 0.091, 0.092, step, ink);
              for (const dir of [-1, 1])
                box(
                  flank,
                  1.526,
                  a + dir * (step / 2 - 0.016),
                  0.135,
                  2.424,
                  0.076,
                  ink,
                );
              const button = new T.CylinderGeometry(
                0.062,
                0.062,
                0.025,
                12,
              ).rotateZ(Math.PI / 2);
              part(
                button,
                x + s * 0.049,
                1.295,
                a + step * 0.5 - 0.056,
                "#62e492",
                2,
              );
            } else {
              pane(a, step, 1.36, 2.701, flank);
              if (i === 1 && j === 0 && s < 0) {
                box(flank + 0.047, 2.426, a, 0.085, 0.38, 0.882, ink);
                part(
                  new T.PlaneGeometry(0.831, 0.342).rotateY(-Math.PI / 2),
                  flank - 0.003,
                  2.426,
                  a,
                  ink,
                  18,
                );
              }
              box(flank, 2.04, a - step / 2, 0.055, 1.51, 0.086, ink);
              box(flank, 1.372, a, 0.064, 0.061, step, ink);
              box(flank, 2.677, a, 0.063, 0.071, step, ink);
            }
            continue;
          }
          if (door) {
            box(flank, 1.52, a, 0.09, 2.4, step - 0.04, ink);
            for (let sign of [-1, 1]) {
              box(
                flank + s * 0.052,
                1.6,
                a + sign * step * 0.238,
                0.028,
                2.02,
                step * 0.41,
                glass,
                0,
                1,
              );
              box(
                flank + s * 0.07,
                1.16,
                a + sign * step * 0.238,
                0.035,
                0.068,
                step * 0.43,
                accent,
              );
              box(
                flank + s * 0.07,
                0.374,
                a + sign * step * 0.238,
                0.035,
                0.07,
                step * 0.43,
                "#ffb32c",
                0,
                2,
              );
            }
          } else {
            box(flank, 2.07, a - step / 2, 0.055, 1.69, 0.105, ink);
            box(
              flank,
              2.64,
              a,
              0.04,
              0.055,
              step - 0.08,
              i % 4 ? "#fce5b5" : "#eaf6ff",
              0,
              2,
            );

            box(flank, 1.98, a + 0.24, 0.055, 0.86, 0.036, "#c7a86c");
          }
        }
        if (open && tram) {
          box(flank, 3.073, z, 0.053, 0.195, d - 0.27, "#455058");
          for (let k = 0; k < 4; k++)
            box(
              flank + s * 0.031,
              3.016 + 0.039 * k,
              z,
              0.015,
              0.018,
              d - 0.31,
              ink,
            );
          box(flank, 2.869, z, 0.05, 0.192, d - 0.12, accent);
          if (j)
            for (let k = 0; k < 8; k++)
              box(
                s * (side - 0.072),
                1.68,
                z - segment / 2 + (k - 3.5) * 0.051,
                0.109,
                2.63,
                0.036,
                "#93979b",
              );
        }
        for (const sign of [-1, 1]) {
          // Keep the middle bogies out of the low-floor door wells.
          const wheelZ = z + sign * (d * 0.5 - (bus ? 2.54 : tram && j === 1 ? .96 : 1.75));
          const tire = (r, depth, offset, c) =>
            part(
              new T.CylinderGeometry(r, r, depth, 24).rotateZ(Math.PI / 2),
              s * (side + offset),
              0.512,
              wheelZ,
              c,
            );
          if (tram) {
            // A low skirt conceals most of the bogie on a low-floor tram.
            box(flank, 0.602, wheelZ, 0.075, 0.53, 1.96, paint, 0.036);
            box(flank + s * 0.042, 0.395, wheelZ, 0.028, 0.067, 1.95, ink);
            tire(0.346, 0.078, -0.15, ink);
            continue;
          }
          if (open && bus) {
            busWheel(part, s, side, wheelZ, sign < 0);
            continue;
          }
          tire(0.533, 0.11, 0.01, "#09101a");
          tire(0.51, 0.19, 0.012, "#171a22");
          tire(0.31, 0.22, 0.015, steel);
          tire(0.22, 0.235, 0.018, "#445166");
          tire(0.12, 0.25, 0.02, silver);
          box(
            flank,
            0.62,
            wheelZ - sign * 0.89,
            0.06,
            0.085,
            0.18,
            "#ffad38",
            0,
            2,
          );
        }
      }
    }
  if (!boat && mode !== "train")
    for (const s of [-1, 1]) {
      const end = s * length * 0.5;
      if (!near) {
        for (const sign of [-1, 1])
          box(
            sign * w * 0.36,
            0.82,
            end + s * 0.046,
            0.42,
            0.18,
            0.1,
            s < 0 ? "#d8fbff" : "#ff2528",
            0,
            2,
          );
        continue;
      }
      if (s > 0 && (tram || bus)) {
        part(rearShell(w, tram), 0, 0, end, paint, tram ? 6 : 7);
        continue;
      }
      if (tram || bus)
        vehicleFront({ bus, w, end, open, paint, accent, box, part });
    }
  const body=assemble(pieces, mode);
  return apertures.length ? cutBoardingBays(body, apertures, doorStep, open ? -w / 2 + .165 : -1.11) : body;
}

export function closeModel(mode) {
  const panes = [];
  const body = model(mode, true, panes);
  return [body, assemble(panes, mode)];
}
