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
  passengerView: { direction: -1, side: -1, rowsBehind: 1 },
};

// End and side runs share endpoints with the clipped corner. The same
// rail profile serves both the boarding deck and the upper promenade.
function guardrail(x, z, cutX, cutZ) {
  return {
    x,
    z,
    sideEnd: z - cutZ,
    endWidth: 2 * (x - cutX),
    corner: {
      x: x - cutX / 2,
      z: z - cutZ / 2,
      length: Math.hypot(cutX, cutZ),
      angle: Math.atan2(cutZ, cutX),
    },
  };
}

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
    passengerView,
  } = design;
  const { height, sideRail, endRail, towerEnd } = deck;
  const halfWidth = width / 2,
    halfLength = length / 2;
  const lower = {
    height: 2,
    halfWidth,
    halfLength,
    rail: guardrail(halfWidth - 0.32, halfLength - 0.4, 1.46, 1.45),
  };
  const saloon = {
    side: sideRail - 0.24,
    end: endRail - 1.36,
    sill: lower.height + 0.81,
    lintel: height - 0.68,
  };
  const promenade = {
    ...deck,
    rail: guardrail(sideRail, endRail, 0.77, 0.8),
    edge: { x: sideRail + 0.13, z: endRail + 0.16 },
    lamp: { x: sideRail - 0.94, y: height - 0.44, z: endRail - 0.55 },
    raft: { x: sideRail - 0.52, z: towerEnd + 0.91 },
    ring: { x: sideRail - 1.39, y: height + 0.61, z: endRail + 0.09 },
  };
  const wheelhouse = {
    ...bridge,
    base: bridge.sill - 0.76,
    side: sideRail - 0.37,
    end: bridge.glazingEnd - 0.25,
  };
  const seating = {
    rows,
    firstRow,
    pitch,
    bankOffset,
    baseWidth: benchWidth - 0.31,
    baseDepth: 0.34,
    backWidth: benchWidth - 0.01,
    aisle: bankOffset - benchWidth / 2,
  };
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
      saloon.lintel > saloon.sill &&
      promenade.edge.x < halfWidth &&
      promenade.edge.z < halfLength &&
      lower.rail.sideEnd > saloon.end &&
      wheelhouse.base > height + 2.37 &&
      towerEnd > bridge.glazingEnd &&
      wheelhouse.end > 0.85 &&
      Number.isInteger(rows) &&
      rows > 0 &&
      pitch >= 1.05 &&
      firstRow > promenade.raft.z + 1.17 &&
      firstRow + (rows - 1) * pitch < endRail - 0.8 &&
      bankOffset + benchWidth / 2 < sideRail - 0.2 &&
      seating.aisle >= 0.6 &&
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
        // The bench ahead of the camera stays free as well.
        const kept = direction === passengerView.direction && side === passengerView.side &&
          (row === passengerView.rowsBehind || row === passengerView.rowsBehind + 1);
        for (const offset of [-seatPitch, 0, seatPitch]) {
          seats.push({
            x: x + offset,
            y: bench.y,
            z,
            direction,
            slot: seats.length,
            reserved: kept,
          });
        }
      }
    }
  }
  if (!reserved) throw Error("Missing ferry passenger bench");
  // Where people can be on the open deck. Who is there is decided on the way,
  // see simulation/deck-company.js. `facing` turns from +Z, as a heading does.
  // Whoever sits right ahead of the camera would fill the view.
  const ahead = (p) => Math.abs(p.x - reserved.x) < 1.4 && Math.abs(p.z - reserved.z - reserved.direction * 1.5) < 1.5;
  const company = seats.filter((p) => !p.reserved && !ahead(p)).map((p) => ({
    x: p.x, y: height, z: p.z - p.direction * 0.05, facing: p.direction > 0 ? 0 : Math.PI, seated: true, height: p.y - height,
  }));
  const at = { x: sideRail - 0.34, z: endRail - 0.36 }, viewer = reserved;
  for (const side of [-1, 1]) {
    for (const direction of [-1, 1]) {
      // Along the sides, clear of the raft, and not beside the camera.
      for (let z = firstRow + 0.3; z < endRail - 1.2; z += 1.13)
        if (side !== viewer.side || direction !== viewer.direction || Math.abs(z - Math.abs(viewer.z)) > 1.7)
          company.push({ x: side * at.x, y: height, z: direction * z, facing: (side * Math.PI) / 2, rail: 1.1 });
      for (const x of [0.45, 1.5])
        company.push({ x: side * x, y: height, z: direction * at.z, facing: direction > 0 ? 0 : Math.PI, rail: 1.1 });
    }
  }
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
      aim: { x: 1.8, y: height + 0.95, z: -halfLength - 4.1 },
      portrait: { aim: { x: 6.4, y: height + 0.95, z: -halfLength - 4.1 } },
    },
    bridge: {
      eye: { x: 0, y: bridge.sill + 0.78, z: -bridge.glazingEnd - 0.19 },
      aim: { x: 0, y: bridge.sill - 0.8, z: -halfLength - 6.1 },
    },
  };
  return {
    length,
    width,
    lower,
    saloon,
    deck: promenade,
    bridge: wheelhouse,
    seating,
    views,
    benches,
    company,
    seats,
  };
}
export const ferryLayout = compileFerry(ferryDesign);
