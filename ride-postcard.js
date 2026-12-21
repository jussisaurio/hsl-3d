import { createDialog } from "./presentation/dialog.js";
import {used} from "./metrics.js";
import { timeText } from "./helsinki-time.js";
import "./ride-postcard.css";

const modes = {
  bus: ["BUS", "#006ab8"],
  tram: ["TRAM", "#007152"],
  train: ["TRAIN", "#7346ac"],
  ferry: ["FERRY", "#007b97"],
};
function print(source, { mode, line, to, time, online }) {
  const card = document.createElement("canvas");
  const width = source.width,
    narrow = width < source.height;
  const scale = width / (narrow ? 690 : 1200),
    edge = Math.round(16 * scale);
  const W = width / scale,
    H = narrow ? 164 : 118;
  card.width = width + edge * 2;
  card.height = source.height + edge + Math.ceil(H * scale);
  const ctx = card.getContext("2d", { alpha: false });
  const navy = "#132c42",
    paper = "#fff9e9",
    ink = "#466172";
  const [type, colour] = modes[mode];
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, card.width, card.height);
  ctx.drawImage(source, edge, edge);
  ctx.translate(edge, source.height + edge);
  ctx.scale(scale, scale);
  function text(s, x, y, size, weight, fill = navy, align = "left", max = W) {
    ctx.fillStyle = fill;
    ctx.textAlign = align;
    ctx.font = weight + " " + size + "px Arial,sans-serif";
    ctx.fillText(s, x, y, max);
  }
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(2, 15, 100, 66, 9);
  ctx.fill();
  text(type, 52, 34, 14, 700, "white", "center");
  text(line, 52, 70, 34, 900, "white", "center", 86);
  text("HELSINKI    /    HELSINGFORS", 122, 32, 16, 700, ink);
  text(to || type, 120, 71, 35, 800, navy, "left", narrow ? W - 266 : W - 760);
  const date = new Intl.DateTimeFormat("fi-FI", {
    timeZone: "Europe/Helsinki",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(time * 1000);
  text(
    (online ? "LIVE" : "REPLAY") +
      "    /    " +
      date +
      "    /    " +
      timeText(time * 1000),
    narrow ? 3 : W - 248,
    narrow ? 113 : 58,
    narrow ? 19 : 18,
    700,
    navy,
    narrow ? "left" : "right",
  );
  text(
    "HSL 3D   ·   Helsinki 3D   ·   NLS   ·   HSL   ·   OpenFreeMap   ·   © OpenStreetMap",
    3,
    H - 16,
    narrow ? 15 : 14,
    500,
    ink,
    "left",
    narrow ? W - 5 : W - 260,
  );
  // A cancellation mark across the edge of the print.
  ctx.translate(W - 66, 43);
  ctx.rotate(-0.16);
  ctx.globalAlpha = 0.88;
  const red = "#b7392b";
  ctx.strokeStyle = red;
  for (const r of [48, 42]) {
    ctx.lineWidth = r === 48 ? 3 : 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  text("SUOMI", 0, -18, 12, 700, red, "center");
  text("HKI", 0, 10, 30, 900, red, "center");
  text("FINLAND", 0, 28, 11, 700, red, "center");
  if (!narrow)
    for (let y = -20; y <= 20; y += 10) {
      ctx.beginPath();
      ctx.moveTo(-160, y);
      ctx.bezierCurveTo(-118, y - 24, -98, y + 20, -56, y);
      ctx.stroke();
    }
  return card;
}
export async function preview(source, ride, current) {
  const card = print(source, ride);
  const blob = await new Promise((resolve) =>
    card.toBlob(resolve, "image/jpeg", 0.95),
  );
  card.width = card.height = 0;
  if (!blob) throw Error("JPEG encoding failed");
  const panel = document.createElement("dialog");
  panel.id = "ride-print";
  panel.setAttribute("aria-label", "Postcard preview");
  panel.innerHTML = `<img><div><button autofocus>Back to ride</button><a>Save postcard</a>
      <button id="keep-card">Keep in album</button></div><small role="status">Album stays in this browser.</small>`;
  const image = panel.querySelector("img"),
    link = panel.querySelector("a");
  image.alt = ride.mode + " " + ride.line + " · " + ride.to;
  link.download =
    "helsinki-" +
    ride.mode +
    "-" +
    ride.line +
    "-" +
    Math.floor(ride.time) +
    ".jpg";
  const url = URL.createObjectURL(blob);
  image.src = link.href = url;
  const keep = panel.querySelector("#keep-card"),
    note = panel.querySelector("small");
  const lifetime = new AbortController();
  let saved = false;
  keep.onclick = async () => {
    panel.querySelector("button").focus({ preventScroll: true });
    keep.disabled = true;
    try {
      const { keepPhoto, album } = await import("./postcard-album.js");
      if (!panel.open) return;
      if (keep.dataset.open) {
        const removed = await album(lifetime.signal);
        if (!panel.open) return;
        if (!saved || removed.has(saved)) {
          delete keep.dataset.open;
          keep.textContent = "Keep in album";
          note.textContent = "Album stays in this browser.";
        }
        return;
      }
      note.textContent = "Filing postcard…";
      saved = await keepPhoto(image, blob, ride);
      keep.dataset.open = "true";
      keep.textContent = "Open album";
      note.textContent = saved
        ? "Kept in this browser."
        : "Album full. Remove a card to make room.";
    } catch {
      note.textContent =
        "Album unavailable. You can still download the postcard.";
    } finally {
      keep.disabled = false;
      if (panel.open) keep.focus({ preventScroll: true });
    }
  };
  const dispose = () => {
    lifetime.abort();
    URL.revokeObjectURL(url);
  };
  try {
    await image.decode();
    if (!current()) return dispose();
  } catch (error) {
    dispose();
    throw error;
  }
  createDialog(panel, {
    closeButton: panel.querySelector("button"),
    backdrop: true,
    dispose,
  }).open();
  used("photo");
}
