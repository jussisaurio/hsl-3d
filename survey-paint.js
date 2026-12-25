// What the survey photographs say about a sheet: one colour for each house front and
// each roof plane, in the order in which wall-frames.js and roof-frames.js find them.
// Looking them up took nearly half of the work on walls and roofs, and each photograph
// had to be sent and decoded for it. A release has them ready, see sheetPaint() in
// bake-survey-paint.js. The development server still looks at the photographs.
// Whole bytes for a colour were too coarse: green roofs turned grey at the limits of a tone.
const head = 4;
// Another cut of the sheet would put colours on the wrong walls. Then there are none.
const markOf = (faces) => faces.reduce((mark, face) => (Math.imul(mark, 31) + face) >>> 0, faces.length);

// `faces` are the first triangles of the walls or planes, `look(i)` the colour of one
// in the photograph, and `source` a photograph, or what readPaint() made of a file.
export function coloursOf(source, part, faces, look) {
  if (!source) return faces.map(() => undefined);
  if (source.paint) {
    const { mark, values } = source.paint[part];
    return faces.map((_, i) => {
      const colour = mark === markOf(faces) ? [...values.subarray(3 * i, 3 * i + 3)] : [NaN];
      return Number.isNaN(colour[0]) ? undefined : colour;
    });
  }
  const colours = faces.map((_, i) => look(i));
  source.keep?.(part, { mark: markOf(faces), colours });
  return colours;
}

const order = ["walls", "roofs"];
export function packPaint(parts) {
  const counts = order.map((part) => parts[part].colours.length), top = new Uint32Array(head);
  order.forEach((part, i) => { top[2 * i] = parts[part].mark; top[2 * i + 1] = counts[i]; });
  const bytes = new Uint8Array(4 * head + 12 * (counts[0] + counts[1])), values = new Float32Array(bytes.buffer, 4 * head).fill(NaN);
  bytes.set(new Uint8Array(top.buffer));
  let at = 0;
  for (const part of order) for (const colour of parts[part].colours) {
    if (colour) values.set(colour, at);
    at += 3;
  }
  return bytes;
}
export function readPaint(buffer) {
  const top = new Uint32Array(buffer, 0, head), paint = {};
  let at = 4 * head;
  order.forEach((part, i) => { const size = 3 * top[2 * i + 1]; paint[part] = { mark: top[2 * i], values: new Float32Array(buffer, at, size) }; at += 4 * size; });
  return { paint };
}
