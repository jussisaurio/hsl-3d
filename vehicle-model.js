import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import { faceDepthOrigin, headFinish } from "./domain/head-parts.js";
import { hasBody, isCoach, vehicleProfiles } from "./domain/fleet-assets.js";
import { bodySize, fleetBodies } from "./domain/fleet.js";
import { coachDoor } from "./coach-door.js";
import {coaches} from "./domain/coach.js";
import { cutBoardingBays } from "./bus-apertures.js";
import { vehicleFront } from "./vehicle-front.js";
import { ferry } from "./ferry.js";
import { roofEquipment } from "./vehicle-roofs.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { sm5 } from "./sm5.js";
import { rearShell } from "./vehicle-shell.js";
const liveries = {
  bus: { paint: "#0074d0", accent: "#f4faff" },
  tram: { paint: "#006c50", accent: "#fbc038" },
  train: { paint: "#7345b9", accent: "#e9edfa" },
  ferry: { paint: "#124067", accent: "#f6f7fa" },
};
const steel = "#95a7b6",
  ink = "#101928",
  glass = "#244059",
  silver = "#dbe6f5";
// Keep primitive indices until this final expansion. The train light atlas
// depends on triangle order, including repeated corners between chart edges.
export function assemble(parts, mode) {
  const mirrored = isCoach(mode);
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
      finish === coachFinish.frontDisplay || finish === coachFinish.diffuser || finish === coachFinish.sideDisplay || finish === coachFinish.badge || finish === coachFinish.fleetNumber);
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
      if (finish === headFinish.skin) {
        // Seat number in integer U, head depth in fractional material ID.
        uv[2 * dst] = tex[2 * i] + 0.5 + portrait.getX(i);
        uv[2 * dst + 1] = portrait.getY(i);
        coat[4 * dst + 3] = faceDepthOrigin + portrait.getZ(i);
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

// Pleated rubber gaiter around a gangway, open underneath. Each fold is a
// flat pair of faces, so the ridges stay crisp while the joint bends.
function gaiter(width) {
  const xyz = [];
  const ring = (k) => {
    const inset = (k % 2) * 0.055;
    const x = width / 2 - inset, y = 3.075 - inset, z = (k / 18 - 0.5) * 0.52;
    return [[-x, 0.36, z], [-x, y - 0.2, z], [-x + 0.17, y, z], [x - 0.17, y, z], [x, y - 0.2, z], [x, 0.36, z]];
  };
  for (let k = 0; k < 18; k++) {
    const a = ring(k), b = ring(k + 1);
    for (let i = 0; i < 5; i++)
      xyz.push(...a[i], ...b[i], ...a[i + 1], ...a[i + 1], ...b[i], ...b[i + 1]);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("uv", new T.BufferAttribute(new Float32Array((xyz.length / 3) * 2), 2));
  g.computeVertexNormals();
  return g;
}

// Leave out the buried faces named in omit (upper case faces +). Plain and
// rounded boxes both store their six faces in this order.
function trim(g, omit) {
  const index = g.index ? [...g.index.array] : [...g.attributes.position.array.keys()].slice(0, g.attributes.position.count);
  g.setIndex(index.filter((_, i) => !omit.includes("XxYyZz"[Math.floor((6 * i) / index.length)])));
  return g;
}
const cubes = new Map();
function cube(omit) {
  let g = cubes.get(omit);
  if (!g) {
    cubes.set(omit, g = trim(new T.BoxGeometry(), omit));
  }
  return g;
}
export function model(mode, near) {
  return buildVehicle(mode, { near }).body;
}

// The same shell owns apertures and glass seams at every detail level.
// Only the interior worker supplies the fittings for the open body.
export function buildVehicle(mode, { near, layout = coaches[mode], interior }) {
  if (!hasBody(mode)) throw new Error("No 3D body for " + mode);
  const profile = vehicleProfiles[mode];
  const open = !!interior;
  const glazing = open ? [] : null;
  const { paint, accent } = liveries[mode];
  const { length, width: w } = layout ? bodySize(layout) : fleetBodies[mode];
  const pieces = [], boxes = new Map();
  // Writers share primitive caches, but only a leaf writer tags its geometry.
  const writers = new Map();
  function writer(tag = 0) {
    if (writers.has(tag)) return writers.get(tag);
    function part(g, x, y, z, c, finish = 0, sx = 1, sy = 1, sz = 1) {
      const piece = { g, x, y, z, c, finish: finish + tag, sx, sy, sz };
      if (open && (finish === 6 || finish === 7)) glazing.push(piece);
      if (finish === vehicleFinish.glazing) glazing.push(piece);
      else pieces.push(piece);
    }
    function box(x, y, z, a, b, d, c, r = 0, finish = 0, rx = 0, rz = 0, omit = "") {
      // A unit cube has exact half-size coordinates and axis normals.
      // Round dimensions before translating as in Three's BoxGeometry.
      if (!(near && r) && !rx && !rz && a > 0 && b > 0 && d > 0) {
        part(cube(omit), x, y, z, c, finish, Math.fround(a), Math.fround(b), Math.fround(d));
        return;
      }
      const key = a + "/" + b + "/" + d + "/" + r + "/" + rx + "/" + rz + "/" + omit;
      let g = boxes.get(key);
      if (!g) {
        g = near && r
          ? new RoundedBoxGeometry(a, b, d, 1, r)
          : new T.BoxGeometry(a, b, d);
        if (omit) trim(g, omit);
        if (rx) g.rotateX(rx);
        if (rz) g.rotateZ(rz);
        boxes.set(key, g);
      }
      part(g, x, y, z, c, finish);
    }
    const api = { box, part };
    writers.set(tag, api);
    return api;
  }
  const { box, part } = writer();
  const bus = profile.surface === "road",
    tram = profile.surface === "rail";
  if (profile.family === "rail") sm5({ box, part, near, furnish: interior?.carriage, layout });
  else if (profile.family === "ferry") ferry({ part, box, near, layout });
  else if (isCoach(mode)) {
    for (const car of layout.cars) {
      const { runningGear: gear, depth: d, pitch: step } = layout;
      const z = car.centre;
      const side = w / 2;
      // The moulded nose wraps the first pillar. Start the shell behind it
      // so no corner of a side panel pokes through the curve.
      const nose = near && car.cab ? (bus ? 0.2 : 0.42) : 0;
      const zc = z + nose / 2;
      const coach = (y, width, height, depth, c, r = 0, finish = 0, omit) =>
        box(0, y, zc, width, height, depth - nose, c, r, finish, 0, 0, omit);
      // The furnished tram opens this joint into a gangway.
      if (car.joint != null && !open)
        box(0, 1.71, car.joint, w - 0.22, 2.58, 0.65, "#303742", 0.12);
      if (!near) {
        // Stack the visible bands so millimetre-scale trim never competes
        // for the same depth sample in a high-altitude view.
        // Dark underfloor and low-poly axles keep the proxy grounded in
        // street views. One cylinder spans both tyres at each axle.
        coach(.3, w-.34, .23, d-.57, ink);
        for (const sign of [-1,1]) {
          const radius = gear.radius;
          const tyre = new T.CylinderGeometry(radius,radius,w+.015,8).rotateZ(Math.PI/2);
          part(tyre, 0, gear.height, z + sign * car.axle, "#1c2026", coachFinish.wheel);
        }
        coach(0.65, w, 0.84, d, paint);
        coach(1.165, w, 0.19, d, accent);
        coach(2.07, w, 1.62, d, glass, 0, vehicleFinish.window);
        // Open above and below: the roof is grey, as on the near model.
        coach(3.045, w, 0.33, d, accent, 0, 0, "Yy");
        coach(3.2, w, 0.02, d, "#acb6be", 0, 0, "XxyZz");
        for (const sign of [-1, 1])
          box(0, 3.32, z + sign * d * 0.21, 1.53, 0.32, 2.4, "#8997a7");
        continue;
      }
      if (open) coach(0.418, w - 0.12, 0.296, d - 0.13, ink, 0, vehicleFinish.rubber);
      else coach(0.59, w - 0.24, 0.64, d - 0.3, ink, 0.18);
      if (open) {
        // Open the lower body all the way to the aisle. Preserve the
        // exterior radii and trim but leave out horizontal caps above
        // floor level. The interior liners meet the underside of the sill.
        for (const [y, width, h, depth, c, r] of [
          [0.749, w, 0.89, d, paint, 0.105],
          [1.268, w + 0.026, 0.251, d + 0.031, ink, 0.065],
        ]) {
          const shell = new RoundedBoxGeometry(width, h, depth - nose, 1, r);
          const n = shell.attributes.normal,
            keep = [];
          for (let i = 0; i < n.count; i += 3) {
            const cap =
              Math.abs(n.getY(i) + n.getY(i + 1) + n.getY(i + 2)) > 2.9999;
            if (!cap || (y < 1 && n.getY(i) < 0)) keep.push(i, i + 1, i + 2);
          }
          shell.setIndex(keep);
          part(shell, 0, y, zc, c);
          shell.dispose();
        }
        coach(2.825, w + 0.026, 0.301, d + 0.031, ink, 0.068);
        coach(3.017, w, 0.206, d, bus ? paint : "#2c343a", 0.07, 0, "y");
        interior.cabin({ part, box, layout, car, bus });
      } else {
        coach(1.69, w, 2.85, d, paint, 0.23);
        coach(2.07, w + 0.026, 1.84, d + 0.035, ink, 0.21);
        coach(2.11, w + 0.048, 1.26, d - 0.44, glass, 0.11, near ? 5 : vehicleFinish.window);
      }
      coach(3.05, w - 0.018, 0.25, d - 0.04, accent, 0.12, 0, "y");
      if (open) {
        for (const s of [-1, 1])
          box(s * (side - 0.01), 1.1, zc, 0.066, 0.14, d - 0.12 - nose, accent);
      } else coach(1.1, w + 0.046, 0.14, d - 0.12, accent, 0.04);
      coach(0.38, w + 0.04, 0.105, d - 0.16, "#3b444c");
      coach(3.17, w - 0.2, 0.096, d - 0.41, "#acb6be", 0.04, 0, "y");
      for (const s of [-1, 1]) {
        box(s * (side - 0.19), 3.236, z, 0.065, 0.044, d - 0.72, steel, 0, 0, 0, 0, "y");
        if (bus)
          part(
            new T.PlaneGeometry(d - 0.23, 0.72).rotateY((s * Math.PI) / 2),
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
            box(s * (side - 0.01), 0.78, zc, 0.055, 0.035, d - 0.12 - nose, accent);
        else coach(0.78, w + 0.035, 0.035, d - 0.12, accent);
      }
      if (car.joint != null)
        part(gaiter(w - 0.05), 0, 0, car.joint, "#454b51", vehicleFinish.rubber);
      roofEquipment({ box, part, layout, car });
      for (let s of [-1, 1]) {
        const flank = s * (side + 0.04);

        for (const [i, bay] of car.bays.entries()) {
          const a = bay.z;
          if (s < 0 && bay.leaves) {
            coachDoor({
              writer, bay, flank, side, open, layout, ink, glass, accent,
              rim: tram ? accent : ink,
            });
            continue;
          }
          if (open) {
            const pane = new T.PlaneGeometry(step, 2.701-1.36).rotateY(s*Math.PI/2);
            part(pane,flank,(1.36+2.701)*.5,a,glass,vehicleFinish.glazing);
            if (bay.display && s < 0) {
              box(flank + 0.047, 2.426, a, 0.085, 0.38, 0.882, ink);
              part(
                new T.PlaneGeometry(0.831, 0.342).rotateY(-Math.PI / 2),
                flank - 0.003,
                2.426,
                a,
                ink,
                coachFinish.sideDisplay,
              );
            }
            // Bonded glazing. The structure sits behind one flush sheet of
            // glass and only the silicone joint reaches the surface.
            box(flank - s * 0.022, 2.03, a - step / 2, 0.03, 1.4, 0.07, ink, 0, 0, 0, 0, "Yy");
            box(flank, 2.03, a - step / 2, 0.012, 1.34, 0.014, ink, 0, vehicleFinish.rubber, 0, 0, s > 0 ? "xYy" : "XYy");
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
              vehicleFinish.lamp,
            );

            box(flank, 1.98, a + 0.24, 0.055, 0.86, 0.036, "#c7a86c");
          }
        }
        if (open && tram) {
          box(flank, 3.073, zc, 0.053, 0.195, d - 0.27 - nose, "#2c343a", 0, vehicleFinish.rubber);
          for (let k = 0; k < 4; k++)
            box(
              flank + s * 0.031,
              3.016 + 0.039 * k,
              zc,
              0.015,
              0.018,
              d - 0.31 - nose,
              "#6d7a82",
            );
          box(flank, 2.869, zc, 0.05, 0.192, d - 0.12 - nose, accent);
        }
        for (const sign of [-1, 1]) {
          // Keep the middle bogies out of the low-floor door wells.
          const wheelZ = z + sign * car.axle;
          const tire = (r, depth, offset, c, finish = coachFinish.wheel) =>
            part(
              new T.CylinderGeometry(r, r, depth, 24).rotateZ(Math.PI / 2),
              s * (side + offset),
              gear.height,
              wheelZ,
              c,
              finish,
            );
          if (tram) {
            // The skirt is cut away around each bogie in the paint shader.
            // Steel tyre, resilient web and hub, sprung frame and damper.
            // Profiles run inward from the tread as [radius, outset].
            for (const [c, ...profile] of [
              ["#7b8389", [1, -0.04], [1, 0.03], [0.96, 0.042], [0.83, 0.042]],
              ["#1d2226", [0.83, 0.042], [0.78, 0.005], [0.4, -0.03]],
              ["#6c767d", [0.4, -0.03], [0.36, 0.06], [0.27, 0.078], [0, 0.078]],
            ])
              part(
                new T.LatheGeometry(
                  profile.map(([r, x]) => new T.Vector2(r * gear.radius, x)), 18,
                ).rotateZ((-s * Math.PI) / 2),
                s * layout.wheelHalfTrack, gear.height, wheelZ, c, vehicleFinish.rubber,
              );
            const frame = (y, t, h, depth, c) =>
              box(s * (side - 0.21), y, wheelZ + t, 0.03, h, depth, c, 0, vehicleFinish.rubber);
            frame(0.39, 0, 0.4, 1.4, "#0c0f12");
            for (const end of [-1, 1]) {
              box(s * (side - 0.155), 0.33, wheelZ + end * 0.46, 0.1, 0.13, 0.2, "#39424a", 0, vehicleFinish.rubber);
              box(s * (side - 0.15), 0.46, wheelZ + end * 0.44, 0.07, 0.13, 0.08, "#8a6a2c", 0, vehicleFinish.rubber);
            }
            continue;
          }
          if (open && bus) {
            interior.busWheel(part, s, side, wheelZ, sign < 0, gear);
            continue;
          }
          tire(gear.radius * 1.12, 0.02, -0.25, "#07090c");
          tire(gear.radius, 0.26, -0.112, "#15171b");
          tire(gear.radius * 0.59, 0.266, -0.112, steel);
          tire(gear.radius * 0.45, 0.27, -0.112, "#343c45");
          tire(gear.radius * 0.225, 0.29, -0.112, silver);
          box(
            flank,
            0.62,
            wheelZ - sign * 0.89,
            0.06,
            0.085,
            0.18,
            "#ffad38",
            0,
            vehicleFinish.lamp,
          );
        }
      }
    }
    for (const s of [-1, 1]) {
      const end = s * length * 0.5;
      if (!near) {
        const lamp = s < 0 ? layout.lamps.front : layout.lamps.rear;
        for (const sign of [-1, 1])
          box(
            sign * lamp.offset,
            lamp.height,
            end + s * 0.046,
            0.42,
            0.18,
            0.1,
            s < 0 ? "#d8fbff" : "#ff2528",
            0,
            s < 0 ? vehicleFinish.lamp : vehicleFinish.brakeLamp,
          );
        continue;
      }
      if (s > 0) {
        part(rearShell(w, tram), 0, 0, end, paint, tram ? 6 : 7);
        continue;
      }
      vehicleFront({ bus, lamp: layout.lamps.front, w, end, open, paint, accent, box, part });
    }
  } else throw new Error("Missing body builder for " + mode);
  const shell = assemble(pieces, mode);
  const body = near && isCoach(mode) && layout.doors.length
    ? cutBoardingBays(shell, layout, open)
    : shell;
  return open ? { body, glass: assemble(glazing, mode) } : { body };
}
