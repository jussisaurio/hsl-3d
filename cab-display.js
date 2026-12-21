import { vehicleProfiles } from "./domain/fleet-assets.js";
import { serviceIdentity, sameService } from "./domain/service.js";
import { nearestStop } from "./domain/route-stops.js";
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
    if (!v) {
      previous = undefined;
      return;
    }
    if (!g) {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 768;
      g = c.getContext("2d");
      const texture = new T.CanvasTexture(c);
      texture.anisotropy = 4;
      sheet.value = texture;
    }
    const speed =
      v.speed == null ? "–" : Math.max(0, Math.round(v.speed * 3.6));
    const profile = vehicleProfiles[v.mode];
    const rail = profile.family === "rail";
    // A branch change can preserve both the destination and the index.
    // Throttle only movement within an otherwise unchanged reading.
    const stops = path?.id === v.id ? path.stops : undefined;
    const unchanged =
      previous &&
      sameService(previous.service, v) &&
      previous.stops === stops &&
      previous.speed === speed &&
      previous.priority === priority;
    if (unchanged && time >= at && time - at < 0.25) return;
    at = time;
    const nearest = nearestStop(v, path);
    if (unchanged && previous.nearest === nearest) return;
    previous = { service: serviceIdentity(v), stops, speed, nearest, priority };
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
    const accent = profile.surface === "rail" ? "#45ddba" : "#51caff";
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
