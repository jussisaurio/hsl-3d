import { recordingStart } from "./domain/replay.js";
import { legacyFields, reportFields } from "./domain/observation.js";

// Keep the order, nullable fields, timestamps and full coordinate precision.
// Separating columns lets gzip find repeated values across adjacent vehicles.
export function replayColumns(rows) {
  const keys = new Map(),
    services = [];
  const telemetry = rows.some(row => row.length === reportFields);
  const columns = Array.from({ length: telemetry ? 10 : 7 }, () => []);
  for (const row of rows) {
    if (row.length !== legacyFields && row.length !== reportFields)
      throw Error("Unsupported replay observation width " + row.length);
    const [time, mode, id, line, to, lat, lon, angle, speed, delay,
      nextStop = null, doors = null, acceleration = null, routeId = null] = row;
    const service = [mode, id, line, to];
    if (telemetry) service.push(routeId);
    const key = JSON.stringify(service);
    if (!keys.has(key)) {
      keys.set(key, services.length);
      services.push(service);
    }
    const values = [time, keys.get(key), lat, lon, angle, speed, delay];
    if (telemetry) values.push(nextStop, doors, acceleration);
    for (let i = 0; i < values.length; i++) columns[i].push(values[i]);
  }
  return [services, ...columns];
}

// Start the replay with a short time window. Keep one following report for
// each vehicle to interpolate sparse services exactly through the cutoff.
// First appearances and the order within each vehicle remain unchanged.
export function splitReplay(rows) {
  const start = recordingStart(rows);
  const cutoff = Math.min(start + 12, rows.at(-1)[0]);
  const seen = new Set(),
    opening = [],
    remaining = [];
  for (const row of rows) {
    if (row[0] <= cutoff) {
      seen.add(row[2]);
      opening.push(row);
    } else if (seen.delete(row[2])) opening.push(row);
    else remaining.push(row);
  }
  return [
    { start, cutoff, end: rows.at(-1)[0], columns: replayColumns(opening) },
    replayColumns(remaining),
  ];
}
