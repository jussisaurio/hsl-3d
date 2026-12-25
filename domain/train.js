import { railProfile } from "./rail-profile.js";
import { seatAhead } from "./coach.js";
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
  windowPitch: 1.94,
  facingPitch: 1.35,
  seatPitch: 0.47,
  banks: [
    { x: -0.757, count: 3 },
    { x: 0.99, count: 2 },
  ],
  seatHeight: 1.304,
  passengerView: { saloon: "front", side: 1, facing: -1 },
};

// Door leaves share the centre seam and keep fixed frame clearances as
// the opening changes. Coordinates are longitudinal metres in train space.
export function doorway(z, width) {
  const half = width / 2;
  const panel = half - 0.04;
  const glass = panel - 0.195;
  const outerGlass = glass - 0.012;
  if (!(outerGlass > 0)) throw Error("Invalid train door glazing");
  const leaves = [-1, 1].map((side) => ({
    side,
    z: z + side * (half / 2 - 0.01),
    jamb: z + side * (half - 0.03),
    rail: z + side * (half + 0.14),
    partition: z + side * (half + 0.203),
  }));
  return {
    z,
    width,
    lo: z - half,
    hi: z + half,
    leaves,
    panel,
    glass,
    outerPanel: panel - 0.015,
    outerGlass,
    stile: panel / 2 - 0.046,
    step: width - 0.06,
    drip: width - 0.02,
  };
}

export function windowBays(lo, hi, doors, pitch) {
  const windows = [];
  let start = lo;
  function spanTo(end) {
    const span = end - start;
    // Keep the full end posts and a gap for the vestibule partitions.
    const inset = 0.079;
    if (span < 0.55) throw Error("Invalid train window span");
    const count = Math.max(1, Math.round(span / pitch));
    const posts = Array.from(
      { length: count + 1 },
      (_, i) => start + inset + ((span - 2 * inset) * i) / count,
    );
    windows.push({ mid: (start + end) / 2, span, posts });
  }
  for (const door of doors) {
    spanTo(door.lo);
    start = door.hi;
  }
  spanTo(hi);
  return windows;
}

// Choose a real window looking towards the vestibule. A new seat pitch
// or pillar spacing can put the closest candidate behind a window post.
function passengerMounts(cars, view, aisle) {
  const { saloon: name, side, facing } = view ?? {};
  const saloon = name && cars.find((car) => car.saloon === name);
  if (!saloon || ![-1, 1].includes(side) || ![-1, 1].includes(facing))
    throw Error("Invalid train passenger view");
  const [door] = saloon.doors;
  const target = (door.z + (facing < 0 ? saloon.hi : saloon.lo)) / 2;
  const rows = saloon.rows
    .filter((row) => row.facing === facing && (door.z - row.z) * facing > 0)
    .sort((a, b) => Math.abs(a.z - target) - Math.abs(b.z - target));
  for (const row of rows) {
    const windowSeat = row.places.find(
      (p) => p.window && Math.sign(p.x) === side,
    );
    const eye = {
      x: windowSeat.x - side * 0.215,
      y: windowSeat.y + 0.746,
      z: windowSeat.z + facing * 0.42,
    };
    const aim = {
      x: eye.x + side * 1.39,
      y: eye.y - 0.035,
      z: eye.z + facing * 0.83,
    };
    const z =
      eye.z +
      ((aim.z - eye.z) * (side * saloon.glassX - eye.x)) / (aim.x - eye.x);
    if (
      !saloon.windows.some(
        ({ mid, span, posts }) =>
          Math.abs(z - mid) < span / 2 &&
          posts.every((post) => Math.abs(post - z) > 0.15),
      )
    )
      continue;
    return {
      saloon,
      windowSeat,
      window: { eye, aim },
      seat: {
        eye: {
          x: aisle,
          y: windowSeat.y + 0.822,
          z: windowSeat.z - facing * 0.56,
        },
        aim: { x: 0.18, y: 2.22, z: saloon.centre },
        portrait: { aim: { x: -0.75, y: 2.22, z: saloon.centre } },
      },
    };
  }
  throw Error("Missing unobstructed passenger window");
}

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
    { cab: 0, bay: design.middle, saloon: "front" },
    { cab: 0, bay: design.middle, saloon: "rear" },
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
      design.windowPitch,
    ].every(Number.isFinite) ||
    !(
      width > 0 &&
      design.chaseInset >= 0 &&
      design.chaseInset <= segment &&
      gap > 0 &&
      cabDepth > 0 &&
      seatPitch >= 0.46 &&
      facingPitch >= 1.2 &&
      doorWidth > 0 &&
      design.windowPitch >= 0.55 &&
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
  const cars = sections.map(({ cab, bay, saloon }, section) => {
    const start = -half + segment * section;
    const lo = start + (cab < 0 ? cabDepth : gap / 2);
    const hi = start + segment - (cab > 0 ? cabDepth : gap / 2);
    const centre = (lo + hi) / 2;
    const centres = design.doors ? design.doors.map((z) => centre + z) : cab
      ? [
          lo + (cab < 0 ? design.cabDoor : design.gangwayDoor),
          hi - (cab > 0 ? design.cabDoor : design.gangwayDoor),
        ]
      : [centre + design.centreDoor];
    if (
      centres.some(
        (z, i) =>
          !(
            z > lo + doorWidth / 2 &&
            z < hi - doorWidth / 2 &&
            (!i || z - centres[i - 1] > doorWidth)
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
    const doors = centres.map((z) => doorway(z, doorWidth));
    const windows = windowBays(lo, hi, doors, design.windowPitch);
    const rows = [];
    for (const offset of cab > 0 ? [...bay.pairs].reverse() : bay.pairs) {
      const pair = centre + (cab > 0 ? -offset : offset);
      for (const facing of [1, -1]) {
        const z = pair - (facing * facingPitch) / 2;
        if (
          !(z > lo + 0.35 && z < hi - 0.35) ||
          (rows.length && z - rows.at(-1).z < 0.67) ||
          doors.some((door) => z > door.lo - 0.56 && z < door.hi + 0.56)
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
      saloon,
      cab,
      doors,
      rows,
      banks,
      windows,
      glassX: width / 2 - 0.01,
      monitor: bay.monitor,
      joint: cab < 0 ? null : start,
    };
  });

  const { saloon, windowSeat, window, seat } = passengerMounts(
    cars,
    design.passengerView,
    aisle,
  );
  // One simulated passenger per facing pair, using a stable hash to distribute
  // window preferences. The chosen window, its neighbour and the window seat
  // that the visitor looks towards stay free.
  const ahead = seatAhead(seats, windowSeat);
  for (const car of cars) {
    for (let i = 0; i < car.rows.length; i += 2) {
      const candidates = car.rows
        .slice(i, i + 2)
        .flatMap((r) => r.places)
        .filter(
          (p) =>
            p.window &&
            !(p.z === windowSeat.z && Math.sign(p.x) === Math.sign(windowSeat.x)) &&
            p !== ahead,
        );
      const seed = Math.imul(candidates[0].slot + 1, 0xc2b2ae35);
      // Company in the visitor's own bay sits across the aisle and faces them.
      const chosen = candidates.length < 3
        ? candidates.find((p) => p.facing !== windowSeat.facing)
        : candidates[((seed ^ (seed >>> 16)) >>> 0) % candidates.length];
      chosen.occupied = true;
    }
  }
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
        eye: { x: 0, y: 2.64, z: rail.anchors.nose + 1.11 },
        aim: { x: 0, y: 1.3, z: rail.anchors.nose - 18 },
      },
      side: {
        eye: { x: 4.8, y: 2.15, z: -2.2 },
        aim: { x: 1.5, y: 2.04, z: -5.8 },
      },
      seat,
      window,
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
