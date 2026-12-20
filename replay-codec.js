// One independent stream per numeric field. Most position reports fit
// integer microdegrees. Finer readings use an unmodified float64 escape.
// Keys and times follow the preceding row. Motion follows each service.
const legacy = { version: 1, magic: 0x31524648, scales: [1, 1, 1e6, 1e6, 1, 100, 1] };
// HFR2 adds pole id, door state and acceleration. Preserve route ids
// verbatim in the service dictionary, including any leading zeroes.
const telemetry = { version: 2, magic: 0x32524648, scales: [...legacy.scales, 1, 1, 100] };

// Build only. The browser only needs the reader below.
export function packReplay([services, ...columns], metadata = {}) {
  const { scales, magic } = columns.length === legacy.scales.length ? legacy : telemetry;
  if (columns.length !== scales.length) throw Error("Unsupported replay columns");
  const count = columns[0].length;
  const header = Buffer.from(JSON.stringify({ services, count, metadata }));
  const prefix = Buffer.alloc(8 + 4 * scales.length);
  prefix.writeUInt32LE(magic);
  prefix.writeUInt32LE(header.length, 4);
  const parts = [prefix, header];
  for (let field = 0; field < scales.length; field++) {
    const source = columns[field], scale = scales[field];
    if (source.length !== count) throw Error("Replay column length");
    const previous = new Float64Array(services.length);
    const bytes = Buffer.alloc(count * 9);
    let at = 0;
    for (let i = 0; i < count; i++) {
      const value = source[i];
      if (value === null) {
        bytes[at++] = 0;
        continue;
      }
      if (!Number.isFinite(value)) throw Error("Invalid replay number");
      const key = field < 2 ? 0 : columns[1][i];
      const word = Math.round(value * scale);
      const delta = word - previous[key];
      // Reserve zero for null and one for the escape. Neither updates
      // the predictor. The next precise reading resumes the delta stream.
      if (!Number.isSafeInteger(word) || !Object.is(word / scale, value) ||
          Math.abs(delta) > 0x7ffffffe || Object.is(value, -0)) {
        bytes[at++] = 1;
        bytes.writeDoubleLE(value, at);
        at += 8;
        continue;
      }
      previous[key] = word;
      let code = 2 + (((delta << 1) ^ (delta >> 31)) >>> 0);
      while (code >= 128) {
        bytes[at++] = 128 | (code & 127);
        code >>>= 7;
      }
      bytes[at++] = code;
    }
    prefix.writeUInt32LE(at, 8 + field * 4);
    parts.push(bytes.subarray(0, at));
  }
  return Buffer.concat(parts);
}

export function openReplay(buffer) {
  const view = new DataView(buffer);
  const data = new Uint8Array(buffer);
  if (data.length < 8) throw Error("Invalid replay header");
  const magic = view.getUint32(0, true);
  const { scales, version } = magic === legacy.magic ? legacy : telemetry;
  const header = 8 + scales.length * 4;
  if (data.length < header || (magic !== legacy.magic && magic !== telemetry.magic))
    throw Error("Invalid replay header");
  let offset = header + view.getUint32(4, true);
  const { services, count, metadata } = JSON.parse(new TextDecoder().decode(data.subarray(header, offset)));
  if (!Array.isArray(services) || services.some(s => !Array.isArray(s) || s.length !== (version === 1 ? 4 : 5)))
    throw Error("Invalid replay dictionary");
  const positions = new Uint32Array(scales.length);
  const ends = new Uint32Array(scales.length);
  for (let i = 0; i < scales.length; i++) {
    positions[i] = offset;
    const length = view.getUint32(8 + i * 4, true);
    offset += length;
    if (length < count || offset > data.length) throw Error("Truncated replay column");
    ends[i] = offset;
  }
  if (offset !== data.length || !Number.isSafeInteger(count) || count < 0)
    throw Error("Invalid replay size");
  const stride = services.length;
  const previous = new Float64Array(stride * scales.length);
  function next(field, key) {
    let pos = positions[field];
    const end = ends[field];
    if (pos >= end) throw Error("Missing replay value");
    let code = data[pos++];
    if (code >= 128) {
      code &= 127;
      let shift = 7, byte;
      do {
        if (pos >= end || shift > 28) throw Error("Invalid replay delta");
        byte = data[pos++];
        code |= (byte & 127) << shift;
        shift += 7;
      } while (byte & 128);
    }
    if (code === 1) {
      if (pos + 8 > end) throw Error("Truncated replay literal");
      positions[field] = pos + 8;
      return view.getFloat64(pos, true);
    }
    positions[field] = pos;
    if (!code) return null;
    code -= 2;
    const word = previous[field * stride + key] += (code >>> 1) ^ -(code & 1);
    return word / scales[field];
  }
  let cursor = 0;
  return {
    metadata,
    version,
    count,
    read(append, limit = count) {
      const stop = Math.min(count, cursor + limit);
      for (; cursor < stop; cursor++) {
        const time = next(0, 0), key = next(1, 0);
        const service = services[key];
        if (!service) throw Error("Invalid replay service");
        const lat = next(2, key), lon = next(3, key), angle = next(4, key);
        const speed = next(5, key), delay = next(6, key);
        if (version === 1)
          append(time, service[0], service[1], service[2], service[3], lat, lon, angle, speed, delay);
        else
          append(time, service[0], service[1], service[2], service[3], lat, lon, angle, speed, delay,
            next(7, key), next(8, key), next(9, key), service[4]);
      }
      if (cursor < count) return false;
      if (positions.some((pos, i) => pos !== ends[i])) throw Error("Unused replay bytes");
      return true;
    }
  };
}
