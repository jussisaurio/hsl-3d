import { doorMotions, doorLeaves, leafTags } from "./coach-doors.js";
import { hingeLane, railSamples } from "./rail-profile.js";
import { coachDesigns } from "./coach-designs.js";

// UV.x packs a seat slot and a fractional face coordinate. Keep a
// distinct slot for the operator through CPU mesh creation and GLSL.
export const driverSlot = 200;
const standardPlinth = 0.977;
const bankInsets = [0.287, 0.739];
const rowOffsets = [-0.25, 0.25];
const sides = [-1, 1];
const slotsPerBay = rowOffsets.length * sides.length * bankInsets.length;

// A repeatable illustrative load with a preference for window seats.
// Empty bays still consume slots so moving a door doesn't reseed a full car.
function passengerPresent(slot, window) {
  return (slot * 37 + 3) % 17 < (window ? 9 : 4);
}
// The next seat on the same side that somebody in this one looks towards.
export function seatAhead(seats, { x, z, facing }) {
  return seats.filter((s) => Math.abs(s.x - x) < 0.1 && (s.z - z) * facing > 0.1)
    .sort((a, b) => Math.abs(a.z - z) - Math.abs(b.z - z))[0];
}
// Both the camera and footprint use the rigid section at a longitudinal
// station. The centre section follows the vehicle pose without a bend.
export function coachJoint(rail, z) {
  if (!rail) return;
  if (z < rail.front.pivot) return rail.front;
  if (z > rail.rear.pivot) return rail.rear;
}

function articulatedRail(length, segment) {
  const samples = railSamples(length / 2, segment / 2);
  return {
    ...samples,
    front: { pivot: samples.anchors.frontJoint, lane: hingeLane.front },
    rear: { pivot: samples.anchors.rearJoint, lane: hingeLane.rear },
  };
}

export function compileCoach(design) {
  const { length, width, sections, bayCount, jointGap, endMargin, driverX } =
    design;
  const { runningGear, operator, floor, recess } = design;
  const { headlights, tailLights } = design;
  const offsets = headlights?.offsets;
  if (
    !Array.isArray(offsets) ||
    !offsets.length ||
    ![...offsets, tailLights?.offset].every(
      (x) => Number.isFinite(x) && x > 0 && x < width / 2,
    ) ||
    ![headlights.height, tailLights?.height].every(
      (y) => Number.isFinite(y) && y > 0,
    )
  )
    throw Error("Invalid coach lamps");
  // Collapse a multi-lens cluster to its centre for projected light and
  // distant models. The close mesh retains the individual lenses.
  const lamps = {
    front: {
      ...headlights,
      offset: offsets.reduce((a, b) => a + b, 0) / offsets.length,
    },
    rear: tailLights,
  };
  const columnPitch = operator?.columnPitch;
  const tread = runningGear?.inner != null || runningGear?.outer != null;
  if (
    !["wheel", "lever"].includes(operator?.control) ||
    !Number.isInteger(operator.seed) ||
    !runningGear ||
    ![runningGear.radius, runningGear.height].every(
      (n) => Number.isFinite(n) && n > 0,
    ) ||
    (!tread &&
      !(runningGear.wheelInset > 0 && runningGear.wheelInset < width / 2)) ||
    (operator.control === "wheel" &&
      (!Number.isFinite(columnPitch) || !tread)) ||
    (tread &&
      (!Number.isFinite(runningGear.inner) ||
        !Number.isFinite(runningGear.outer) ||
        !(runningGear.inner < runningGear.outer) ||
        !(width / 2 + runningGear.inner > 0)))
  )
    throw Error("Invalid coach running gear");
  const { windscreen } = design;
  if (
    !sections.length ||
    ![windscreen?.eyeX, windscreen?.aimX, windscreen?.aimInset].every(
      Number.isFinite,
    )
  )
    throw Error("Missing coach section or windscreen");
  const segment = length / sections.length;
  const depth = segment - jointGap;
  const pitch = (depth - 2 * endMargin) / bayCount;
  if (
    ![length, width, jointGap, endMargin, driverX].every(Number.isFinite) ||
    !(
      Number.isFinite(floor) &&
      floor > 0 &&
      floor < standardPlinth &&
      Number.isFinite(recess) &&
      recess > 0 &&
      recess < width / 2 &&
      pitch >= 1.2 &&
      width >= 2.2 &&
      Number.isInteger(bayCount) &&
      jointGap >= 0 &&
      endMargin >= 0
    ) ||
    !Object.hasOwn(leafTags, design.doorStyle) ||
    sections.length * bayCount * slotsPerBay > driverSlot
  )
    throw Error("Unsupported coach dimensions or seat capacity");
  const nose = -length / 2 + jointGap / 2;
  const seats = [],
    doors = [];
  const view = design.passengerView;
  const roles = sections.length === 1 ? ["front"] : ["front", "middle", "rear"];
  if (
    roles.length !== sections.length ||
    !roles.includes(view?.section) ||
    !sides.includes(view.side) ||
    !sides.includes(view.facing)
  )
    throw Error("Invalid coach section or passenger view");
  // The best window seat has the open floor of a door in front of it.
  let windowSeat, behindDoor, display;
  let nextSlot = 0;
  const cars = sections.map(
    (
      {
        doors: entries,
        reverse = [],
        accessible = [],
        poles = [],
        axleInset,
        roof = design.defaultRoof,
      },
      section,
    ) => {
      if (!["battery", "frontCooler", "rearCooler", "collector"].includes(roof))
        throw Error("Invalid coach roof equipment");
      const role = roles[section];
      const leading = role === "front";
      if (
        ![...entries, ...reverse, ...poles].every(
          (i) => Number.isInteger(i) && i >= 0 && i < bayCount,
        ) ||
        [entries, reverse, accessible, poles].some(
          (plan) => new Set(plan).size !== plan.length,
        ) ||
        accessible.some((i) => !entries.includes(i) || (leading && i === 0)) ||
        !(axleInset > 0 && axleInset < depth / 2)
      )
        throw Error("Invalid door or axle placement");
      const centre = (section - (sections.length - 1) / 2) * segment;
      const bays = Array.from({ length: bayCount }, (_, i) => {
        const local = (i - (bayCount - 1) / 2) * pitch;
        const z = centre + local;
        const cab = leading && i === 0;
        const door = entries.includes(i);
        const clear = accessible.includes(i);
        if (door) doors.push(z);
        const plinth =
          local > (design.raisedAfter ?? Infinity) ? 1.125 : standardPlinth;
        if (clear && plinth !== standardPlinth)
          throw Error("Accessible coach bay requires a level floor");
        const facing = reverse.includes(i) ? 1 : -1;
        const rows = rowOffsets.map((offset) => {
          const t = local + offset * pitch;
          const banks = {};
          for (const side of sides) {
            const firstSlot = nextSlot;
            nextSlot += bankInsets.length;
            if (cab || clear || (side < 0 && door)) continue;
            const bank = (banks[side] = []);
            for (const [column, inset] of bankInsets.entries()) {
              const slot = firstSlot + column;
              const window = column === 0;
              const occupied = passengerPresent(slot, window);
              const seat = {
                slot,
                occupied,
                x: side * (width / 2 - inset),
                y: plinth + 0.097,
                z: centre + t,
                facing,
              };
              seats.push(seat);
              bank.push(seat);
              if (
                role === view.section &&
                side === view.side &&
                window &&
                facing === view.facing
              ) {
                if (offset * facing < 0) windowSeat ??= seat;
                else if (accessible.includes(i + facing)) behindDoor ??= seat;
              }
            }
          }
          return { t, banks };
        });
        const hasDisplay = !display && !cab && !door;
        if (hasDisplay) display = true;
        return {
          display: hasDisplay,
          accessible: clear,
          pole: poles.includes(i),
          rise: plinth - standardPlinth,
          local,
          z,
          door,
          cab,
          rows,
          plinth,
          leaves: door ? doorLeaves(design.doorStyle, cab, z, pitch) : null,
        };
      });
      return {
        section: role,
        centre,
        bays,
        axle: depth / 2 - axleInset,
        roof,
        cab: leading,
        joint: leading ? null : centre - segment / 2,
      };
    },
  );
  if (!windowSeat) throw Error("No passenger window matches the coach layout");
  windowSeat = behindDoor ?? windowSeat;
  // The edge of the lens would cut a head in the visitor's own row in half.
  for (const seat of seats) if (seat.z === windowSeat.z) seat.occupied = false;
  // Nobody sits close between the visitor and the view ahead.
  const ahead = seatAhead(seats, windowSeat);
  if (ahead && Math.abs(ahead.z - windowSeat.z) < pitch) ahead.occupied = false;
  const driver = {
    ...operator,
    y: 1.263,
    x: driverX,
    z: nose + 0.91,
    headZ: nose + 0.88,
  };
  const tail = cars.at(-1);
  return {
    design,
    lamps,
    runningGear,
    // The shell is built on -X and mirrored in the street. Distances
    // from the centreline are positive towards the pavement in simulation.
    entrance: {
      floor,
      flank: width / 2,
      landing: width / 2 - 0.595,
      sillDepth: 0.29,
      motions: doorMotions(pitch),
      halfOpening: pitch / 2 - 0.034,
      lintel: 2.59,
      shellCut: -width / 2 + recess,
      cabinCut: -width / 2 + 0.165,
    },
    diffuser: {
      offset: 0.59,
      height: 2.625,
      thickness: 0.066,
      width: 0.106,
      length: depth - 0.18,
    },
    rearAxle: tail.centre + tail.axle,
    hasTyres: tread,
    wheelHalfTrack: tread
      ? (width + runningGear.inner + runningGear.outer) / 2
      : width / 2 - runningGear.wheelInset,
    rail: sections.length === 3 ? articulatedRail(length, segment) : undefined,
    length,
    width,
    depth,
    pitch,
    segment,
    nose,
    cars,
    seats,
    doors,
    windowSeat,
    driver,
    wheel:
      operator.control === "wheel"
        ? { pitch: columnPitch, x: driverX, y: 1.585, z: driver.z - 0.417 }
        : null,
    // Coordinates in the mounted frame, after mirroring the coach shell.
    // The supporting section rotates both ends of each sightline together.
    views: {
      passenger: {
        eye: {
          x: -windowSeat.x + view.side * 0.09,
          y: windowSeat.y + 0.806,
          z: windowSeat.z + view.facing * 0.035,
        },
        // Along the car, a little towards the aisle: people on one side, the
        // street on the other.
        aim: {
          x: -windowSeat.x + view.side * 1.45,
          y: windowSeat.y + 0.55,
          z: windowSeat.z + view.facing * 5,
        },
        portrait: {
          aim: {
            x: -windowSeat.x + view.side * 1.15,
            y: windowSeat.y + 0.45,
            z: windowSeat.z + view.facing * 5,
          },
        },
      },
      driver: {
        eye: { x: -driver.x, y: 1.966, z: nose + 0.842 },
        aim: { x: -driver.x, y: -0.48, z: nose - 7.5 },
        portrait: { aim: { x: -driver.x, y: 0.344, z: nose - 7.5 } },
      },
      windscreen: {
        eye: { x: -windscreen.eyeX, y: 2.035, z: -length / 2 - 1.55 },
        aim: {
          x: -windscreen.aimX,
          y: 1.935,
          z: -length / 2 + windscreen.aimInset,
        },
        portrait: {
          eye: { x: -windscreen.eyeX, y: 2.035, z: -length / 2 - 2.16 },
        },
      },
    },
  };
}
export const coaches = Object.fromEntries(
  Object.entries(coachDesigns).map(([mode, design]) => [
    mode,
    compileCoach(design),
  ]),
);
