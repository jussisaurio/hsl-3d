// A finished tile as one row of bytes, and back. It holds what a worker can send to the
// page: numbers, words, lists, typed arrays and pictures. A few values need a word of
// their own, because JSON would lose them.
const kinds = { Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array };
const odd = new Map([["u", undefined], ["n", NaN], ["i", Infinity], ["-i", -Infinity], ["-0", -0]]);
const start = 8;
const aligned = (bytes) => Math.ceil(bytes / 8) * 8;

export function packBytes(packet) {
  const views = [];
  let at = 0;
  // An array [kind, …] stands for everything that JSON does not have, and for lists.
  function view(kind, { buffer, byteOffset, byteLength, length }) {
    views.push([at, new Uint8Array(buffer, byteOffset, byteLength)]);
    const row = [kind, at, length];
    at += aligned(byteLength);
    return row;
  }
  function plan(value) {
    if (value === undefined || typeof value === "number" && (!Number.isFinite(value) || Object.is(value, -0)))
      return ["odd", [...odd].find(([, known]) => Object.is(known, value))[0]];
    if (value === null || ["number", "string", "boolean"].includes(typeof value)) return value;
    if (Array.isArray(value)) return ["list", Array.from(value, plan)];
    if (value instanceof Map) return ["map", Array.from(value, ([key, one]) => [plan(key), plan(one)])];
    const { name } = value.constructor;
    if (kinds[name] === value.constructor) return view(name, value);
    if (name === "ImageData") return ["picture", value.width, value.height, view("Uint8ClampedArray", value.data)];
    if (value.constructor !== Object) throw Error("A tile cannot keep a " + name);
    return Object.fromEntries(Object.entries(value).map(([key, one]) => [key, plan(one)]));
  }
  const words = new TextEncoder().encode(JSON.stringify(plan(packet))), body = aligned(start + words.length);
  const bytes = new Uint8Array(body + at), head = new DataView(bytes.buffer);
  head.setUint32(0, words.length, true);
  head.setUint32(4, bytes.length, true);
  bytes.set(words, start);
  for (const [place, part] of views) bytes.set(part, body + place);
  return bytes;
}

// Every array gets a buffer of its own. The page lets go of some when the card has them,
// and sends the heights back to the worker.
export function unpackBytes(bytes) {
  const { buffer, byteOffset, byteLength } = bytes, head = new DataView(buffer, byteOffset, byteLength), length = head.getUint32(0, true);
  if (head.getUint32(4, true) !== byteLength) throw Error("A kept tile is cut short");
  const body = byteOffset + aligned(start + length), transfer = [];
  function array([kind, at, count]) {
    const Kind = kinds[kind], from = body + at, own = buffer.slice(from, from + count * Kind.BYTES_PER_ELEMENT);
    transfer.push(own);
    return new Kind(own);
  }
  function build(plan) {
    if (plan === null || typeof plan !== "object") return plan;
    if (!Array.isArray(plan)) return Object.fromEntries(Object.entries(plan).map(([key, one]) => [key, build(one)]));
    const [kind, a, b, c] = plan;
    if (kind === "odd") return odd.get(a);
    if (kind === "list") return a.map(build);
    if (kind === "map") return new Map(a.map((pair) => pair.map(build)));
    if (kind === "picture") return new ImageData(array(c), a, b);
    return array(plan);
  }
  return { packet: build(JSON.parse(new TextDecoder().decode(bytes.subarray(start, start + length)))), transfer };
}
