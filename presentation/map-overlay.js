import { serviceIdentity, serviceOffer } from "../domain/service.js";
import { hasBody } from "../domain/fleet-assets.js";
import { fleetBodies } from "../domain/fleet.js";
import { MathUtils } from "three";
import { project } from "../domain/grid.js";
import { colors, plates, signType } from "./transit-modes.js";
import {
  orderMarkers,
  markerArt,
  placeOffset,
  markerOverlap,
  nameWidth,
} from "../markers.js";
import { trace } from "./route-overlay.js";
import { createMapTargets } from "./map-targets.js";

const markerFont = "bold 15px " + signType;
export const cities = [
  ["HELSINKI", 60.17, 24.94],
  ["ESPOO", 60.205, 24.656],
  ["VANTAA", 60.293, 25.04],
  ["TAPIOLA", 60.176, 24.805],
  ["VUOSAARI", 60.207, 25.144],
  ["LEPPÄVAARA", 60.22, 24.81],
  ["AIRPORT", 60.317, 24.969],
].map(([n, a, b]) => [n, ...project(a, b)]);
// After the title the services light up from the middle of the picture
// outwards: first each vehicle, then the plate that rises from it.
const rise = (age, metres) => MathUtils.smoothstep(age - 1100 - 0.8 * metres, 0, 450);
const districts = [
  ["KAMPPI", 60.1679, 24.9304],
  ["KLUUVI", 60.1717, 24.9453],
  ["KAARTINKAUPUNKI", 60.1651, 24.9488],
  ["KRUUNUNHAKA", 60.1739, 24.956],
  ["PUNAVUORI", 60.1615, 24.936],
  ["KATAJANOKKA", 60.1667, 24.9695],
  ["ETU-TÖÖLÖ", 60.176, 24.924],
  ["KALLIO", 60.184, 24.95],
  ["ULLANLINNA", 60.158, 24.951],
  ["RUOHOLAHTI", 60.163, 24.914],
].map(([n, a, b]) => [n, ...project(a, b)]);

export function createMapOverlay({
  ctx,
  screen,
  stopLift,
  obscured,
}) {
  const targets = createMapTargets();
  const artwork = markerArt();
  let overlayEmpty = true, source, poleMap;
  const routeService = {};
  // Hover borrows the current hit box. A press can span many repaints,
  // so retain only the command data needed to activate that painted item.
  function capture(x, y, touch) {
    const target = targets.at(x, y, touch);
    switch (target?.kind) {
      case "vehicle":
        return { kind: "vehicle", offer: serviceOffer(target.service, source) };
      case "pole":
        return { kind: "pole", pole: target.pole, map: poleMap };
      case "route-stop":
        return {
          kind: "route-stop",
          group: targets.routeGroup(target),
          offer: serviceOffer(routeService, source),
        };
    }
  }
  const visible = [],
    places = [],
    markerPool = [];
  const { badges, dots } = targets;
  const previousLabels = new Set();
  const lineWidth = new Map();
  let measuring = false;
  function badgeRadius(line) {
    let r = lineWidth.get(line);
    if (r === undefined) {
      // Setting a font on the visible canvas can force synchronous layout.
      // Badges paint from sprites. Only new widths need the font here.
      if (!measuring) {
        ctx.font = markerFont;
        measuring = true;
      }
      r = Math.max(17, ctx.measureText(line).width / 2 + 10);
      if (lineWidth.size >= 1024) lineWidth.clear();
      lineWidth.set(line, r);
    }
    return r;
  }
  function draw({
    online,
    path: activePath,
    vehicle,
    inRange,
    hidden,
    regional,
    dist,
    x,
    z,
    w,
    h,
    selected,
    incoming,
    suggested,
    ribbon,
    finder,
    age = Infinity,
  }) {
    targets.clear();
    source = online;
    poleMap = undefined;
    if (hidden) {
      if (!overlayEmpty) {
        ctx.clearRect(0, 0, w, h);
        previousLabels.clear();
        overlayEmpty = true;
      }
      return;
    }
    overlayEmpty = false;
    ctx.clearRect(0, 0, w, h);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    places.length = 0;
    if (finder?.map) {
      poleMap = finder.map;
      visible.length = 0;
      previousLabels.clear();
      return finder.map.draw(ctx, screen, stopLift, w, h, x, z, targets);
    }
    if (dist > 720) {
      for (let [n, a, b] of regional ? cities : districts) {
        let p = screen(a, b, 35);
        if (
          p.visible &&
          p.x >= -130 &&
          p.x < w + 130 &&
          p.y >= -60 &&
          p.y < h + 60
        ) {
          const width = nameWidth(n);
          // Half a name says nothing, and the bars along the top cover others.
          const side = Math.min(p.x, w - p.x) - width / 2;
          const clear = regional ? 1 : MathUtils.smoothstep(side, -16, 12) * MathUtils.smoothstep(p.y, 66, 96);
          const opacity = clear * rise(age - 700, Math.hypot(a - x, b - z));
          if (opacity > 0.05) places.push({ ...p, name: n, w: width, opacity });
        }
      }
    }
    if (activePath) {
      serviceIdentity(vehicle, routeService);
      trace(
        ctx,
        screen,
        activePath,
        colors[vehicle.mode],
        dist,
        ribbon,
        w,
        h,
        targets.routeStop,
      );
    }
    let count = 0;
    const labelRadius = Math.max(130, dist * 1.35);
    const radiusSquared = labelRadius ** 2;
    const dotOpacity = MathUtils.smoothstep(dist, 215, 285);
    for (let v of inRange) {
      // Foreshortened streets used to collect hundreds of pins on the skyline.
      const gap2 = (v.x - x) ** 2 + (v.z - z) ** 2;
      const visibleRadius = v.id === incoming ? 260 ** 2 : radiusSquared;
      if (!regional && v.id !== selected && gap2 > visibleRadius) continue;
      const marker = (markerPool[count] ??= {
        p: {},
        v: null,
        index: count,
        priority: 0,
        opacity: 1,
      });
      const p = screen(v.x, v.z, 4, marker.p);
      if (!p.visible || p.x < 0 || p.x > w || p.y < 0 || p.y > h) continue;
      if (dist < 220 && v.id !== selected && hasBody(v.mode) && obscured(v))
        continue;
      // Retain a readable badge when two services exchange depth order.
      // On the regional map the few rail lines come before the many buses.
      marker.priority =
        v.id === selected || v.id === suggested
          ? 4
          : (regional && v.mode !== "bus" ? 2 : 0) + previousLabels.has(v.id);
      marker.opacity =
        regional || v.id === selected
          ? 1
          : 1 - MathUtils.smoothstep(gap2 / visibleRadius, 0.62, 1);
      const metres = age < 9000 ? Math.sqrt(gap2) : 0;
      marker.rise = rise(age - 350, metres);
      marker.opacity *= rise(age, metres);
      if (marker.opacity < 0.05) continue;
      marker.v = v;
      count++;
      const c = colors[v.mode];
      if (regional) {
        artwork.regional(ctx, p.x, p.y, plates[v.mode]);
        targets.dot(p.x, p.y, 6.5, v);
        continue;
      }
      if (!hasBody(v.mode) && !(v.surfaced && !v.below && dist < 250)) {
        ctx.globalAlpha = marker.opacity;
        const radius = v.id === selected ? 9 : 6;
        ctx.fillStyle = c;
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        targets.dot(p.x, p.y, radius + 3, v);
        continue;
      }
      if (!dotOpacity) continue;
      ctx.globalAlpha = marker.opacity * dotOpacity;
      artwork.dot(ctx, p.x, p.y, c);
      if (ctx.globalAlpha >= 0.05) targets.dot(p.x, p.y, 6.5, v);
    }
    ctx.globalAlpha = 1;
    // Names lie over the vehicle dots and under the line plates.
    for (const place of places) {
      if (regional) place.y += placeOffset(place, dots);
      ctx.globalAlpha = place.opacity;
      artwork[regional ? "city" : "district"](ctx, place.x, place.y, place.name);
    }
    ctx.globalAlpha = 1;
    previousLabels.clear();
    orderMarkers(visible, markerPool, count);
    measuring = false;
    for (let { v, p, opacity, rise } of visible) {
      if (rise < 0.05) continue;
      const c =
          v.id === incoming
            ? "#63e6b0"
            : v.id === suggested
              ? "#ffc64f"
              : plates[v.mode],
        active = v.id === selected;
      let x = p.x,
        y =
          p.y -
          (active && hasBody(v.mode)
            ? Math.max(
                57,
                Math.min(h * 0.32, (h * fleetBodies[v.mode].length * 0.63) / dist),
              )
            : 37),
        r = badgeRadius(v.line);
      const spread = !regional ? 1 : v.mode === "bus" ? 2.6 : 1.5;
      if (!active && markerOverlap(places, badges, x, y, r, spread)) continue;
      if (
        y < 20 ||
        x < r ||
        x > w - r ||
        (!active &&
          ((y < 100 && (x < 280 || x > w - 285)) ||
            (y > h - 110 && Math.abs(x - w / 2) < 340) ||
            (x > w - 96 && Math.abs(y - h / 2) < 238)))
      )
        continue;
      if (!regional) ctx.globalAlpha = opacity * rise;
      y += 22 * (1 - rise);
      previousLabels.add(v.id);
      targets.badge(x, y, r, v);
      const mapOnly = !hasBody(v.mode);
      if (!regional || active) {
        ctx.fillStyle = colors[v.mode];
        const end = mapOnly ? p.y - 6 : MathUtils.lerp(y + 22, p.y, dotOpacity);
        ctx.fillRect(x - 0.7, y, 1.4, end - y);
      }
      artwork.badge(
        ctx,
        x,
        y,
        r,
        c,
        active || ((v.id === suggested || v.id === incoming) && "go"),
        regional,
        v.line,
        mapOnly,
      );
    }
    ctx.globalAlpha = 1;
    if (!regional) finder?.draw(ctx, screen, stopLift);
  }

  return {
    draw,
    clear: targets.clear,
    hit: targets.at,
    capture,
  };
}
