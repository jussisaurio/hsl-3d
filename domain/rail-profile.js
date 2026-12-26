import { suspend } from "./suspension.js";

const names = ["bogie 1", "bogie 2", "bogie 3", "bogie 4"];
// Four noncentral samples fit a single vec4. Local -Z is forward and
// the centre point is the pose origin, so it needs no packed component.
export function railSamples(
  half,
  joint,
  order = ["nose", "frontJoint", "rearJoint", "tail"],
) {
  const anchors = {
    nose: -half,
    frontJoint: -joint,
    rearJoint: joint,
    tail: half,
  };
  if (
    !(joint > 0 && half > joint && Number.isFinite(half)) ||
    order.length !== 4 ||
    new Set(order).size !== 4 ||
    order.some((key) => !Object.hasOwn(anchors, key))
  )
    throw Error("Invalid articulated rail profile");
  const lanes = Object.fromEntries(order.map((key, i) => [key, i]));
  return { lanes, anchors, stations: order.map((name) => anchors[name]) };
}

export function railProfile(segment, order) {
  return { segment, ...railSamples(2 * segment, segment, order) };
}

export const hingeLane = { front: 0, rear: 1 };

export function railShift(profile, values, z) {
  if (!values) return 0;
  const { lanes, segment } = profile;
  const q = Math.abs(z) / segment;
  const joint = values[z < 0 ? lanes.frontJoint : lanes.rearJoint];
  if (q < 1) return q * joint;
  const end = values[z < 0 ? lanes.nose : lanes.tail];
  return joint + (q - 1) * (end - joint);
}

// The shader interpolates each pair of neighbouring samples linearly.
// Project an eye in train-local coordinates onto those same bounded spans.
// Packed lane order is independent of the order along the track.
export function nearestRailPoint({ anchors, lanes }, offsets, x, z, out) {
  if (!offsets) {
    out.x = 0;
    out.z = Math.max(anchors.nose, Math.min(anchors.tail, z));
    return out;
  }
  let best = Infinity;
  let ax = offsets[lanes.nose],
    az = anchors.nose;
  for (const name of railEnds) {
    const bx = name ? offsets[lanes[name]] : 0;
    const bz = name ? anchors[name] : 0;
    const dx = bx - ax,
      dz = bz - az;
    const t = Math.max(
      0,
      Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)),
    );
    const px = ax + t * dx,
      pz = az + t * dz;
    const d2 = (x - px) ** 2 + (z - pz) ** 2;
    if (d2 < best) {
      best = d2;
      out.x = px;
      out.z = pz;
    }
    ax = bx;
    az = bz;
  }
  return out;
}
const railEnds = ["frontJoint", null, "rearJoint", "tail"];

// The mean over the length of a bogie and its neighbours, on springs. `far` away a kink
// of the ground is less than a pixel, so one look is enough.
export function bed(v, name, ground, x, z, s, c, far) {
  let mean = ground(x, z);
  if (v.clock !== undefined && !far) {
    const a = 6 + 0.2 * (v.pace ?? 0);
    mean = (mean + ground(x + a * s, z + a * c) + ground(x - a * s, z - a * c) + ground(x + 2 * a * s, z + 2 * a * c) / 2 + ground(x - 2 * a * s, z - 2 * a * c) / 2) / 4;
  }
  return suspend(v, name, mean, 2.5, 0.15);
}
export const railLevel = (v, ground, s, c, far) => bed(v, "middle", ground, v.x, v.z, s, c, far);

// Write the terrain rise at the same sample points as lateral bending.
// A view can extrapolate past the nose along the front car's tangent.
export function railGrades(profile, v, ground, level, s, c, out, far) {
  const { stations } = profile;
  for (let i = 0; i < stations.length; i++) {
    const z = stations[i],
      x = v.railOffsets?.[i] ?? 0;
    out[i] = bed(v, names[i], ground, v.x + z * s + x * c, v.z + z * c - x * s, s, c, far) - level;
  }
  return out;
}
