import { walkingProfile } from "./street.js";

// Local metres. +X follows the pavement, -Z is the open side facing traffic.
// Heights are measured from terrain plus the platform island correction.
export const shelterDesign = {
  slab: { length: 4.14, depth: 1.36, thickness: 0.36, top: 0.074 },
  roof: { length: 4.18, depth: 1.42, y: 2.528, thickness: 0.111 },
  glass: {
    end: 1.94,
    back: 0.586,
    endSpan: 1.121,
    backSpan: 3.81,
    y: 1.324,
    height: 2.14,
  },
  bench: {
    x: 0.46,
    length: 2.36,
    y: 0.538,
    thickness: 0.063,
    first: 0.043,
    pitch: 0.097,
    slats: 4,
    slatDepth: 0.078,
    back: 0.42,
    supports: [-0.372, 1.27],
    supportZ: 0.23,
    supportWidth: 0.087,
    supportDepth: 0.315,
  },
};

export function compileShelter({ slab, roof, glass, bench }) {
  if (
    !Number.isInteger(bench.slats) ||
    bench.slats < 1 ||
    !(
      bench.length > 0 &&
      bench.slatDepth > 0 &&
      bench.pitch > 0 &&
      glass.end > 0 &&
      glass.back > 0 &&
      glass.endSpan > 0 &&
      glass.backSpan > 0 &&
      glass.height > 0 &&
      glass.end * 2 <= roof.length &&
      glass.back * 2 <= roof.depth &&
      bench.y > slab.top &&
      Math.abs(bench.x) + bench.length / 2 < glass.end
    )
  )
    throw new RangeError("Invalid stop shelter dimensions");
  const halfLength = roof.length / 2,
    halfDepth = roof.depth / 2;
  const panes = [
    { x: 0, z: glass.back, width: glass.backSpan, side: false, density: 0.83, poster: false },
    ...[-1, 1].map((sign) => ({
      x: sign * glass.end,
      z: 0,
      width: glass.endSpan,
      side: true,
      density: 0.76,
      // A lit poster case closes the downstream end. Waiting passengers look
      // for their vehicle through the glass at the other one.
      poster: sign > 0,
    })),
  ];
  const slats = Array.from(
    { length: bench.slats },
    (_, i) => bench.first + i * bench.pitch,
  );
  const front = slats[0] - bench.slatDepth / 2;
  const rear = slats.at(-1) + bench.slatDepth / 2;
  // The posts close the short gaps at the ends of each pane. Keep the
  // road-facing opening clear even where the roof extends over the kerb.
  const barriers = panes.map((pane) => ({
    x: pane.x,
    z: pane.z,
    halfLength: pane.side ? 0.035 : glass.end,
    halfDepth: pane.side ? glass.back + 0.04 : 0.04,
  }));
  const withBench = [
    ...barriers,
    {
      x: bench.x,
      z: (bench.back + front) / 2,
      halfLength: bench.length / 2,
      halfDepth: (bench.back - front) / 2,
    },
  ];
  const clearance = (u, v) => ({
    halfLength: halfLength + u,
    halfDepth: halfDepth + v,
  });
  return {
    slab,
    barriers,
    withBench,
    roof: { ...roof, halfLength, halfDepth, top: roof.y + roof.thickness / 2 },
    glass: {
      ...glass,
      panes,
      bottom: glass.y - glass.height / 2,
      top: glass.y + glass.height / 2,
    },
    bench: {
      ...bench,
      slats,
      front,
      rear,
      top: bench.y + bench.thickness / 2,
      seatZ: (front + rear) / 2,
      seats: [bench.x - bench.length / 4, bench.x + bench.length / 4],
    },
    // Waiting pedestrians need a body radius. Alighting also needs space
    // for the passenger to turn and the camera to settle.
    walker: clearance(walkingProfile.radius, walkingProfile.radius),
    transfer: clearance(0.34, 0.42),
    landing: clearance(0.61, 0.61),
    umbrella: clearance(0.59, 0.58),
  };
}
export const shelterLayout = compileShelter(shelterDesign);
