import { vehicleProfiles } from "./domain/fleet-assets.js";
import { serviceIdentity, sameService } from "./domain/service.js";
import { nearestStop } from "./domain/route-stops.js";
import { slowing, speedOf } from "./domain/vehicle-instruments.js";
import * as T from "three";

// A single shared display sheet for the vehicle being ridden. Redraw
// only after a change in the displayed telemetry or route segment.
export function cabDisplay() {
  const sheet = { value: null },
    active = { value: false },
    halt = { value: 0 };
  let g,
    previous,
    at = -Infinity,
    call = {},
    pace = {};
  function text(s, x, y, size, color = "#e1eff9", limit = 470) {
    g.font = "600 " + size + "px Arial";
    g.fillStyle = color;
    g.fillText(s, x, y, limit);
  }
  function rect(x, y, w, h, c) {
    g.fillStyle = c;
    g.fillRect(x, y, w, h);
  }
  function speedPanel(v, speed, accent, priority, stop, known) {
    // The panel behind the wheel is much wider than its share of the sheet.
    // Narrow glyphs and an upright ellipse come out in true proportion.
    const wide = (s, x, y, size, color, limit = 150) =>
      text(s, x, y, size, color, Math.min(limit, 0.33 * size * String(s).length));
    rect(12, 524, 488, 232, "#060d14");
    for (let i = 0; i <= 32; i++) {
      const a = (0.75 + (1.5 * i) / 32) * Math.PI, major = i % 4 === 0;
      const lit = i * 2.5 <= speed;
      rect(256 + 63 * Math.cos(a) - 3, 646 + 104 * Math.sin(a) - (major ? 8 : 4), 6, major ? 16 : 8,
        lit ? accent : major ? "#6d8593" : "#294451");
    }
    const digits = String(speed).length;
    wide(speed, 256 - digits * 15.5, 676, 94, "#e7fcff");
    wide("km/h", 238, 728, 28, "#a6bdc5");
    wide(v.line, 36, 624, 88, accent);
    wide(v.to || "—", 36, 692, 38, "#c6d4de", 140);
    rect(352, 560, 2, 160, "#253c4a");
    if (priority) wide(priority, 370, 624, 44, "#ffd991", 118);
    if (stop) {
      wide(known ? "SEURAAVA" : "LÄHIN", 370, 664, 26, "#a6bdc5", 118);
      wide(stop[2], 370, 706, 38, "#e1eff9", 118);
    }
  }
  // The tracker moves on a few metres short of a stop, still rolling. Inside,
  // the sign keeps that name until the vehicle has left the stop behind.
  function coming(v, stops, next) {
    if (!next || !stops?.[next.index]) return void (call = {});
    const same = call.stops === stops && call.id === v.id && call.to === v.to;
    const waiting = same && next.index === call.index + 1 && (next.past < 14 || (next.past < 40 && v.speed < 2.5));
    if (!waiting) call = { stops, id: v.id, to: v.to, index: next.index };
    return { index: call.index, left: waiting ? 0 : next.left, waiting, requested: next.requested };
  }
  // Recordings hold no brake readings, so fall back on the change of speed.
  function braking(v, time) {
    if (Number.isFinite(v.acceleration)) return slowing(v);
    if (pace.id !== v.id || !(time - pace.at < 5) || time < pace.at) pace = { id: v.id, at: time, speed: v.speed, rate: 0 };
    else if (time - pace.at >= 1) pace = { id: v.id, at: time, speed: v.speed, rate: (v.speed - pace.speed) / (time - pace.at) };
    return v.speed >= 0.7 && pace.rate <= -0.4;
  }
  // `next` comes from the same tracker as the ride panel: the index of the
  // coming stop and the metres left to it. Without it the sheet can only name
  // the closest stop, and says so.
  function update(v, path, time, priority, next) {
    active.value = !!v;
    if (!v) {
      previous = undefined;
      halt.value = 0;
      call = {};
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
    const going = speedOf(v), speed = going == null ? "–" : Math.max(0, Math.round(going * 3.6));
    const profile = vehicleProfiles[v.mode];
    const rail = !!profile.carriage;
    // A branch change can preserve both the destination and the index.
    // Throttle only movement within an otherwise unchanged reading.
    const stops = path?.id === v.id ? path.stops : undefined;
    next = coming(v, stops, next);
    const known = !!next, brake = braking(v, time);
    // The feed reports doors and braking, but not who pressed the button. The
    // rider's own request lights the sign at once.
    const stopping = v.doors === 1 || (known && (next.waiting || next.requested || (next.left < 180 && brake))) || (halt.value === 1 && v.speed < 3);
    halt.value = +stopping;
    const unchanged =
      previous &&
      previous.stopping === stopping &&
      previous.known === known &&
      sameService(previous.service, v) &&
      previous.stops === stops &&
      previous.speed === speed &&
      previous.priority === priority;
    if (unchanged && time >= at && time - at < 0.25) return;
    at = time;
    const nearest = known ? next.index : nearestStop(v, path);
    if (unchanged && previous.nearest === nearest) return;
    previous = { service: serviceIdentity(v), stops, speed, nearest, priority, stopping, known };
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
      text(stopping ? "Pysähtyy" : nearest >= 0 ? (known ? "Seuraava" : "Lähin · arvio") : "HSL", 18, 484, 35, "white", 234);
      text(speed + " km/h", 301, 484, 39, "white", 196);
      rect(0, 512, 512, 256, "#060d14");
      speedPanel(v, speed, "#c58bf0", priority, path?.stops[nearest], known);
      sheet.value.needsUpdate = true;
      return;
    }
    const accent = profile.surface === "rail" ? "#45ddba" : "#51caff";
    rect(0, 0, 512, 768, "#08151e");
    rect(8, 8, 496, 45, "#253d4d");
    text("LINJA", 20, 39, 23);
    if (priority) text(priority, 115, 40, 26, "#ffd991", 226);
    text(v.id.split("/")[0], 354, 39, 23, accent, 136);
    text(v.line, 18, 142, 87, accent, 143);
    text(v.to || "—", 171, 120, 41, undefined, 317);
    rect(16, 161, 480, 2, "#495968");
    text(speed, 20, 225, 53);
    text("km/h", 114, 223, 25, "#b5cadc");
    for (let i = 0; i < 32; i++)
      rect(209 + i * 9, 193, 6, 26, i * 2.5 < speed ? accent : "#294451");
    rect(8, 264, 496, 45, "#253d4d");
    text(known ? "SEURAAVA · NÄSTA" : "PYSÄKIT", 20, 295, 23);
    if (stopping) {
      rect(330, 268, 162, 37, "#c3271b");
      text("PYSÄHTYY", 341, 295, 24, "#fff", 140);
    } else text("ARVIO", 399, 294, 19, accent);
    if (nearest >= 0) {
      const start = known ? nearest : Math.max(0, nearest - 1);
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
    speedPanel(v, speed, accent, priority, path?.stops[nearest], known);
    sheet.value.needsUpdate = true;
  }
  return { uniforms: { instruments: sheet, riding: active, halt }, update };
}
