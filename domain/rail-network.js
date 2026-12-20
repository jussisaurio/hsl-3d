import { project } from "./grid.js";

// These names and codes join three different sources. The route patterns
// use Finnish names, Digitraffic uses station codes and the 3D platforms
// have passenger-facing labels and extents measured in local metres.
export const central = {
  code: "HKI",
  name: "Helsinki",
  label: "Helsinki Central",
  // Include the forecourt and approaches in the station board prompt.
  board: { west: -40, east: 275, north: -35, south: 485, maxDistance: 260 },
  platforms: { west: 12, east: 205, north: 0, south: 348 },
};
export function inBoardRange(station, x, z, distance) {
  const { west, east, north, south, maxDistance } = station.board;
  return (
    distance <= maxDistance &&
    x >= west &&
    x <= east &&
    z >= north &&
    z <= south
  );
}
export function atCentralPlatform({ mode, x, z }) {
  const { west, east, north, south } = central.platforms;
  return mode === "train" && x >= west && x <= east && z >= north && z <= south;
}

// Ring Rail Line. Both HSL patterns call at the airport once and visit
// the central terminus twice. The transfer area covers both mapped LEN
// platforms (V0531 and V0536 in platform-stops.json) and a train length.
const [x, z] = project(60.31578, 24.96865);
export const airport = {
  code: "LEN",
  name: "Lentoasema",
  english: "Airport",
  x,
  z,
  radius: 100,
};
export const ringRail = {
  terminal: central,
  via: airport,
  lines: ["I", "P"],
  branches: ["TKL", "MYR"],
};

export function destinationLabel(station) {
  return station.english
    ? station.name + " · " + station.english
    : station.name;
}

export function railDeparture(codes, loop = ringRail) {
  if (codes.at(-1) !== loop.terminal.code) return;
  const pivot = codes.indexOf(loop.via.code);
  if (pivot < 0 || pivot !== codes.lastIndexOf(loop.via.code)) return;
  return {
    destination: destinationLabel(loop.via),
    via: codes.slice(0, pivot).find((code) => loop.branches.includes(code)),
  };
}

// A station display can use a longer name than the timetable.
export function sameStop(display, name) {
  return (
    display === name || (display === central.label && name === central.name)
  );
}

// A change of headsign is evidence of a through ride only at the advertised
// intermediate station. Never join separate runs at the outer terminus.
export function throughCall(previous, next, loop = ringRail) {
  const via = loop.via;
  if (
    previous.line !== next.line ||
    !loop.lines.includes(previous.line) ||
    previous.to !== via.name ||
    next.to !== loop.terminal.name ||
    !(next.time >= previous.time && next.time - previous.time <= 12)
  )
    return false;
  return (
    Math.hypot(previous.x - via.x, previous.z - via.z) <= via.radius &&
    Math.hypot(next.x - via.x, next.z - via.z) <= via.radius
  );
}

// Work in ordered stop occurrences. A headsign alone cannot tell us which
// leg to use when the route is incomplete or visits the pivot twice.
export function railLeg(stops, to, loop = ringRail) {
  const end = stops.length - 1;
  if (
    end < 2 ||
    stops[0][2] !== loop.terminal.name ||
    stops[end][2] !== loop.terminal.name
  )
    return;
  const pivot = stops.findIndex((stop) => stop[2] === loop.via.name);
  if (
    pivot <= 0 ||
    pivot !== stops.findLastIndex((stop) => stop[2] === loop.via.name)
  )
    return;
  if (to === loop.via.name) return { first: 0, last: pivot };
  if (to === loop.terminal.name) return { first: pivot, last: end };
}
