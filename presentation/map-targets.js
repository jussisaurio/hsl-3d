import { serviceIdentity } from "../domain/service.js";

// One set of interactive shapes per painted frame, in viewport CSS pixels.
// Targets are pooled. Resolve the stop group before awaiting a lazy import.
export function createMapTargets() {
  const badges = [],
    dots = [],
    poles = [],
    stops = [];
  const boxes = [],
    markers = [];
  let used = 0;
  function clear() {
    badges.length = dots.length = poles.length = stops.length = used = 0;
  }
  function box(layer, kind, x, y, w, h) {
    const target = (boxes[used++] ??= {});
    target.kind = kind;
    target.anchor = target.pole = undefined;
    target.x = x;
    target.y = y;
    target.w = w;
    target.h = h;
    layer.push(target);
    return target;
  }
  function badge(x, y, width, vehicle) {
    const target = box(badges, "vehicle", x, y, width, 20);
    target.service = serviceIdentity(vehicle, target.service);
  }
  function dot(x, y, radius, vehicle) {
    const target = box(dots, "vehicle", x, y, radius, radius);
    target.service = serviceIdentity(vehicle, target.service);
  }
  function pole(x, y, anchor, stop) {
    const target = box(poles, "pole", x, y, 37, 22);
    target.service = undefined;
    target.anchor = anchor;
    target.pole = stop;
  }
  function routeStop(x, y, stop, labelY, labelRadius) {
    const marker = (markers[stops.length] ??= {});
    marker.x = x;
    marker.y = y;
    marker.stop = stop;
    marker.kind = "route-stop";
    marker.labelY = labelY;
    marker.labelRadius = labelRadius;
    stops.push(marker);
  }
  function routeGroup(target) {
    const group = [target.stop];
    for (const other of stops)
      if (
        other !== target &&
        Math.hypot(other.x - target.x, other.y - target.y) < 7
      )
        group.push(other.stop);
    return group;
  }
  function boxAt(layer, x, y) {
    for (const target of layer)
      if (
        Math.abs(target.x - x) < target.w &&
        Math.abs(target.y - y) < target.h
      )
        return target;
  }
  function at(x, y, touch = false) {
    const label = boxAt(poles, x, y) ?? boxAt(badges, x, y);
    if (label) return label;
    // Nearby dots can overlap. Prefer the closest centre, breaking ties in
    // reverse draw order so the topmost service owns the shared pixel.
    let dot,
      distance = Infinity;
    for (const point of dots) {
      const dx = point.x - x,
        dy = point.y - y;
      const d = dx * dx + dy * dy;
      if (d < point.w * point.w && d <= distance) {
        dot = point;
        distance = d;
      }
    }
    if (dot) return dot;
    let nearest,
      best = touch ? 20 : 11;
    for (const m of stops) {
      const dx = Math.abs(m.x - x),
        dy = y - m.y;
      const offset = Math.abs(y - m.labelY);
      const d =
        dx < m.labelRadius && offset < 8
          ? Math.min(7, offset + dx * 0.06)
          : Math.hypot(dx, dy);
      if (d < best) {
        nearest = m;
        best = d;
      }
    }
    return nearest;
  }
  return {
    clear,
    at,
    routeGroup,
    badges,
    dots,
    poles,
    badge,
    dot,
    pole,
    routeStop,
  };
}
