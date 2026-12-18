import { readPhoto } from "./postcard-store.js";

// Lay out complete postcards, including the original credits. Fit pairs
// to the same height. A single portrait takes a narrower sheet.
export async function sheet(cards, current) {
  const gap = 26,
    margin = 70,
    header = 288,
    footer = 158;
  const ratio = (c) => c.width / c.height;
  const rows = [];
  const single = cards.length % 2;
  for (let i = 0; i < cards.length;) {
    const row = cards.slice(i, i + (i === 0 && single ? 1 : 2));
    const aspect = row.reduce((n, c) => n + ratio(c), 0);
    rows.push({ row, aspect });
    i += row.length;
  }
  const W = cards.length === 1 && ratio(cards[0]) < 1 ? 1190 : 1800;
  let H = header + footer;
  for (const r of rows) {
    r.height = Math.min(
      1750,
      (W - margin * 2 - gap * (r.row.length - 1)) / r.aspect,
    );
    H += r.height + gap;
  }
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 3600 / H);
  canvas.width = Math.round(W * scale);
  canvas.height = Math.round(H * scale);
  const c = canvas.getContext("2d", { alpha: false });
  c.scale(scale, scale);
  const ink = "#0e2d40",
    gold = "#ffca59",
    paper = "#fff7df",
    mint = "#7fdbd0";
  const rect = (x, y, w, h, fill) => {
    c.fillStyle = fill;
    c.fillRect(x, y, w, h);
  };
  const text = (s, x, y, size, fill, align = "left", max = W) => {
    c.font = "bold " + size + "px Arial,sans-serif";
    c.textAlign = align;
    c.fillStyle = fill;
    c.fillText(s, x, y, max);
  };
  rect(0, 0, W, H, ink);
  for (let y = 0; y < 4; y++)
    rect(0, y * 10, W, 10, [mint, paper, "#e7684f", gold][y]);
  text("HELSINKI    /    HELSINGFORS", margin, 111, 33, mint);
  text("Ikkunapaikka", margin, 234, 130, paper, "left", W - 528);
  text("WINDOW SEAT", W - margin, 229, 32, gold, "right");
  // A pair of harbour gulls over the low winter sun.
  rect(W - margin - 245, 167, 245, 6, mint);
  c.beginPath();
  c.arc(W - margin - 108, 151, 73, Math.PI, 2 * Math.PI);
  c.fillStyle = gold;
  c.fill();
  c.lineCap = "round";
  for (const [x, y, k] of [
    [W - margin - 202, 99, 1],
    [W - margin - 135, 125, 0.65],
  ]) {
    c.beginPath();
    c.moveTo(x - 38 * k, y - 12 * k);
    c.quadraticCurveTo(x - 10 * k, y - 12 * k, x, y + 9 * k);
    c.quadraticCurveTo(x + 7 * k, y - 14 * k, x + 33 * k, y - 22 * k);
    c.strokeStyle = paper;
    c.lineWidth = 7 * k;
    c.stroke();
  }
  let y = header;
  try {
    for (const { row, height, aspect } of rows) {
      let x = (W - height * aspect - gap * (row.length - 1)) / 2;
      for (const card of row) {
        if (!current()) return;
        const url = URL.createObjectURL(await readPhoto(card.id));
        const img = new Image();
        try {
          img.src = url;
          await img.decode();
          const w = height * ratio(card);
          c.drawImage(img, x, y, w, height);
          x += w + gap;
        } finally {
          URL.revokeObjectURL(url);
          img.removeAttribute("src");
        }
      }
      y += height + gap;
    }
    const names = cards.map((c) => c.mode.toUpperCase() + " " + c.line);
    rect(margin, H - 131, W - 2 * margin, 3, "#55788a");
    text(names.join("    /    "), margin, H - 73, 34, paper, "left", W - 474);
    text("HSL 3D    ·    FI", W - margin, H - 73, 34, mint, "right");
    text(
      "Window seat reservation valid until the vehicle turns.",
      margin,
      H - 30,
      24,
      "#b8d5dc",
    );
    const result = await new Promise((r) =>
      canvas.toBlob(r, "image/jpeg", 0.94),
    );
    if (!result) throw Error("Print unavailable");
    return result;
  } finally {
    canvas.width = canvas.height = 0;
  }
}
