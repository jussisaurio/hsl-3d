// The room a train, metro or tram needs, to each side of the middle of its
// track, and some more because map and vehicles agree to half a metre or so.
export const clearance = 1.9, margin = 0.4;
const kinds = new Set(["tram", "light_rail", "subway"]);

// The mapped tracks of a tile as pieces [x, z, u, v] in its own metres. What runs
// in a tunnel leaves the ground free, but for the railway below Pasila, which shows.
export function trackPieces(layer, size) {
  const pieces = [];
  for (let i = 0; i < (layer?.length ?? 0); i++) {
    const f = layer.feature(i), p = f.properties;
    if (f.type !== 2 || !(p.class === "rail" || (p.class === "transit" && kinds.has(p.subclass) && p.brunnel !== "tunnel"))) continue;
    const k = size / f.extent;
    for (const ring of f.loadGeometry())
      for (let j = 1; j < ring.length; j++) pieces.push([ring[j - 1].x * k, ring[j - 1].y * k, ring[j].x * k, ring[j].y * k]);
  }
  return pieces;
}
export function trackDistance(pieces, x, z) {
  let best = Infinity;
  for (const [a, b, c, d] of pieces) {
    const u = c - a, v = d - b;
    const t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (u * u + v * v || 1)));
    best = Math.min(best, (a + t * u - x) ** 2 + (b + t * v - z) ** 2);
  }
  return Math.sqrt(best);
}

// Where along an edge a column may stand that was meant for t. It gives way by up
// to half the distance to its neighbour, who holds the roof beyond that.
export function freePlace(pieces, place, t, spacing, length, radius) {
  const step = 0.25 / length, room = clearance + margin + radius;
  for (let k = 0; k * step <= spacing / 2; k++)
    for (const side of k ? [1, -1] : [1]) {
      const s = t + side * k * step;
      if (s > 0 && s < 1 && trackDistance(pieces, ...place(s)) >= room) return s;
    }
}
