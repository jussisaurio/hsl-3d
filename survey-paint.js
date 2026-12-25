// What the survey photographs say about a sheet: one colour for each house front and
// each roof plane, in the order in which wall-frames.js and roof-frames.js find them.
// Looking them up took nearly half of the work on walls and roofs, and each photograph
// had to be sent and decoded for it. A release has them ready, see sheetPaint() in
// bake-survey-paint.js. The development server still looks at the photographs.
const head = 4;
// Another cut of the sheet would put colours on the wrong walls. Then there are none.
const markOf = (faces) => faces.reduce((mark, face) => (Math.imul(mark, 31) + face) >>> 0, faces.length);

// `faces` are the first triangles of the walls or planes, `look(i)` the colour of one
// in the photograph, and `source` a photograph, or what readPaint() made of a file.
export function coloursOf(source, part, faces, look) {
  if (!source) return faces.map(() => undefined);
  if (source.paint) {
    const { mark, bytes } = source.paint[part];
    return faces.map((_, i) => {
      const [r, g, b] = mark === markOf(faces) ? bytes.subarray(3 * i, 3 * i + 3) : [0, 0, 0];
      return r || g || b ? [r / 255, g / 255, b / 255] : undefined;
    });
  }
  const colours = faces.map((_, i) => look(i)?.map((c) => Math.round(255 * Math.min(1, Math.max(0, c))) / 255));
  source.keep?.(part, { mark: markOf(faces), colours });
  return colours;
}

const order = ["walls", "roofs"];
export function packPaint(parts) {
  const counts = order.map((part) => parts[part].colours.length), top = new Uint32Array(head);
  order.forEach((part, i) => { top[2 * i] = parts[part].mark; top[2 * i + 1] = counts[i]; });
  const bytes = new Uint8Array(4 * head + 3 * (counts[0] + counts[1]));
  bytes.set(new Uint8Array(top.buffer));
  let at = 4 * head;
  for (const part of order) for (const colour of parts[part].colours) {
    if (colour) bytes.set(colour.map((c) => Math.round(255 * c)), at);
    at += 3;
  }
  return bytes;
}
export function readPaint(buffer) {
  const top = new Uint32Array(buffer, 0, head), paint = {};
  let at = 4 * head;
  order.forEach((part, i) => { const size = 3 * top[2 * i + 1]; paint[part] = { mark: top[2 * i], bytes: new Uint8Array(buffer, at, size) }; at += size; });
  return { paint };
}
