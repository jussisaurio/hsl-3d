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

// Write the terrain rise at the same sample points as lateral bending.
// A view can extrapolate past the nose along the front car's tangent.
export function railGrades(profile, v, ground, level, s, c, out) {
  const { stations } = profile;
  for (let i = 0; i < stations.length; i++) {
    const z = stations[i],
      x = v.railOffsets?.[i] ?? 0;
    out[i] = ground(v.x + z * s + x * c, v.z + z * c - x * s) - level;
  }
  return out;
}
