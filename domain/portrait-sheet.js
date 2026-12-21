// Stable casting order. The pupil midpoint locates a face on the source
// sheet, so moving a crop only changes its registration, never its styling.
// Pixel measurements refer to the unscaled WebP, including on mobile.
export const commuterSheet = {
  width: 1254,
  height: 1254,
  columns: 4,
  rows: 4,
  faces: [
    { eyes: [160, 117], spacing: 129, lip: 251, tone: "dark", cheek: "warm" },
    {
      eyes: [472, 108],
      spacing: 134,
      lip: 245,
      tone: "dark",
      cheek: "warm",
      cut: "short",
    },
    {
      eyes: [786, 114],
      spacing: 135,
      lip: 244,
      tone: "dark",
      cheek: "warm",
      cut: "short",
    },
    { eyes: [1099, 114], spacing: 124, lip: 242, tone: "dark" },
    { eyes: [162, 415], spacing: 124, lip: 553, tone: "dark" },
    { eyes: [474, 418], spacing: 128, lip: 554, tone: "dark", cut: "long" },
    { eyes: [786, 421], spacing: 117, lip: 563, tone: "dark" },
    { eyes: [1103, 414], spacing: 124, lip: 558, tone: "dark" },
    { eyes: [163, 736], spacing: 125, lip: 872, cut: "long" },
    { eyes: [475, 725], spacing: 128, lip: 860, cut: "short" },
    { eyes: [787, 736], spacing: 124, lip: 875, cut: "long" },
    {
      eyes: [1105, 725],
      spacing: 127,
      lip: 858,
      tone: "silver",
      cut: "short",
      recessed: true,
    },
    { eyes: [156, 1048], spacing: 125, lip: 1183, tone: "auburn" },
    { eyes: [473, 1050], spacing: 124, lip: 1187, tone: "silver" },
    { eyes: [787, 1056], spacing: 123, lip: 1190, tone: "auburn", cut: "long" },
    {
      eyes: [1104, 1046],
      spacing: 125,
      lip: 1185,
      tone: "silver",
      recessed: true,
    },
  ],
};

export const hairTone = { natural: 0, dark: 1, silver: 2, auburn: 3 };
export const hairCut = { natural: 0, short: 1, long: 2 };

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
  const traits = new Float32Array(count * 4);
  const occupied = new Set();
  const w = width / columns,
    h = height / rows;
  faces.forEach(
    (
      {
        eyes: [x, y],
        spacing,
        lip,
        tone = "natural",
        cut = "natural",
        recessed = false,
        cheek = "neutral",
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
      if (
        !Object.hasOwn(hairTone, tone) ||
        !Object.hasOwn(hairCut, cut) ||
        typeof recessed !== "boolean" ||
        !["warm", "neutral"].includes(cheek)
      )
        throw Error("Invalid portrait styling " + i);
      occupied.add(cell);
      landmarks.set([x, y, spacing, lip], i * 4);
      traits.set(
        [
          hairTone[tone],
          hairCut[cut],
          recessed ? 0.015 : 0.004,
          Number(cheek === "warm"),
        ],
        i * 4,
      );
    },
  );
  return { landmarks, traits, count };
}
