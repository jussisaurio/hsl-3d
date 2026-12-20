// The monitor writes numbers and one unquoted gesture name. Accept earlier
// headings and additional measurements without moving existing fields.
export function frameTable(csv, clock = "timestamp") {
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  const names = header.split(",");
  const time = names.indexOf(clock);
  if (time < 0 || new Set(names).size !== names.length)
    throw Error("Invalid frame CSV header");
  function timestamp(line) {
    const value = line.split(",", time + 1)[time];
    if (!value || !Number.isFinite(Number(value)))
      throw Error("Missing frame timestamp");
    return Number(value);
  }
  return { header, lines, names, timestamp };
}

export function readFrames(csv) {
  return readRows(csv, "timestamp");
}

export function readIntervals(csv) {
  return readRows(csv, "startUnixMs");
}

function readRows(csv, clock) {
  const { names, lines } = frameTable(csv, clock);
  return lines.map((line) => {
    const values = line.split(",");
    if (values.length !== names.length) throw Error("Incomplete frame row");
    const frame = Object.fromEntries(
      names.map((name, i) => {
        const value = values[i];
        if (!value) return [name, undefined];
        if (name === "gesture") return [name, value];
        if (!Number.isFinite(Number(value)))
          throw Error("Invalid frame value for " + name);
        return [name, Number(value)];
      }),
    );
    if (!Number.isFinite(frame[clock]))
      throw Error("Missing frame timestamp");
    return frame;
  });
}
