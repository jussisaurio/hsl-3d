// Stable casting order. The pupil midpoint locates a face on the source
// sheet, so moving a crop only changes its registration, never its styling.
// Pixel measurements refer to the unscaled WebP, including on mobile.
export const commuterSheet = {
  width: 1254,
  height: 1254,
  columns: 4,
  rows: 4,
  faces: [
    { eyes: [160, 117], spacing: 129, lip: 251 },
    { eyes: [472, 108], spacing: 134, lip: 245 },
    { eyes: [786, 114], spacing: 135, lip: 244 },
    { eyes: [1099, 114], spacing: 124, lip: 242 },
    { eyes: [162, 415], spacing: 124, lip: 553 },
    { eyes: [474, 418], spacing: 128, lip: 554 },
    { eyes: [786, 421], spacing: 117, lip: 563 },
    { eyes: [1103, 414], spacing: 124, lip: 558 },
    { eyes: [163, 736], spacing: 125, lip: 872 },
    { eyes: [475, 725], spacing: 128, lip: 860 },
    { eyes: [787, 736], spacing: 124, lip: 875 },
    { eyes: [1105, 725], spacing: 127, lip: 858, recessed: true },
    { eyes: [156, 1048], spacing: 125, lip: 1183 },
    { eyes: [473, 1050], spacing: 124, lip: 1187 },
    { eyes: [787, 1056], spacing: 123, lip: 1190 },
    { eyes: [1104, 1046], spacing: 125, lip: 1185, recessed: true },
  ],
  // Median skin of the whole face, not its lit cheek, woman, and age from 0 to 1. The figure below the
  // face follows these, so build, hair and dress suit the portrait.
  cast: [
    ["#9b6d58", 1, 0.15],
    ["#967061", 0, 0.3],
    ["#a78171", 0, 0.5],
    ["#b28571", 1, 0.2],
    ["#c1988b", 0, 0.2],
    ["#c59887", 1, 0.5],
    ["#cba194", 1, 0.2],
    ["#c69a8b", 0, 0.2],
    ["#cd9d92", 1, 0.3],
    ["#c2968c", 0, 0.4],
    ["#d5aea5", 1, 0.15],
    ["#c59992", 0, 0.8],
    ["#c89d93", 0, 0.1],
    ["#c3998c", 1, 0.85],
    ["#cca39d", 1, 0.1],
    ["#c99991", 0, 0.6],
  ],
};

// Portrait picks for a child: the youngest of the cast, as the fraction the
// figure shader turns back into an index.
export const youngFaces = commuterSheet.cast.flatMap(([, , age], i, { length }) =>
  age <= 0.15 ? [(i + 0.5) / length] : []);

// The pace of whoever has this face: people past seventy take their time.
export const paceOfAge = (skin) => {
  const { cast } = commuterSheet;
  return 1 - 0.28 * Math.max(0, cast[Math.min(cast.length - 1, Math.floor(skin * cast.length))][2] - 0.6) / 0.25;
};

export function compilePortraits({ width, height, rows, columns, faces }) {
  if (
    ![width, height, rows, columns].every(
      (n) => Number.isInteger(n) && n > 0,
    ) ||
    !faces.length
  )
    throw Error("Invalid portrait sheet dimensions or empty cast");
  const count = faces.length;
  const landmarks = new Float32Array(count * 4);
  // How far the hairline has moved back, in metres.
  const hairlines = new Float32Array(count);
  const occupied = new Set();
  const w = width / columns,
    h = height / rows;
  faces.forEach(
    (
      {
        eyes: [x, y],
        spacing,
        lip,
        recessed = false,
      },
      i,
    ) => {
      const col = Math.floor(x / w),
        row = Math.floor(y / h);
      const cell = row * columns + col;
      if (
        ![x, y, spacing, lip].every(Number.isFinite) ||
        col < 0 ||
        col >= columns ||
        row < 0 ||
        row >= rows ||
        spacing <= 0 ||
        x - spacing / 2 <= col * w ||
        x + spacing / 2 >= (col + 1) * w ||
        lip <= y ||
        lip >= (row + 1) * h ||
        occupied.has(cell)
      )
        throw Error("Invalid or duplicate portrait registration " + i);
      if (typeof recessed !== "boolean")
        throw Error("Invalid portrait styling " + i);
      occupied.add(cell);
      landmarks.set([x, y, spacing, lip], i * 4);
      hairlines[i] = recessed ? 0.015 : 0.004;
    },
  );
  return { landmarks, hairlines, count };
}

export function compileCast(cast) {
  const values = new Float32Array(cast.length * 4);
  cast.forEach(([skin, woman, age], i) => {
    if (!/^#[0-9a-f]{6}$/.test(skin) || !(age >= 0 && age < 1))
      throw Error("Invalid cast member " + i);
    const rgb = [1, 3, 5].map((j) => parseInt(skin.slice(j, j + 2), 16) / 255);
    values.set([...rgb, woman + age], i * 4);
  });
  return values;
}
