import { doorMotions } from "./coach-doors.js";
import { railSamples } from "./rail-profile.js";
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
export function compileCoach(design) {
  const { length, width, sections, bayCount, jointGap, endMargin, driverX } =
    design;
  const { runningGear, operator, floor, recess } = design;
  const columnPitch = operator?.columnPitch;
  const tread = runningGear?.inner != null || runningGear?.outer != null;
  if (
    !["wheel", "lever"].includes(operator?.control) ||
    !Number.isInteger(operator.seed) ||
    !runningGear ||
    ![runningGear.radius, runningGear.height].every(
      (n) => Number.isFinite(n) && n > 0,
    ) ||
    (operator.control === "wheel" && (!Number.isFinite(columnPitch) || !tread)) ||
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
    !["stack", "split"].includes(design.doorStyle) ||
    sections.length * bayCount * slotsPerBay > driverSlot
  )
    throw Error("Unsupported coach dimensions or seat capacity");
  const nose = -length / 2 + jointGap / 2;
  const seats = [],
    doors = [];
  let windowSeat, display;
  let nextSlot = 0;
  const cars = sections.map(
    (
      { doors: entries, reverse = [], axleInset, roof = design.defaultRoof },
      section,
    ) => {
      if (!["battery", "frontCooler", "rearCooler", "collector"].includes(roof))
        throw Error("Invalid coach roof equipment");
      const leading = section === 0;
      if (
        ![...entries, ...reverse].every(
          (i) => Number.isInteger(i) && i >= 0 && i < bayCount,
        ) ||
        new Set(entries).size !== entries.length ||
        !(axleInset > 0 && axleInset < depth / 2)
      )
        throw Error("Invalid door or axle placement");
      const centre = (section - (sections.length - 1) / 2) * segment;
      const bays = Array.from({ length: bayCount }, (_, i) => {
        const local = (i - (bayCount - 1) / 2) * pitch;
        const z = centre + local;
        const cab = leading && i === 0;
        const door = entries.includes(i);
        if (door) doors.push(z);
        const plinth =
          local > (design.raisedAfter ?? Infinity) ? 1.125 : standardPlinth;
        const facing = reverse.includes(i) ? 1 : -1;
        const rows = rowOffsets.map((offset) => {
          const t = local + offset * pitch;
          const banks = {};
          for (const side of sides) {
            const firstSlot = nextSlot;
            nextSlot += bankInsets.length;
            if (cab || (side < 0 && door)) continue;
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
                !windowSeat &&
                leading &&
                side < 0 &&
                window &&
                offset > 0 &&
                facing < 0
              )
                windowSeat = seat;
            }
          }
          return { t, banks };
        });
        const hasDisplay = !display && !cab && !door;
        if (hasDisplay) display = true;
        return {
          display: hasDisplay,
          local,
          z,
          door,
          cab,
          rows,
          plinth,
          split: design.doorStyle === "split" && !cab,
        };
      });
      return {
        centre,
        bays,
        axle: depth / 2 - axleInset,
        roof,
        cab: leading,
        joint: leading ? null : centre - segment / 2,
      };
    },
  );
  if (!windowSeat)
    throw Error("No forward curbside passenger window in the leading car");
  windowSeat.occupied = false;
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
    tyreHalfTrack: tread
      ? (width + runningGear.inner + runningGear.outer) / 2
      : undefined,
    rail:
      sections.length === 3 ? railSamples(length / 2, segment / 2) : undefined,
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
    // The leading section rotates both ends of each sightline together.
    views: {
      passenger: {
        eye: {
          x: -windowSeat.x - 0.09,
          y: windowSeat.y + 0.806,
          z: windowSeat.z - 0.035,
        },
        aim: { x: 4.85, y: 1.84, z: windowSeat.z - 3.48 },
        portrait: { aim: { x: 4.85, y: 1.65, z: windowSeat.z - 3.86 } },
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
