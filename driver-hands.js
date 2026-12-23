import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import * as T from "three";

// Rings swept along a centreline. `axis` runs across the hand, so a bent
// finger cannot twist. U is the position across, V the position along. The
// shader places nails, creases and knuckles from those two numbers.
function sweep(rows, axis, count, part = 0) {
  const pos = [], uv = [], index = [];
  const last = rows.length - 1;
  let total = 0;
  const along = rows.map(({ p }, i) => (total += i ? p.distanceTo(rows[i - 1].p) : 0));
  for (let j = 0; j <= last; j++) {
    const { p, across, thick } = rows[j];
    const path = rows[Math.min(last, j + 1)].p.clone().sub(rows[Math.max(0, j - 1)].p).normalize();
    const b = new T.Vector3().crossVectors(axis, path).normalize();
    const a = new T.Vector3().crossVectors(path, b);
    for (let i = 0; i < count; i++) {
      const t = (2 * Math.PI * (i + 0.5)) / count, s = Math.sin(t), c = Math.cos(t);
      pos.push(...p.clone().addScaledVector(a, across * s).addScaledVector(b, thick * c).toArray());
      uv.push(0.5 + 0.49 * s, part + along[j] / total);
      if (!j) continue;
      const k = (i + 1) % count, u = j * count;
      index.push(u - count + i, u - count + k, u + i, u - count + k, u + k, u + i);
    }
  }
  // The palm ends inside the knuckles, a digit at its open tip.
  if (part < 2) for (let i = 1; i < count - 1; i++) index.push(last * count, last * count + i, last * count + i + 1);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

// Girth along a digit: knuckle, slim shaft, middle joint, pad, round tip.
const girth = [[0, 1.04], [0.2, 0.97], [0.43, 1.03], [0.7, 0.92], [0.9, 0.9], [0.97, 0.7], [1, 0.36]];
function digit(joints, radius, taper, axis, count) {
  const curve = new T.CatmullRomCurve3(joints, false, "centripetal");
  return sweep(girth.map(([t, k]) => {
    const r = radius * k * (1 - taper * t);
    return { p: curve.getPointAt(t), across: r, thick: r * 0.92 };
  }), axis, count);
}

// Both hands close around the actual control: a T-bar under the palm, or
// the rim of the wheel at a quarter to three. All in the rider's frame.
function pose(side, { control, columnPitch }) {
  if (control === "lever") {
    const at = (x, y, z) => new T.Vector3(side * x, y, z);
    return {
      at, axis: new T.Vector3(1, 0, 0),
      palm: [[0.221, 0.428, 0.233, 0.026, 0.019], [0.229, 0.436, 0.257, 0.031, 0.018],
        [0.238, 0.441, 0.28, 0.037, 0.0165], [0.246, 0.444, 0.302, 0.0395, 0.0145],
        [0.25, 0.443, 0.319, 0.0375, 0.0115], [0.251, 0.44, 0.33, 0.03, 0.006]],
      finger(i) {
        const f = i - 1.5, d = [0.001, 0.006, 0.003, -0.007][i];
        const x = 0.251 + 0.0182 * f;
        return [[0.248 + 0.018 * f, 0.446, 0.311 + d], [x, 0.441, 0.356 + d],
          [x, 0.414, 0.379 + d], [x, 0.393, 0.369 + d / 2]];
      },
      thumb: [[0.214, 0.432, 0.26], [0.195, 0.426, 0.286], [0.183, 0.415, 0.312], [0.182, 0.403, 0.337]],
    };
  }
  // Coordinates here are: out from the rim, towards the driver, up the rim.
  const c = Math.cos(columnPitch), s = Math.sin(columnPitch);
  const at = (a, b, u) => new T.Vector3(side * (0.193 + a), 0.322 + u * c + b * s, 0.417 + u * s - b * c);
  return {
    at, axis: new T.Vector3(0, c, s),
    palm: [[0.0, 0.08, -0.004, 0.026, 0.019], [0.014, 0.058, 0, 0.031, 0.018],
      [0.027, 0.036, 0.002, 0.037, 0.016], [0.036, 0.014, 0.002, 0.039, 0.014],
      [0.04, -0.004, 0.001, 0.037, 0.0115], [0.038, -0.015, 0, 0.03, 0.006]],
    finger(i) {
      const u = 0.0182 * (1.5 - i), d = [0, 0.003, 0.001, -0.004][i];
      return [[0.041, 0.001, u * 1.05], [0.012, -0.031 - d, u], [-0.02, -0.021 - d, u], [-0.027, 0.003, u]];
    },
    thumb: [[0.014, 0.05, 0.018], [-0.003, 0.034, 0.034], [-0.013, 0.0235, 0.053], [-0.015, 0.021, 0.074]],
  };
}

// Skin is less saturated than the painted cheeks it has to match, because
// no portrait texture tones it down.
function handTone(skin) {
  const c = new T.Color(skin);
  const grey = 0.3 * c.r + 0.59 * c.g + 0.11 * c.b;
  return "#" + c.lerp(new T.Color(grey, grey, grey), 0.36).getHexString();
}

export function driverHands(emit, { skin, coat, side, operator, elbow, wrist }) {
  const lever = operator.control === "lever";
  const { at, axis, palm, finger, thumb } = pose(side, operator);
  const tone = handTone(skin), count = lever ? 7 : 6;
  const hand = (g) => emit(g, tone, coachFinish.hand);
  // The heel of the palm leaves the cuff where the forearm ends.
  const end = new T.Vector3(...wrist), slip = end.clone().sub(at(...palm[0].slice(0, 3)));
  hand(sweep(palm.map(([a, b, c, across, thick], i) => ({
    p: at(a, b, c).addScaledVector(slip, Math.max(0, 1 - i / 3)), across, thick,
  })), axis, lever ? 10 : 8, 2));
  for (let i = 0; i < 4; i++)
    hand(digit(finger(i).map((p) => at(...p)), i === 3 ? 0.0079 : 0.009, 0.14, axis, count));
  hand(digit(thumb.map((p) => at(...p)), 0.0122, 0.2, axis, count));

  // A turned shirt cuff, then the hem of the jacket over it.
  const arm = end.clone().sub(new T.Vector3(...elbow)).normalize();
  const flat = new T.Vector3(1, 0, 0);
  const band = (rows, colour, finish) =>
    emit(sweep(rows.map(([d, r]) => ({ p: end.clone().addScaledVector(arm, d), across: r * 1.06, thick: r * 0.9 })), flat, 7), colour, finish);
  band([[-0.012, 0.034], [0.012, 0.0335], [0.0145, 0.029]], "#c9d3da", vehicleFinish.matte);
  band([[-0.034, 0.0405], [-0.004, 0.0415], [-0.001, 0.0385], [-0.004, 0.033]], coat,
    lever ? vehicleFinish.matte : coachFinish.sleeve);
}
