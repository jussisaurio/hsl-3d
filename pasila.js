import { tileSize, tileKey } from "./domain/grid.js";

// Pasila station concourse and its rail approaches use one local origin.
const column = -1, row = -3;
export const pasilaTile = tileKey(column, row);
export const west = column * tileSize, north = row * tileSize;
// North face of Pasila station. Origin is the NW corner of the central
// concourse, in tile metres. The platform tracks run 13° east of south.
// Station geometry is an approximation based on the bundled vector tile.
const X = 863.6,
  Z = 898.6,
  C = 0.974,
  S = 0.2266;
// Each row runs along the station axis. All distances in metres.
// The western pair converge south of the concourse.
export const pierRadius = 0.35;
export const supports = {
  hall: [
    { across: 15.8, start: 3, count: 4 },
    { across: 36, start: 3, count: 4 },
    { across: 55, start: 3, count: 4 },
  ],
  westTower: [
    { across: -11.8, start: -17, count: 6, taper: { start: 34, slope: 0.05 } },
    { across: -2.5, start: -17, count: 6 },
  ],
  eastTower: [
    { across: 73, start: -17, count: 6 },
    { across: 86, start: -17, count: 6 },
  ],
  canopy: [{ across: -25, start: -29, count: 10 }],
};
const across = (p) => (p.x - X) * C - (p.y - Z) * S;
const along = (p) => (p.x - X) * S + (p.y - Z) * C;

// This feature set also contains unrelated footprints. Match each ring
// separately, and never delete a feature index or change finish/ridge indices.
export function pasilaPart(id, rings, scale) {
  const ring = rings[0],
    p = { x: ring[0].x * scale, y: ring[0].y * scale };
  const a = across(p),
    d = along(p);
  if (a < -32 || a > 90 || d < -45 || d > 60) return;
  if (id === 197930) {
    // Six similarly sized platform pavilions. Keep their footprints,
    // replacing residential windows, pitched roofs and chimneys.
    if (d < -10 && a > -18 && a < 76 && ring.length <= 6) {
      const local = ring.map((p) => ({ x: p.x * scale, y: p.y * scale }));
      const w = local.map(across),
        l = local.map(along);
      const width = Math.max(...w) - Math.min(...w);
      const length = Math.max(...l) - Math.min(...l);
      if (width > 3.8 && width < 4.9 && length > 8 && length < 10)
        return { shelter: true };
    }
    // Narrow strip entirely within the western deck.
    if (Math.abs(a + 17.5) < 0.2 && Math.abs(d - 4.5) < 0.2)
      return { skip: true };
  }
  // Old building outlines sit under the modern upper storeys. Retain the
  // western mall and both courtyards, trimming its two projecting stubs
  // along existing edges. Only remove the duplicate station footprint.
  if (
    (id === 190971750 && ring.length === 32 && Math.abs(d - 48.4) < 0.2) ||
    (id === 197930 && ring.length === 26 && Math.abs(d - 43.2) < 0.2)
  ) {
    const west = ring
      .slice(0, -1)
      .filter((p) => across({ x: p.x * scale, y: p.y * scale }) < -30);
    if (west.length >= 3) rings[0] = [...west, west[0]];
    return;
  }
  if (id === 153508493 && rings.length === 5 && Math.abs(d - 57.6) < 0.2)
    return { skip: true };
  // Preserve the roofs of the central hall and flanking towers. Their
  // lower faces must clear the highest rail, not the mean terrain height
  // around the footprint. Heights below are relative to that mean in m.
  if (id === 14464800 && Math.abs(a) < 0.2 && Math.abs(d) < 0.2)
    return { bottom: 8, piers: supports.hall };
  if (id === 6219756030 && Math.abs(d + 21.6) < 0.5) {
    if (Math.abs(a + 17.9) < 0.2) return { bottom: 11.5, piers: supports.westTower };
    if (Math.abs(a - 70.9) < 0.2) return { bottom: 8, piers: supports.eastTower };
  }
  if (id === 1028902870 && Math.abs(d - 21.6) < 0.2) return { bottom: 8.5 };
  if (id === 276160240 && Math.abs(d + 32.4) < 0.2)
    return { bottom: 10, height: 10.55, fascia: true, piers: supports.canopy };
}

// Place piers between, never on, the mapped tracks. Their tops meet the
// underside of the concourse. The western canopy has a separate overhang.
export function pasilaPiers(rows, emit) {
  for (const { across, start, count, taper, spacing = 17 } of rows) {
    for (let i = 0; i < count; i++) {
      const d = start + i * spacing;
      const t = across + (taper ? Math.max(0, d - taper.start) * taper.slope : 0);
      emit(X + C * t + S * d, Z - S * t + C * d);
    }
  }
}

// The 12 rail lines enter the overpass at different points. Continue
// them through the concourse to its southern edge, stopping before
// Pasilansilta where the road and tram deck uses the same height field.
// Packed transportation layers strip source ids, so match by geometry.
export function pasilaRail(ring, scale) {
  const result = [];
  let previous, before;
  for (const v of ring) {
    const p = { x: v.x * scale, y: v.y * scale };
    const a = across(p),
      d = along(p);
    if (a < -21 || a > 81 || d < -23 || d > 148) return;
    if (previous && before < 57 !== d < 57) {
      const t = (57 - before) / (d - before);
      result.push({
        x: (previous.x + t * (p.x - previous.x)) / scale,
        y: (previous.y + t * (p.y - previous.y)) / scale,
      });
    }
    if (d < 57) result.push(v);
    previous = p;
    before = d;
  }
  return result.length > 1 ? result : undefined;
}

// A roof is still needed for shadows and orbit/fly cameras. Only a
// pedestrian under the open station deck can ignore its roof sample.
export function underPasila(x, z) {
  if (x < -393 || x > -250 || z < -2817 || z > -2686) return false;
  const u = x - west - X,
    v = z - north - Z;
  const a = u * C - v * S,
    d = u * S + v * C;
  return a > -27 && a < 88.5 && d > -44 && d < 57;
}
