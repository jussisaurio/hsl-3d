// Artwork and hit targets share the same coordinates on the exported sheet.
export function stampLayout(modes) {
  const columns = 3,
    width = 1680,
    pitch = 480;
  const entries = [
    ...modes.map((mode) => ({ kind: "service", mode })),
    { kind: "bonus" },
  ];
  const height = 300 + Math.ceil(entries.length / columns) * pitch;
  const slots = entries.map((entry, i) => {
    const x = 60 + (i % columns) * 530,
      y = 210 + Math.floor(i / columns) * pitch;
    return {
      ...entry,
      number: i + 1,
      x,
      y,
      style: {
        left: (x / width) * 100 + "%",
        top: (y / height) * 100 + "%",
        width: (500 / width) * 100 + "%",
        height: (450 / height) * 100 + "%",
      },
    };
  });
  return { width, height, slots };
}
