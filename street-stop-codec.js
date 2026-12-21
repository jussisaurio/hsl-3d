import { streetStop } from "./domain/street-stop.js";

// Wire layout from bake-stops.py. Search rows end in the pole ID instead of
// the optional shelter coordinates. Do not pass one to the other decoder.
const tram = 1,
  roof = 2,
  bench = 4,
  board = 8,
  bin = 16;
const allFlags = tram | roof | bench | board | bin;
function validFlags(flags) {
  return (
    Number.isInteger(flags) &&
    flags >= 0 &&
    flags <= allFlags &&
    (!(flags & (bench | board)) || !!(flags & roof))
  );
}
const stopMode = (flags) => (flags & tram ? "tram" : "bus");
export function decodeStop(
  [x, z, angle, flags, code, name, lines, sx, sz],
  rank = 0,
  poleId,
) {
  if (!validFlags(flags) || (!(flags & roof) && (sx != null || sz != null)))
    throw Error("Invalid street stop flags or coordinates for " + code);
  return streetStop({
    x,
    z,
    angle,
    mode: stopMode(flags),
    code,
    name,
    lines,
    rank,
    poleId,
    bin: !!(flags & bin),
    shelter:
      flags & roof
        ? { x: sx, z: sz, bench: !!(flags & bench), display: !!(flags & board) }
        : null,
  });
}
export function decodeStops(rows) {
  return rows.map((row, rank) => decodeStop(row, rank));
}
export function stopFlags(stop) {
  return (
    (stop.mode === "tram" ? tram : 0) |
    (stop.bin ? bin : 0) |
    (stop.shelter
      ? roof |
        (stop.shelter.bench ? bench : 0) |
        (stop.shelter.display ? board : 0)
      : 0)
  );
}
export function hasShelter(flags) {
  return !!(flags & roof);
}

// Search serves a compact parallel index. The final field is always a GTFS
// pole number, including a zero sentinel for unmapped or ambiguous codes.
export function searchRow(stop, poleId) {
  const { x, z, angle, code, name, lines } = stop;
  return [x, z, angle, stopFlags(stop), code, name, lines, poleId ?? 0];
}
export function searchRows(stops, ids = {}) {
  return stops.map((source) => {
    const stop = decodeStop(source);
    return searchRow(stop, ids[stop.code]);
  });
}
export function decodeSearch(row) {
  const [x, z, angle, flags, code, name, lines, id] = row;
  if (
    row.length !== 8 ||
    !Number.isSafeInteger(id) ||
    id < 0 ||
    ![x, z, angle].every(Number.isFinite) ||
    !validFlags(flags) ||
    !code ||
    !name ||
    typeof lines !== "string"
  )
    throw Error("Invalid search stop " + code);
  return { x, z, angle, mode: stopMode(flags), code, name, lines, id };
}
