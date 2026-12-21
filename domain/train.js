import { railProfile } from "./rail-profile.js";
// Nominal Sm5, metres above rail, -Z forward. Three-plus-two seating
// approximated from Kallerna's 2020 interior photographs. Pair centres are
// relative to the usable saloon, mirrored for the rear driving car.
const driving = { pairs: [-5.685, -0.545, 1.585], monitor: 1.04 };
const middle = {
  pairs: [-6.625, -4.495, -2.365, 2.365, 4.495, 6.625],
  monitor: 3.56,
};
export const sm5Design = {
  length: 75.2,
  chaseInset: 5.2,
  width: 3.2,
  cabDepth: 2.91,
  gap: 0.42,
  bogieInset: 3.06,
  driving,
  middle,
  cabDoor: 4.85,
  gangwayDoor: 2.6,
  centreDoor: 0,
  doorWidth: 1.62,
  facingPitch: 1.35,
  seatPitch: 0.47,
  banks: [
    { x: -0.757, count: 3 },
    { x: 0.99, count: 2 },
  ],
  seatHeight: 1.304,
};

export function compileTrain(design) {
  const {
    length,
    width,
    cabDepth,
    gap,
    seatPitch,
    facingPitch,
    seatHeight,
    doorWidth,
  } = design;
  // Four articulated sections share the shader's four non-central rail offsets.
  const sections = [
    { cab: -1, bay: design.driving },
    { cab: 0, bay: design.middle },
    { cab: 0, bay: design.middle },
    { cab: 1, bay: design.driving },
  ];
  const segment = length / sections.length;
  const half = length / 2;
  const rail = railProfile(segment, design.railOrder);
  if (
    ![
      length,
      width,
      cabDepth,
      gap,
      seatPitch,
      facingPitch,
      seatHeight,
      doorWidth,
      design.bogieInset,
    ].every(Number.isFinite) ||
    !(
      width > 0 &&
      design.chaseInset >= 0 && design.chaseInset <= segment &&
      gap > 0 &&
      cabDepth > 0 &&
      seatPitch >= 0.46 &&
      facingPitch >= 1.2 &&
      doorWidth > 0 &&
      seatHeight > 1.15 &&
      seatHeight < 1.5 &&
      design.bogieInset > 0 &&
      design.bogieInset < segment
    )
  )
    throw Error("Invalid train dimensions");
  if (design.banks.length !== 2) throw Error("Invalid train aisle");
  const banks = design.banks.map(({ x, count }) => {
    const w = count * seatPitch;
    if (
      !Number.isInteger(count) ||
      count < 1 ||
      !(Math.abs(x) + w / 2 < width / 2 - 0.09)
    )
      throw Error("Invalid train seat bank");
    return { x, count, w };
  });
  const left = banks[0].x + banks[0].w / 2,
    right = banks[1].x - banks[1].w / 2;
  if (!(left < 0 && right > 0 && right - left > 0.5))
    throw Error("Invalid train aisle");
  const aisle = (left + right) / 2;
  const seats = [];
  const cars = sections.map(({ cab, bay }, section) => {
    const start = -half + segment * section;
    const lo = start + (cab < 0 ? cabDepth : gap / 2);
    const hi = start + segment - (cab > 0 ? cabDepth : gap / 2);
    const centre = (lo + hi) / 2;
    const doors = cab
      ? [
          lo + (cab < 0 ? design.cabDoor : design.gangwayDoor),
          hi - (cab > 0 ? design.cabDoor : design.gangwayDoor),
        ]
      : [centre + design.centreDoor];
    if (
      doors.some(
        (z, i) =>
          !(
            z > lo + doorWidth / 2 &&
            z < hi - doorWidth / 2 &&
            (!i || z - doors[i - 1] > doorWidth)
          ),
      )
    )
      throw Error("Invalid train door");
    if (
      !Number.isFinite(bay.monitor) ||
      !(bay.monitor > 0 && bay.monitor < (hi - lo) / 2)
    )
      throw Error("Invalid train monitor");
    if (!bay.pairs.length) throw Error("Missing seating bays");
    const rows = [];
    for (const offset of cab > 0 ? [...bay.pairs].reverse() : bay.pairs) {
      const pair = centre + (cab > 0 ? -offset : offset);
      for (const facing of [1, -1]) {
        const z = pair - (facing * facingPitch) / 2;
        if (
          !(z > lo + 0.35 && z < hi - 0.35) ||
          (rows.length && z - rows.at(-1).z < 0.67) ||
          doors.some((door) => Math.abs(z - door) < doorWidth / 2 + 0.56)
        )
          throw Error("Train seats overlap a door, gangway or another row");
        const places = [];
        for (const { x, count } of banks) {
          const side = Math.sign(x);
          for (let column = 0; column < count; column++) {
            const slot = seats.length;
            const place = {
              slot,
              x: x + side * ((count - 1) / 2 - column) * seatPitch,
              y: seatHeight,
              z,
              facing,
              window: column === 0,
              handle: column === count - 1 ? -side : 0,
              occupied: false,
            };
            seats.push(place);
            places.push(place);
          }
        }
        rows.push({ z, y: seatHeight, facing, places });
      }
    }
    return {
      lo,
      hi,
      centre,
      cab,
      doors,
      rows,
      banks,
      doorWidth,
      monitor: bay.monitor,
      joint: cab < 0 ? null : start,
    };
  });

  // Board the forward intermediate car, in the quieter rear half of its
  // saloon. Choose an actual forward-facing window beside the aisle view.
  const saloon = cars.find((car) => !car.cab && car.centre < 0);
  const target = (saloon.doors[0] + saloon.hi) / 2;
  const windowSeat = saloon.rows
    .flatMap((row) => row.places)
    .filter((p) => p.facing < 0 && p.window && p.x > 0 && p.z > saloon.doors[0])
    .sort((a, b) => Math.abs(a.z - target) - Math.abs(b.z - target))[0];
  if (!windowSeat) throw Error("Missing passenger window");
  // One simulated passenger per facing pair, using a stable hash to distribute
  // window preferences. The chosen window and its neighbour stay free.
  for (const car of cars) {
    for (let i = 0; i < car.rows.length; i += 2) {
      const candidates = car.rows
        .slice(i, i + 2)
        .flatMap((r) => r.places)
        .filter((p) => p.window && !(p.z === windowSeat.z && p.x > 0));
      const seed = Math.imul(candidates[0].slot + 1, 0xc2b2ae35);
      candidates[((seed ^ (seed >>> 16)) >>> 0) % candidates.length].occupied =
        true;
    }
  }
  const window = {
    x: windowSeat.x - 0.215,
    y: windowSeat.y + 0.746,
    z: windowSeat.z - 0.42,
  };
  const seat = { x: aisle, y: windowSeat.y + 0.822, z: windowSeat.z + 0.56 };
  const bogies = [
    -half + design.bogieInset,
    ...cars.flatMap((c) => (c.joint == null ? [] : [c.joint])),
    half - design.bogieInset,
  ];
  return {
    length,
    width,
    segment,
    rail,
    chaseZ: rail.anchors.rearJoint + design.chaseInset,
    cars,
    seats,
    bogies,
    saloon,
    windowSeat,
    views: {
      driver: {
        eye: { x: 0, y: 2.64, z: rail.anchors.nose - 0.18 },
        aim: { x: 0, y: 1.3, z: rail.anchors.nose - 18 },
      },
      side: {
        eye: { x: 4.8, y: 2.15, z: -2.2 },
        aim: { x: 1.5, y: 2.04, z: -5.8 },
      },
      seat: {
        eye: seat,
        aim: { x: 0.18, y: 2.22, z: saloon.centre },
        portrait: { aim: { x: -0.75, y: 2.22, z: saloon.centre } },
      },
      window: {
        eye: window,
        aim: { x: window.x + 1.39, y: window.y - 0.035, z: window.z - 0.83 },
      },
      roof: {
        eye: { x: 1.14, y: 5.34, z: -2.94 },
        aim: { x: 0.04, y: 5.14, z: -8.35 },
        portrait: {
          eye: { x: 1.14, y: 5.34, z: -1.04 },
          aim: { x: 0.24, y: 4.35, z: -8.35 },
        },
      },
    },
  };
}

export const train = compileTrain(sm5Design);
