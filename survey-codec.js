// Rebuild the original triangle order, including duplicated vertices and
// texture seams. Detail pages reference exact ranges in this triangle soup.
const legacy = 0x314c5348; // HSL1
const delta = 0x324c5348; // HSL2
const grid = 0x334c5348; // HSL3
const magic = 0x344c5348; // HSL4
const block = 128;
const place = [1, 6, 36];
// Expand three base-six digits into three 3-bit fields once. A sentinel
// above the last digit signals when to consume the next triangle.
const corners = /* @__PURE__ */ Uint16Array.from(
  { length: 216 },
  (_, i) =>
    512 | (i % 6) | ((Math.floor(i / 6) % 6) << 3) | (Math.floor(i / 36) << 6),
);

// Each atlas packs multiple source textures at different scales. Estimate
// their UV spacing locally from short sorted gaps, then refine the estimate
// using longer gaps close to an integer multiple. This is only a predictor.
// A bad fit costs bytes but cannot change a coordinate.
function atlasStep(samples) {
  const sorted = [...samples].filter(Number.isFinite).sort((a, b) => a - b);
  const gaps = [];
  for (let i = 1; i < sorted.length; i++) {
    const gap = sorted[i] - sorted[i - 1];
    if (gap > 1e-6) gaps.push(gap);
  }
  if (!gaps.length) return 0;
  gaps.sort((a, b) => a - b);
  let step = gaps[Math.floor(gaps.length * 0.04)];
  for (let limit = 8; limit < 32768; limit *= 4) {
    let squares = 0,
      product = 0;
    const stride = Math.ceil(limit / 100);
    for (let i = 1; i < sorted.length; i++) {
      const gap = sorted[i] - sorted[Math.max(0, i - stride)];
      const units = gap / step,
        q = Math.round(units);
      if (q > 0 && q <= limit && Math.abs(q - units) < 0.08) {
        squares += q * q;
        product += q * gap;
      }
    }
    if (squares) step = product / squares;
  }
  return Number.isFinite(Math.fround(step)) ? Math.fround(step) : 0;
}

function packAtlas(values, offsets) {
  const n = offsets.length;
  const floats = new Float32Array(
    values.buffer,
    values.byteOffset,
    values.length,
  );
  const bytes = Buffer.alloc(6 * n + 8 * Math.ceil(n / block));
  const extra = [];
  const corrections = new Uint32Array(2 * n);
  const digits = new Uint32Array(1),
    prediction = new Float32Array(digits.buffer);
  for (let d = 0; d < 2; d++) {
    let previous = 0,
      step;
    for (let i = 0; i < n; i++) {
      if (i % block === 0) {
        const samples = offsets.slice(i, i + block).map((k) => floats[k + d]);
        step = atlasStep(samples);
        bytes.writeFloatLE(step, 6 * n + 8 * (i / block) + 4 * d);
      }
      const k = offsets[i] + d;
      const units = step ? Math.round((floats[k] - previous) / step) : 0;
      const q = Number.isFinite(units) && Math.abs(units) <= 32767 ? units : 0;
      prediction[0] = previous + q * step;
      const diff = (values[k] - digits[0]) | 0;
      const correction = (diff << 1) ^ (diff >> 31);
      const distance = (q << 1) ^ (q >> 31);
      const base = d * 3 * n + i;
      bytes[base] = distance;
      bytes[base + n] = distance >>> 8;
      bytes[base + 2 * n] = Math.min(255, correction >>> 0);
      corrections[i * 2 + d] = correction;
      previous = Number.isFinite(floats[k]) ? floats[k] : 0;
    }
  }
  // Most errors fit in one byte. Append larger residuals in decode order.
  for (let code of corrections) {
    if (code < 255) continue;
    while (code >= 128) {
      extra.push((code & 127) | 128);
      code >>>= 7;
    }
    extra.push(code);
  }
  return Buffer.concat([bytes, Buffer.from(extra)]);
}

export function packSurvey(bytes) {
  return Buffer.concat(surveyBlocks(bytes));
}

// Preserve the predictor lanes as views for the release compressor.
export function surveyBlocks(bytes) {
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
      tags = Buffer.alloc(count / 3),
      last = new Uint32Array(count),
      codes = [],
      offsets = [];
    for (let i = start; i < values.length; i += 5) {
      const key =
        values[i] +
        "," +
        values[i + 1] +
        (size === 3 ? "," + values[i + 2] : "");
      const id = dict.get(key);
      // Three base-six digits fit in one byte per triangle. Zero adds
      // a literal, 1..4 copy a recent corner, 5 reads a dictionary span.
      const corner = (i - start) / 5;
      let tag = 0;
      if (id === undefined) {
        last[dict.size] = corner;
        dict.set(key, dict.size);
        offsets.push(i);
      } else {
        tag = Math.min(5, corner - last[id]);
        last[id] = corner;
        if (tag === 5) {
          let code = dict.size - id;
          while (code >= 128) {
            codes.push((code & 127) | 128);
            code >>>= 7;
          }
          codes.push(code);
        }
      }
      tags[Math.floor(corner / 3)] += tag * place[corner % 3];
    }
    parts.push(
      Buffer.from(
        new Uint32Array([dict.size, tags.length + codes.length]).buffer,
      ),
      tags,
      Buffer.from(codes),
    );
    const n = offsets.length;
    if (start === 3) {
      const atlas = packAtlas(values, offsets);
      for (let i = 0; i < 6; i++)
        parts.push(atlas.subarray(i * n, (i + 1) * n));
      parts.push(atlas.subarray(6 * n));
      continue;
    }
    // Adjacent literals usually lie on the same roof or wall. Difference
    // the IEEE-754 words modulo 2^32, never the floating-point coordinates.
    // Zigzag folds small negative differences into the same byte lanes.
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
    for (let i = 0; i < size * 4; i++)
      parts.push(lanes.subarray(i * n, (i + 1) * n));
  }
  return parts;
}

export function unpackSurvey(buffer, offset = 0, scratch) {
  const data = new Uint8Array(buffer, offset);
  const view = new DataView(buffer, offset);
  if (data.length < 8 && !offset) return buffer;
  const version = view.getUint32(0, true);
  const tagged = version === magic;
  if (!tagged && version !== grid && version !== delta && version !== legacy) {
    if (offset) throw Error("Missing survey stream");
    return buffer;
  }
  const count = view.getUint32(4, true);
  if (!count || count % 3 || count > (tagged ? 1.5 : 0.5) * data.length)
    throw Error("Invalid survey size");
  const out = new Uint32Array(
    scratch?.buffer ?? new ArrayBuffer(count * 20),
    0,
    count * 5,
  );
  const floats = new Float32Array(out.buffer);
  const steps = new Float32Array(2);
  const last = new Float32Array(2);
  let p = 8;
  for (const start of [0, 3]) {
    const size = start === 0 ? 3 : 2;
    const n = view.getUint32(p, true),
      codes = view.getUint32(p + 4, true);
    p += 8;
    const atlas = start === 3 && (tagged || version === grid);
    const base = p + codes;
    let end = base + (atlas ? 6 * n + 8 * Math.ceil(n / block) : n * size * 4);
    if (n > count || end > data.length) throw Error("Truncated survey");
    const slots = scratch?.table ?? new Uint32Array(n);

    let used = 0,
      tagPos = p,
      digits = 1;
    if (tagged) {
      p += count / 3;
      if (p > base) throw Error("Truncated survey tags");
    }
    // The municipal position dictionary always has three signed delta
    // lanes. Decode full triangles to keep tag and offset math out of the
    // generic UV path.
    if (tagged && !start) {
      let x = 0,
        y = 0,
        z = 0;
      for (let i = 0; i < out.length; i += 15) {
        let flags = corners[data[tagPos++]];
        if (!flags) throw Error("Invalid survey tags");
        for (let j = i; j < i + 15; j += 5, flags >>>= 3) {
          const tag = flags & 7;
          if (!tag) {
            if (used >= n) throw Error("Missing survey literal");
            const q = base + used;
            x = (x + deltaWord(data, q, n)) | 0;
            y = (y + deltaWord(data, q + 4 * n, n)) | 0;
            z = (z + deltaWord(data, q + 8 * n, n)) | 0;
            out[j] = x;
            out[j + 1] = y;
            out[j + 2] = z;
            slots[used++] = j;
          } else {
            let from = j - tag * 5;
            if (tag === 5) {
              let code = 0,
                shift = 0,
                byte;
              do {
                if (p >= base || shift > 21) throw Error("Invalid survey code");
                byte = data[p++];
                code |= (byte & 127) << shift;
                shift += 7;
              } while (byte & 128);
              if (!code || code > used) throw Error("Invalid survey reference");
              from = slots[used - code];
            } else if (from < 0) throw Error("Invalid recent corner");
            out[j] = out[from];
            out[j + 1] = out[from + 1];
            out[j + 2] = out[from + 2];
          }
        }
      }
      if (used !== n || p !== base) throw Error("Invalid survey dictionary");
      p = end;
      continue;
    }
    const previous = new Uint32Array(size);
    for (let i = start; i < out.length; i += 5) {
      let tag = 5,
        byte;
      if (tagged) {
        if (digits === 1) {
          digits = corners[data[tagPos++]];
          if (!digits) throw Error("Invalid survey tags");
        }
        tag = digits & 7;
        digits >>>= 3;
      }
      let from = -1;
      if (tag === 5) {
        let code = 0,
          shift = 0;
        do {
          if (p >= base || shift > 21) throw Error("Invalid survey code");
          byte = data[p++];
          code |= (byte & 127) << shift;
          shift += 7;
        } while (byte & 128);
        if (code > used || (tagged && !code))
          throw Error("Invalid survey reference");
        if (code) from = slots[used - code];
      } else if (tag) {
        from = i - 5 * tag;
        if (from < start) throw Error("Invalid recent corner");
      }
      if (from >= 0) {
        out[i] = out[from];
        out[i + 1] = out[from + 1];
        if (size === 3) out[i + 2] = out[from + 2];
      } else {
        if (used >= n) throw Error("Missing survey literal");
        if (atlas) {
          if (used % block === 0) {
            const scale = base + 6 * n + 8 * (used / block);
            steps[0] = view.getFloat32(scale, true);
            steps[1] = view.getFloat32(scale + 4, true);
          }
          for (let d = 0, q = base + used; d < 2; d++, q += 3 * n) {
            const distance = data[q] | (data[q + n] << 8);
            const units = (distance >>> 1) ^ -(distance & 1);
            let word = data[q + 2 * n];
            if (word === 255) {
              word = 0;
              let bits = 0;
              do {
                if (end >= data.length || bits > 28)
                  throw Error("Invalid atlas correction");
                byte = data[end++];
                if (bits === 28 && byte > 15)
                  throw Error("Invalid atlas correction");
                word |= (byte & 127) << bits;
                bits += 7;
              } while (byte & 128);
            }
            // Round once to Float32 before applying the exact word correction.
            floats[i + d] = last[d] + units * steps[d];
            out[i + d] += (word >>> 1) ^ -(word & 1);
            last[d] = Number.isFinite(floats[i + d]) ? floats[i + d] : 0;
          }
        } else {
          for (let d = 0, q = base + used; d < size; d++, q += 4 * n) {
            const word =
              data[q] |
              (data[q + n] << 8) |
              (data[q + 2 * n] << 16) |
              (data[q + 3 * n] << 24);
            if (version === legacy) out[i + d] = word;
            else
              out[i + d] = previous[d] =
                previous[d] + ((word >>> 1) ^ -(word & 1));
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

function deltaWord(data, q, n) {
  const word =
    data[q] |
    (data[q + n] << 8) |
    (data[q + 2 * n] << 16) |
    (data[q + 3 * n] << 24);
  return (word >>> 1) ^ -(word & 1);
}
