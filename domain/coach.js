// Nominal metres in the unmirrored model. -Z is forward, -X is the curb.
// A section's bays have equal pitch. A door takes the curb bank only.
// The occupied driver partition replaces the first offside bank.
export const coachDesigns = {
  bus: {
    length: 12.8,
    width: 2.55,
    bayCount: 9,
    jointGap: 0,
    endMargin: 0.23,
    driverX: 0.614,
    raisedAfter: 2,
    doorStyle: "stack",
    sections: [{ doors: [0, 5], axleInset: 2.54 }],
    seat: { fabric: "#25568a", shell: "#728597", pad: "#244e7a" },
  },
  tram: {
    length: 28,
    width: 2.4,
    bayCount: 6,
    jointGap: 0.46,
    endMargin: 0.23,
    driverX: 0,
    doorStyle: "split",
    sections: [
      { doors: [0, 3], reverse: [2, 5], axleInset: 1.75 },
      { doors: [1, 4], reverse: [2, 5], axleInset: 0.96 },
      { doors: [2], reverse: [2, 5], axleInset: 1.75 },
    ],
    seat: { fabric: "#187087", shell: "#6c8387", pad: "#8a4037" },
  },
};

// UV.x packs a seat slot and a fractional face coordinate. Keep a
// distinct slot for the operator through CPU mesh creation and GLSL.
export const driverSlot = 200;
const bankInsets = [0.287, 0.739];
const rowOffsets = [-0.25, 0.25];
const sides = [-1, 1];
const slotsPerBay = rowOffsets.length * sides.length * bankInsets.length;

// A repeatable illustrative load with a preference for window seats.
// Empty bays still consume slots so moving a door doesn't reseed a full car.
function passengerPresent(slot, window) {
  return (slot * 37 + 3) % 17 < (window ? 9 : 4);
}
export const axleHeight = 0.512;
export function compileCoach(design) {
  const { length, width, sections, bayCount, jointGap, endMargin, driverX } =
    design;
  const segment = length / sections.length;
  const depth = segment - jointGap;
  const pitch = (depth - 2 * endMargin) / bayCount;
  if (
    ![length, width, jointGap, endMargin, driverX].every(Number.isFinite) ||
    !(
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
    ({ doors: entries, reverse = [], axleInset }, section) => {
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
        const cab = section === 0 && i === 0;
        const door = entries.includes(i);
        if (door) doors.push(z);
        const plinth = local > (design.raisedAfter ?? Infinity) ? 1.125 : 0.977;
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
                section === 0 &&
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
      return { centre, bays, axle: depth / 2 - axleInset };
    },
  );
  if (!windowSeat)
    throw Error("No forward curbside passenger window in the leading car");
  windowSeat.occupied = false;
  const driver = { x: driverX, z: nose + 0.91, headZ: nose + 0.88 };
  return {
    design,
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
    wheel: { x: driverX, y: 1.585, z: driver.z - 0.417 },
    eye: {
      x: -windowSeat.x - 0.09,
      y: windowSeat.y + 0.806,
      z: windowSeat.z - 0.035,
    },
  };
}
export const coaches = Object.fromEntries(
  Object.entries(coachDesigns).map(([mode, design]) => [
    mode,
    compileCoach(design),
  ]),
);
