import { mapWidths } from "./domain/street-strips.js";
import { tileSize } from "./domain/grid.js";
import { cover, tones } from "./domain/paving-layers.js";

const ink = (kind) => "rgb(" + tones[kind].map((v) => Math.round(v * 255)) + ")";

// Bridges carry the outline of their whole deck in the map. Lay it over the
// water before the streets, or the narrow ways beside a carriageway float
// there as separate strips. The metro's own bridges are models.
// `raised` tells which decks stand above the water as models. Those leave it open.
export function paintDecks({ c, paths, day = false, raised = () => false }) {
  const water = [], decks = [], metro = [];
  paths("water", (p) => water.push(p));
  if (!water.length) return;
  paths("transportation", (p, s, rings, type) => {
    if (s.brunnel !== "bridge") return;
    if (type === 3 && s.class === "bridge") decks.push(...rings);
    else if (s.subclass === "subway") metro.push(...rings);
  });
  const over = (ring) => metro.some((line) => line.some((a, i) => {
    const b = line[i + 1];
    return b && [0.25, 0.5, 0.75].some((t) => inside(ring, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t));
  }));
  const shown = decks.filter((ring) => !over(ring) && !ring.some((v) => raised(v.x, v.y)));
  if (!shown.length) return;
  for (const p of water) {
    c.save();
    c.clip(p, "evenodd");
    c.beginPath();
    for (const ring of shown) for (const [i, v] of ring.entries()) c[i ? "lineTo" : "moveTo"](v.x, v.y);
    c.fillStyle = day ? "#b1aea6" : "#434151";
    c.fill();
    c.restore();
  }
}
function inside(ring, x, y) {
  let odd = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j];
    if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) odd = !odd;
  }
  return odd;
}

// Shared between the offline canvas and the browser's worker canvas.
// The bake adds small highlights using its own seeded random sequence.
export function paintStreets({
  c,
  paths,
  stroke,
  day = false,
  lamps,
  rand,
  highlight,
  raised = () => false,
  decked = () => false,
}) {
  const all = [];
  paths("transportation", (p, s, a, type) => {
    // A deck stands there, and a line under it would show around its edge.
    if (s.class === "pier" && !decked(a[0][0].x, a[0][0].y)) stroke(p, day ? 1.2 : 2.1, day ? "#6d655a" : "#283143");
    if (s.brunnel === "tunnel" || s.class === "ferry") return;
    if (s.brunnel === "bridge" && s.subclass === "subway") return;
    const w = mapWidths[s.class];
    // Areas for walking on a deck are mapped without the bridge.
    const up = ({ x, y }) => raised(x, y);
    const aloft = s.brunnel === "bridge" ? !!a?.some((line) => line.some(up)) : type === 3 && a.every((ring) => ring.every(up));
    if (w) all.push({ aloft, p, w, a, type: s.class, bridge: s.brunnel === "bridge" });
  });
  const roads = all.filter((road) => !road.aloft);
  c.lineJoin = c.lineCap = "round";
  // By day the picture already holds the streets. Bridges cross the water
  // that was painted over it. A shade of blue tells carriageways from other
  // asphalt, so that snow can lie on one and not on the other.
  if (day) {
    for (const { p, w, bridge } of roads) if (bridge && w > 5) stroke(p, w + 5, ink(cover.slabs));
    for (const { p, w, type, bridge } of roads)
      if (w > 5) stroke(p, w, "#494e56");
      else if (bridge) stroke(p, w, ink(type === "rail" ? cover.ballast : type === "path" ? cover.slabs : cover.yard));
    return;
  }
  for (const { p, w } of roads)
    if (w > 5) {
      stroke(p, w + 26, "#ff994514");
      stroke(p, w + 10, "#ffac551c");
      stroke(p, w + 2, "#bd855da0");
    }
  for (const { p, w, type } of roads) {
    stroke(
      p,
      w,
      w >= 9
        ? "#674a41"
        : w > 5
          ? "#483d3c"
          : type === "rail"
            ? "#131a23"
            : "#434151",
    );
    if (type === "rail") stroke(p, 1, "#ac9890");
    if (w > 7) {
      c.setLineDash([4, 5]);
      stroke(p, 0.75, "#ffd891");
      c.setLineDash([]);
    }
  }
  // Lamps on a raised bridge stay in the list, but their light is not on the water.
  for (const { a, w, aloft } of all) {
    c.globalAlpha = aloft ? 0 : 1;
    if (w > 5)
      for (const ring of a)
        for (let j = 1; j < ring.length; j++) {
          let { x, y } = ring[j - 1],
            dx = ring[j].x - x,
            dy = ring[j].y - y,
            d = Math.hypot(dx, dy);
          for (let k = 6; k < d; k += 22 + rand() * 16) {
            let u = x + (dx * k - dy * w * 0.45) / d,
              v = y + (dy * k + dx * w * 0.45) / d;
            if (u > 0 && v > 0 && u < tileSize && v < tileSize)
              lamps.push(
                Math.round(u),
                Math.round(v),
                Math.round(Math.atan2(dx, dy) * 100),
              );
            let g = c.createRadialGradient(u, v, 0, u, v, 10);
            g.addColorStop(0, "#ffffbe");
            g.addColorStop(0.12, "#ffc05fb5");
            g.addColorStop(1, "#ff851100");
            c.fillStyle = g;
            c.fillRect(u - 13, v - 13, 26, 26);
            c.fillStyle = "#fff5cb";
            c.fillRect(u - 1, v - 1, 2, 2);
            highlight?.(u, v);
          }
        }
  }
  c.globalAlpha = 1;
}
