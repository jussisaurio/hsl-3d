// Rebuild the original triangle order, including duplicated vertices and
// texture seams. Detail pages reference exact ranges in this triangle soup.
const legacy = 0x314c5348; // HSL1
const magic = 0x324c5348; // HSL2
export function packSurvey(bytes) {
  const values = new Uint32Array(
    bytes.buffer,
    bytes.byteOffset,
    bytes.byteLength / 4,
  );
  const count = bytes.length / 20;
  if (!Number.isInteger(count) || count % 3) throw Error("Malformed survey");
  const parts = [Buffer.from(new Uint32Array([magic, count]).buffer)];
  for (const start of [0, 3]) {
    const size = start === 0 ? 3 : 2;
    const dict = new Map(),
      codes = [],
      offsets = [];
    for (let i = start; i < values.length; i += 5) {
      const key =
        values[i] +
        "," +
        values[i + 1] +
        (size === 3 ? "," + values[i + 2] : "");
      const id = dict.get(key);
      // A zero adds one literal. Small backward references take one byte.
      let code = 0;
      if (id === undefined) {
        dict.set(key, dict.size);
        offsets.push(i);
      } else code = dict.size - id;
      while (code >= 128) {
        codes.push((code & 127) | 128);
        code >>>= 7;
      }
      codes.push(code);
    }
    parts.push(
      Buffer.from(new Uint32Array([dict.size, codes.length]).buffer),
      Buffer.from(codes),
    );
    // Adjacent literals usually lie on the same roof or wall. Difference
    // the IEEE-754 words modulo 2^32, never the floating-point coordinates.
    // Zigzag folds small negative differences into the same byte lanes.
    const n = offsets.length;
    const lanes = Buffer.alloc(n * size * 4);
    for (let d = 0; d < size; d++) {
      let previous = 0;
      for (let i = 0; i < n; i++) {
        const word = values[offsets[i] + d];
        const diff = (word - previous) | 0;
        previous = word;
        const code = (diff << 1) ^ (diff >> 31);
        const q = d * 4 * n + i;
        lanes[q] = code;
        lanes[q + n] = code >>> 8;
        lanes[q + 2 * n] = code >>> 16;
        lanes[q + 3 * n] = code >>> 24;
      }
    }
    parts.push(lanes);
  }
  return Buffer.concat(parts);
}

export function unpackSurvey(buffer) {
  const data = new Uint8Array(buffer);
  const view = new DataView(buffer);
  if (data.length < 8) return buffer;
  const version = view.getUint32(0, true);
  if (version !== magic && version !== legacy) return buffer;
  const count = view.getUint32(4, true);
  if (!count || count % 3 || count > data.length / 2)
    throw Error("Invalid survey size");
  const out = new Uint32Array(count * 5);
  const slots = new Uint32Array(count);
  let p = 8;
  for (const start of [0, 3]) {
    const size = start === 0 ? 3 : 2;
    const n = view.getUint32(p, true),
      codes = view.getUint32(p + 4, true);
    p += 8;
    const base = p + codes,
      end = base + n * size * 4;
    if (n > count || end > data.length) throw Error("Truncated survey");
    const previous = new Uint32Array(size);
    let used = 0;
    for (let i = start; i < out.length; i += 5) {
      let code = 0,
        shift = 0,
        byte;
      do {
        if (p >= base || shift > 21) throw Error("Invalid survey code");
        byte = data[p++];
        code |= (byte & 127) << shift;
        shift += 7;
      } while (byte & 128);
      if (code) {
        if (code > used) throw Error("Invalid survey reference");
        const from = slots[used - code];
        for (let d = 0; d < size; d++) out[i + d] = out[from + d];
      } else {
        if (used >= n) throw Error("Missing survey literal");
        for (let d = 0, q = base + used; d < size; d++, q += 4 * n) {
          const word =
            data[q] |
            (data[q + n] << 8) |
            (data[q + 2 * n] << 16) |
            (data[q + 3 * n] << 24);
          if (version === legacy) out[i + d] = word;
          else {
            const diff = (word >>> 1) ^ -(word & 1);
            out[i + d] = previous[d] = previous[d] + diff;
          }
        }
        slots[used++] = i;
      }
    }
    if (used !== n || p !== base) throw Error("Invalid survey dictionary");
    p = end;
  }
  if (p !== data.length) throw Error("Unexpected survey bytes");
  return out.buffer;
}
