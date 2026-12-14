// Keep the order, nullable fields, timestamps and full coordinate precision.
// Separating columns lets gzip find repeated values across adjacent vehicles.
export function replayColumns(rows) {
  const keys = new Map(),
    services = [];
  const columns = Array.from({ length: 7 }, () => []);
  for (const [
    time,
    mode,
    id,
    line,
    to,
    lat,
    lon,
    angle,
    speed,
    delay,
  ] of rows) {
    const service = [mode, id, line, to];
    const key = JSON.stringify(service);
    if (!keys.has(key)) {
      keys.set(key, services.length);
      services.push(service);
    }
    const values = [time, keys.get(key), lat, lon, angle, speed, delay];
    for (let i = 0; i < values.length; i++) columns[i].push(values[i]);
  }
  return [services, ...columns];
}

export function readReplay(
  [services, times, keys, lat, lon, angles, speeds, delays],
  append,
) {
  for (let i = 0; i < times.length; i++) {
    const [mode, id, line, to] = services[keys[i]];
    append(
      times[i],
      mode,
      id,
      line,
      to,
      lat[i],
      lon[i],
      angles[i],
      speeds[i],
      delays[i],
    );
  }
  return times;
}

// Start the replay with a short time window. Keep one following report for
// each vehicle to interpolate sparse services exactly through the cutoff.
// First appearances and the order within each vehicle remain unchanged.
export function splitReplay(rows) {
  const start = rows[Math.floor(rows.length * 0.005)][0];
  const cutoff = start + 12;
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
