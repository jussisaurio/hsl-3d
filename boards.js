import { stopGuide } from "./presentation/stop-guide.js";
import { assetFetch as fetch } from "./asset-url.js";
import * as T from "three";
import { uploadSlot } from "./uploads.js";
export const boardUniforms = {
  guideSheet: { value: null },
  guideSlots: { value: new T.Vector4(-1, -1, -1, -1) },
};
let data,
  requested = false,
  context,
  lastKey = "",
  previous = null,
  lastX = Infinity,
  lastZ = Infinity;

// The long destination panel runs down the right edge of each square.
export function printGuide(c, slot, row, { lines, sequence }) {
  const { mode, code, name, lines: routes } = row;
  const accent = mode === "tram" ? "#007957" : "#0078b6",
    ink = "#09264a";
  c.save();
  c.translate(512 * (slot % 2), 512 * (slot >> 1));
  function rect(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function text(t, x, y, size, color, w, bold = false) {
    c.font = (bold ? "bold " : "") + size + "px Arial";
    c.fillStyle = color;
    c.fillText(t, x, y, w);
  }
  // The last 68 columns of a square belong to the street names.
  rect(0, 0, 444, 512, "#f7f8f4");
  rect(0, 0, 344, 60, accent);
  text("HSL", 13, 41, 33, "white", 124, true);
  text(code, 220, 40, 28, "white", 109, true);
  text(name, 16, 104, 33, ink, 307, true);
  rect(15, 119, 311, 2, accent);
  text("Linjat / Linjer", 16, 145, 17, ink, 300, true);
  let y = 171;
  for (const { line, destination } of lines) {
    text(line, 16, y, 21, accent, 62, true);
    text(destination, 86, y, 17, ink, 238, true);
    y += 25;
  }
  if (sequence && y < 379) {
    rect(15, y, 311, 2, "#b7c8ce");
    text(
      sequence.line + "   Seuraavat pysäkit / Följande hållplatser",
      16,
      y + 25,
      15,
      ink,
      309,
      true,
    );
    y += 51;
    const count = Math.min(
      sequence.stops.length,
      Math.floor((478 - y) / 26) + 1,
    );
    rect(24, y - 6, 4, (count - 1) * 26, accent);
    for (const stop of sequence.stops.slice(0, count)) {
      c.beginPath();
      c.arc(26, y - 6, 5, 0, Math.PI * 2);
      c.fillStyle = accent;
      c.fill();
      text(stop, 43, y, 17, ink, 273);
      y += 26;
    }
  }
  rect(0, 483, 344, 29, "#dde8ef");
  text("HSL   /   HRT", 17, 503, 14, ink, 303);
  c.translate(362, 510);
  c.rotate(-Math.PI / 2);
  rect(0, 0, 508, 82, "#fafbf9");
  rect(0, 0, 123, 82, accent);
  text(code, 9, 38, 33, "white", 105, true);
  text("HSL   HRT", 11, 66, 19, "white", 99, true);
  text(name, 138, 39, 35, ink, 353, true);
  text(routes, 140, 71, 26, accent, 352, true);
  c.restore();
}
// One sheet for everything printed at street level.
export function guideContext() {
  if (!context) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1024;
    context = canvas.getContext("2d", { alpha: false });
    const texture = new T.CanvasTexture(canvas);
    texture.anisotropy = 4;
    boardUniforms.guideSheet.value = texture;
  }
  return context;
}
export function updateGuides(rows, x, z, dist, cells = rows) {
  if (dist > 83 || !rows.length) {
    if (lastKey) {
      lastKey = previous = null;
      boardUniforms.guideSlots.value.set(-1, -1, -1, -1);
    }
    return;
  }
  if (!requested) {
    requested = true;
    fetch("/stop-boards.json")
      .then((r) => r.json())
      .then((d) => {
        data = d;
        previous = null;
      })
      .catch(() => console.warn("Using local stop labels"));
  }
  if (previous === rows && Math.hypot(lastX - x, lastZ - z) < 10) return;
  previous = rows;
  lastX = x;
  lastZ = z;
  const ids = [];
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (row.shelter && Math.hypot(x - row.shelter.x, z - row.shelter.z) < 62)
      ids.push(i);
  }
  ids.sort(
    (a, b) =>
      Math.hypot(x - rows[a].shelter.x, z - rows[a].shelter.z) -
      Math.hypot(x - rows[b].shelter.x, z - rows[b].shelter.z),
  );
  ids.splice(4);
  const key =
    Number(!!data) +
    ":" +
    ids.map((i) => cells.indexOf(rows[i]) + ":" + rows[i].code).join();
  if (lastKey === key) return;
  lastKey = key;
  boardUniforms.guideSlots.value.set(-1, -1, -1, -1);
  if (!ids.length) return;
  uploadSlot().then(() => {
    if (key !== lastKey) return;
    // Never allocate or upload a blank guide while the first paint waits
    // for a slot. The ordinary stop label remains visible until then.
    const context = guideContext();
    for (const [slot, i] of ids.entries()) {
      const row = rows[i];
      printGuide(context, slot, row, stopGuide(row, data));
      boardUniforms.guideSlots.value.setComponent(slot, cells.indexOf(row));
    }
    boardUniforms.guideSheet.value.needsUpdate = true;
  });
}
