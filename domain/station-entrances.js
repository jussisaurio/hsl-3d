// Central Station forecourt, HSL OSM extract ways 86361765 and 86361769.
// Local +Z points out to the pavement. Lane widths and lower passages
// approximate the architecture, all lengths in metres.
export const belt = {
  top: 1.61,
  pitch: 0.38,
  rise: 0.19,
  steps: 20,
  drop: 3.863,
  landing: 0.069,
  seconds: 0.76,
  railY: -0.978,
  railDepth: 5.508,
};

export function entrance(spec) {
  const { width, split, left, right } = spec;
  const clear = width / 2 - 0.42;
  if (
    !Number.isFinite(clear) ||
    !Number.isFinite(split) ||
    Math.abs(split) + 0.474 >= clear ||
    left === right
  )
    throw Error("Invalid entrance divider or lane pair");
  const lanes = {};
  for (const [side, kind] of [
    [-1, left],
    [1, right],
  ]) {
    if (!["up", "down", "stairs"].includes(kind))
      throw Error("Invalid entrance lane");
    const span = clear - side * split;
    const escalator = kind !== "stairs";
    const width = span - (escalator ? 0.474 : 0.224);
    lanes[kind] = {
      center: (split + side * clear) / 2,
      span,
      width,
      escalator,
      direction: kind === "down" ? 1 : -1,
      railOffset: width / 2 + 0.088,
    };
  }
  return { depth: 9.7, ...spec, lanes };
}

export const entrances = {
  K: entrance({
    code: "K",
    x: 106.22,
    z: 399.13,
    width: 4.82,
    yaw: 0.054 - Math.PI / 2,
    left: "up",
    right: "down",
    split: 0,
    lower: 11.55,
    divider: 1.07,
    signY: 0,
  }),
  L: entrance({
    code: "L",
    x: 175.14,
    z: 395.48,
    width: 6.56,
    yaw: 0.054 + Math.PI / 2,
    left: "stairs",
    right: "up",
    split: 0.81,
    lower: 14.15,
    divider: 1.81,
    signY: 128,
  }),
};
export const portals = Object.values(entrances);

export const forecourtRoutes = [
  {
    from: "K",
    to: "K",
    duration: 32,
    via: [
      [96, 398.3],
      [92, 400.5],
      [93, 404],
      [96, 404.6],
    ],
  },
  {
    from: "L",
    to: "K",
    duration: 108,
    via: [
      [182, 394.2],
      [187, 397],
      [187, 401],
      [181, 405],
      [151, 407],
      [125, 406],
      [101, 407],
    ],
  },
];

// Signed horizontal distance in each oriented footprint's frame.
// Use the continuous distance for the free camera, including at corners.
export function entryDistance(x, z) {
  let nearest = Infinity;
  for (const p of portals) {
    const dx = x - p.x,
      dz = z - p.z,
      c = Math.cos(p.yaw),
      s = Math.sin(p.yaw);
    const along = Math.abs(-dx * s - dz * c - p.depth / 2) - p.depth / 2;
    const across = Math.abs(c * dx - s * dz) - p.width / 2;
    nearest = Math.min(
      nearest,
      Math.hypot(Math.max(0, along), Math.max(0, across)) +
        Math.min(0, Math.max(along, across)),
    );
  }
  return nearest;
}
// Camera and label rays ask about thousands of points outside the station.
// Reject those before evaluating the oriented footprints. The bound is
// measured from each portal mouth to its farthest corner.
const bounds = portals.map(p => ({
  x: p.x, z: p.z, radius: Math.hypot(p.width / 2, p.depth),
}));
export function entryAt(x, z, margin = 0) {
  for (let i = 0; i < bounds.length; i++) {
    const {x: cx, z: cz, radius} = bounds[i];
    const reach = radius + Math.max(0, margin);
    if (Math.abs(x - cx) <= reach && Math.abs(z - cz) <= reach)
      return entryDistance(x, z) <= margin;
  }
  return false;
}
export function entryLift(x, z) {
  const t = Math.max(0, Math.min(1, (2.5 - entryDistance(x, z)) / 1.48));
  return 4.93 * t * t * (3 - 2 * t);
}
