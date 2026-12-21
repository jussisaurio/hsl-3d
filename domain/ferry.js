// Nominal Suomenlinna II promenade. X spans the deck, -Z points toward
// the reference bow, and heights are metres above the waterline.
export const ferryDesign = {
  length: 33.8,
  width: 8.5,
  deck: { height: 4.85, sideRail: 3.93, endRail: 14.12, towerEnd: 4.34 },
  bridge: { sill: 8.3, glazingEnd: 3.67 },
  rows: 5,
  firstRow: 6.82,
  pitch: 1.44,
  bankOffset: 2.04,
  benchWidth: 2.6,
  seatPitch: 0.68,
  passengers: 6,
  passengerView: { direction: -1, side: -1, rowsBehind: 1 },
};

export function compileFerry(design) {
  const {
    length,
    width,
    deck,
    bridge,
    rows,
    firstRow,
    pitch,
    bankOffset,
    benchWidth,
    seatPitch,
    passengers,
    passengerView,
  } = design;
  const { height, sideRail, endRail, towerEnd } = deck;
  if (
    ![
      length,
      width,
      height,
      sideRail,
      endRail,
      towerEnd,
      firstRow,
      pitch,
      bankOffset,
      benchWidth,
      seatPitch,
      bridge.sill,
      bridge.glazingEnd,
    ].every(Number.isFinite) ||
    !(
      height > 0 &&
      sideRail < width / 2 &&
      endRail < length / 2 &&
      bridge.sill > height &&
      towerEnd > bridge.glazingEnd &&
      bridge.glazingEnd > 0 &&
      Number.isInteger(rows) &&
      rows > 0 &&
      pitch >= 1.05 &&
      firstRow > towerEnd + 1.9 &&
      firstRow + (rows - 1) * pitch < endRail - 0.8 &&
      bankOffset + benchWidth / 2 < sideRail - 0.2 &&
      bankOffset - benchWidth / 2 >= 0.6 &&
      seatPitch >= 0.55 &&
      seatPitch + 0.26 < benchWidth / 2
    )
  )
    throw Error("Invalid ferry deck or bench clearance");
  const benches = [],
    seats = [];
  let reserved;
  for (const direction of [-1, 1]) {
    for (let row = 0; row < rows; row++) {
      for (const side of [-1, 1]) {
        const x = bankOffset * side,
          z = direction * (firstRow + row * pitch);
        const bench = {
          x,
          z,
          y: height + 0.505,
          direction,
          side,
          width: benchWidth,
        };
        benches.push(bench);
        const selected =
          direction === passengerView.direction &&
          side === passengerView.side &&
          row === passengerView.rowsBehind;
        if (selected) reserved = bench;
        for (const offset of [-seatPitch, 0, seatPitch]) {
          seats.push({
            x: x + offset,
            y: bench.y,
            z,
            direction,
            slot: seats.length,
            reserved: selected,
          });
        }
      }
    }
  }
  if (!reserved) throw Error("Missing ferry passenger bench");
  // Keep the entire camera bench clear, including the lateral view.
  const available = seats.filter((p) => !p.reserved);
  if (
    !Number.isInteger(passengers) ||
    passengers < 0 ||
    passengers > available.length
  )
    throw Error("Invalid ferry passenger count");
  const rank = (p) => Math.imul(p.slot + 1, 0x9e3779b1) >>> 0;
  const riders = available
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, passengers);
  const bench = {
    x: reserved.x,
    y: reserved.y + 0.745,
    z: reserved.z + reserved.direction * 0.04,
  };
  const views = {
    bench: {
      eye: bench,
      aim: {
        x: bench.x + reserved.side * 9.16,
        y: bench.y - 0.55,
        z: bench.z + reserved.direction * 6.7,
      },
    },
    deck: {
      eye: { x: 0, y: height + 1.66, z: -towerEnd - 0.84 },
      aim: { x: 1.8, y: height + 0.95, z: -21 },
      portrait: { aim: { x: 6.4, y: height + 0.95, z: -21 } },
    },
    bridge: {
      eye: { x: 0, y: bridge.sill + 0.78, z: -bridge.glazingEnd - 0.19 },
      aim: { x: 0, y: bridge.sill - 0.8, z: -23 },
    },
  };
  return { length, width, deck, bridge, views, benches, riders, seats };
}
export const ferryLayout = compileFerry(ferryDesign);
