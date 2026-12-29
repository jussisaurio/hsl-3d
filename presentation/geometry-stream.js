// A model grows across several animation frames. Reserve space once per
// incoming block, write in the final GPU format and trim at handoff.
export function geometryStream(Type) {
  let data = new Type(0), length = 0;
  return {
    get length() { return length; },
    append(count) {
      const end = length + count;
      if (end > data.length) {
        const next = new Type(Math.max(end, 2 * data.length, 96));
        next.set(data);
        data = next;
      }
      length = end;
      return data;
    },
    finish() { return data.slice(0, length); },
  };
}
