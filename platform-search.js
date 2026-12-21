import { qualifiedStop } from "./domain/stop-reference.js";
import { fold } from "./stop-search.js";

export function platforms(rows, project, [west, east, north, south], reservedCodes) {
  const result = [];
  const repeats = new Set(reservedCodes),
    seen = new Set();
  for (const [, , code] of rows) {
    if (seen.has(code)) repeats.add(code);
    seen.add(code);
  }
  for (const [lat, lon, code, name, mode, platform, lines, id] of rows) {
    const [x, z] = project(lat, lon);
    if (x < west || x > east || z < north || z > south) continue;
    result.push({
      x,
      z,
      code,
      ref: repeats.has(code) ? qualifiedStop(code, id) : code,
      name,
      mode,
      platform,
      lines,
      id,
      key: fold(name),
      pole: fold(code),
    });
  }
  return result;
}

export function serviceLabel(stop) {
  const mode = stop.mode[0].toUpperCase() + stop.mode.slice(1);
  return (
    mode +
    (stop.platform ? " · Track " + stop.platform : "") +
    " · " +
    stop.lines
  );
}
