// The GTFS exporter rounds coordinates to five decimal places. Keep every
// decimal digit, including repeated points and backwards segments.
export const routeIndex = "/route-index.pack";
export function packRoute(patterns) {
  const bytes = [];
  function delta(n) {
    let v = (n << 1) ^ (n >> 31);
    while (v >= 128) {
      bytes.push((v & 127) | 128);
      v >>>= 7;
    }
    bytes.push(v);
  }
  function points(list) {
    let lat = 0,
      lon = 0;
    for (const [a, b] of list) {
      const x = Math.round(a * 1e5),
        y = Math.round(b * 1e5);
      if (
        x / 1e5 !== a ||
        y / 1e5 !== b ||
        Math.abs(a) > 90 ||
        Math.abs(b) > 180
      )
        throw Error("Route coordinate exceeds source precision");
      delta(x - lat);
      delta(y - lon);
      lat = x;
      lon = y;
    }
  }
  const header = patterns.map(({ to, line, stops }) => {
    points(line);
    points(stops);
    return [to, line.length, stops.map((s) => s[2])];
  });
  // JSON strings escape control characters, so LF terminates the header.
  return Buffer.concat([
    Buffer.from(JSON.stringify(header) + "\n"),
    Buffer.from(bytes),
  ]);
}

export function unpackRoute(bytes, project) {
  let i = bytes.indexOf(10);
  if (i < 0) throw Error("Missing route header");
  const header = JSON.parse(new TextDecoder().decode(bytes.subarray(0, i)));
  i++;
  function delta() {
    let n = 0,
      shift = 0,
      b;
    do {
      if (i >= bytes.length || shift > 21) throw Error("Invalid route delta");
      b = bytes[i++];
      n |= (b & 127) << shift;
      shift += 7;
    } while (b & 128);
    return (n >>> 1) ^ -(n & 1);
  }
  function points(n, names) {
    if (!Number.isInteger(n) || n < 0 || 2 * n > bytes.length - i)
      throw Error("Invalid route length");
    const result = new Array(n);
    let lat = 0,
      lon = 0;
    for (let j = 0; j < n; j++) {
      lat += delta();
      lon += delta();
      const p = project(lat / 1e5, lon / 1e5);
      if (names) p.push(names[j]);
      result[j] = p;
    }
    return result;
  }
  const patterns = header.map(([to, n, names]) => ({
    to,
    line: points(n),
    stops: points(names.length, names),
  }));
  if (i !== bytes.length) throw Error("Trailing route data");
  return patterns;
}
