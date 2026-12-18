import * as T from "three";

// A single shared display sheet for the vehicle being ridden. Redraw
// only after a change in the displayed telemetry or route segment.
export function cabDisplay() {
  const sheet = { value: null },
    active = { value: false };
  let g,
    previous,
    at = -Infinity;
  function text(s, x, y, size, color = "#e1eff9", limit = 470) {
    g.font = "600 " + size + "px Arial";
    g.fillStyle = color;
    g.fillText(s, x, y, limit);
  }
  function rect(x, y, w, h, c) {
    g.fillStyle = c;
    g.fillRect(x, y, w, h);
  }
  function update(v, path, time, priority) {
    active.value = !!v;
    if (!v) return;
    if (!g) {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 768;
      g = c.getContext("2d");
      const texture = new T.CanvasTexture(c);
      texture.anisotropy = 4;
      sheet.value = texture;
    }
    if (time - at < 0.25 && previous?.id === v.id) return;
    at = time;
    const speed =
      v.speed == null ? "–" : Math.max(0, Math.round(v.speed * 3.6));
    const rail = v.mode === "train";
    const nearest = rail ? nearestRailStop(v, path) : nearestStop(v, path);
    const key = [v.id, v.mode, v.line, v.to, speed, nearest, priority].join("/");
    if (previous?.key === key) return;
    previous = { key, id: v.id };
    if (rail) {
      // A square inset on the same display sheet used by the road cabs.
      rect(0, 0, 512, 768, "#edf1ee");
      const ink = "#192837",
        blue = "#087cae";
      rect(0, 0, 512, 102, "#f8f8f3");
      rect(13, 10, 89, 82, "#864388");
      text(v.line, 32, 75, 63, "white", 60);
      text(v.to || "—", 120, 69, 55, ink, 382);
      rect(0, 102, 512, 3, "#a4abb2");
      if (nearest >= 0) {
        const count = Math.min(4, path.stops.length - nearest);
        rect(55, 153, 9, 83 * (count - 1), "#864388");
        for (let i = 0; i < count; i++) {
          const y = 153 + 83 * i;
          g.beginPath();
          g.arc(59, y, i ? 11 : 18, 0, Math.PI * 2);
          g.fillStyle = "#864388";
          g.fill();
          text(path.stops[nearest + i][2], 102, y + 15, 45, ink, 396);
        }
      } else text(v.to || v.line, 35, 288, 54, ink, 436);
      rect(0, 430, 512, 82, blue);
      text(nearest >= 0 ? "Lähin · arvio" : "HSL", 18, 484, 35, "white", 234);
      text(speed + " km/h", 301, 484, 39, "white", 196);
      sheet.value.needsUpdate = true;
      return;
    }
    const tram = v.mode === "tram",
      accent = tram ? "#45ddba" : "#51caff";
    rect(0, 0, 512, 768, "#08151e");
    rect(8, 8, 496, 45, "#253d4d");
    text("LINJA", 20, 39, 23);
    if (priority) text(priority, 115, 40, 26, "#ffd991", 226);
    text(v.id, 354, 39, 23, accent, 136);
    text(v.line, 18, 142, 87, accent, 143);
    text(v.to || "—", 171, 120, 41, undefined, 317);
    rect(16, 161, 480, 2, "#495968");
    text(speed, 20, 225, 53);
    text("km/h", 114, 223, 25, "#b5cadc");
    for (let i = 0; i < 32; i++)
      rect(209 + i * 9, 193, 6, 26, i * 2.5 < speed ? accent : "#294451");
    rect(8, 264, 496, 45, "#253d4d");
    text("PYSÄKIT", 20, 295, 23);
    text("ARVIO", 399, 294, 19, accent);
    if (nearest >= 0) {
      const start = Math.max(0, nearest - 1);
      const count = Math.min(3, path.stops.length - start);
      rect(35, 345, 5, (count - 1) * 60, accent);
      for (let i = 0; i < count; i++) {
        const selected = i + start === nearest;
        const y = 346 + 60 * i;
        g.beginPath();
        g.arc(37, y, selected ? 13 : 9, 0, 2 * Math.PI);
        g.fillStyle = selected ? accent : "#c6d4de";
        g.fill();
        text(
          path.stops[start + i][2],
          69,
          y + 11,
          34,
          selected ? accent : "#c6d4de",
          416,
        );
      }
    } else text(v.to || "—", 24, 419, 41);
    // A wide, inset speed readout behind the wheel.
    rect(12, 524, 488, 232, "#060d14");
    text(speed, 39, 686, 121, "#e7fcff", 212);
    text("km/h", 257, 679, 41, "#a6bdc5");
    if (priority) text(priority, 38, 590, 44, "#ffd991", 315);
    text(v.line, 363, 597, 49, accent, 114);
    for (let i = 0; i < 48; i++)
      rect(37 + i * 9, 711, 6, 17, i * 1.6667 < speed ? accent : "#253c4a");
    sheet.value.needsUpdate = true;
  }
  return { uniforms: { instruments: sheet, riding: active }, update };
}
export function nearestStop(v, path) {
  let index = -1,
    dist = Infinity;
  if (path?.id !== v.id) return -1;
  for (const [i, [x, z]] of path.stops.entries()) {
    const d = (v.x - x) ** 2 + (v.z - z) ** 2;
    if (d < dist) {
      dist = d;
      index = i;
    }
  }
  return index;
}

// The airport loop serves Helsinki and Pasila twice. On the first half
// the train displays Lentoasema. The return half displays Helsinki.
export function nearestRailStop(v, path) {
  if (!path?.stops?.length || path.id !== v.id) return -1;
  const stops = path.stops;
  const airport = stops.findIndex((s) => s[2] === "Lentoasema");
  if (airport < 1 || stops[0][2] !== stops.at(-1)[2])
    return nearestStop(v, path);
  const returning = v.to === stops.at(-1)[2];
  if (!returning && v.to !== "Lentoasema") return nearestStop(v, path);
  const start = returning ? airport : 0;
  const slice = stops.slice(start, returning ? undefined : airport + 1);
  return start + nearestStop(v, { id: v.id, stops: slice });
}
