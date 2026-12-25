import { worldX, worldZ } from "./radar-cell.mjs";

// Showers near a place, out of the radar's squares of about 800 metres. A
// shower is an island of squares with an edge around it. Rain over the whole
// region has none in sight, and stays with the weather at the eye.
const across = 128, least = 20, widest = 90, reach = 14000;
export function findShowers(grid, x, z, most = 2) {
  if (!grid) return [];
  const { values } = grid, seen = new Set(), found = [];
  const wet = (cell) => values[cell] >= least && values[cell] < 65535;
  const place = (cell) => [worldX((cell % across) + 0.5), worldZ(Math.floor(cell / across) + 0.5)];
  const side = Math.sqrt((worldX(1) - worldX(0)) * (worldZ(1) - worldZ(0)));
  for (let cell = 0; cell < values.length; cell++) {
    if (!wet(cell) || seen.has(cell)) continue;
    seen.add(cell);
    const island = [cell];
    for (let i = 0; i < island.length; i++) {
      const at = island[i], column = at % across;
      for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) {
        const next = at + dy * across + dx;
        if (column + dx < 0 || column + dx >= across || next < 0 || next >= values.length || !wet(next) || seen.has(next)) continue;
        seen.add(next);
        island.push(next);
      }
    }
    if (island.length > widest) continue;
    const parts = split(island.map((at) => [...place(at), values[at] / 100]));
    for (const squares of parts) {
      const shower = measure(squares, side);
      if (Math.hypot(shower.x - x, shower.z - z) < reach + shower.radius) found.push(shower);
    }
  }
  const worth = (s) => s.rate * s.radius ** 2 / (1 + (Math.hypot(s.x - x, s.z - z) / 6000) ** 2);
  return found.sort((a, b) => worth(b) - worth(a)).slice(0, most);
}
function measure(squares, side) {
  let x = 0, z = 0, sum = 0;
  for (const [a, b, rate] of squares) { x += a * rate; z += b * rate; sum += rate; }
  return { x: x / sum, z: z / sum, radius: 1.1 * side * Math.sqrt(squares.length / Math.PI), rate: sum / squares.length };
}
// A long band is two round showers beside each other rather than one too wide.
function split(squares) {
  if (squares.length < 6) return [squares];
  const { x, z } = measure(squares, 1);
  let xx = 0, zz = 0, xz = 0;
  for (const [a, b] of squares) { xx += (a - x) ** 2; zz += (b - z) ** 2; xz += (a - x) * (b - z); }
  const middle = (xx + zz) / 2, apart = Math.hypot((xx - zz) / 2, xz);
  if (middle + apart < 4 * (middle - apart)) return [squares];
  const turn = Math.atan2(2 * xz, xx - zz) / 2, along = ([a, b]) => (a - x) * Math.cos(turn) + (b - z) * Math.sin(turn);
  return [squares.filter((s) => along(s) < 0), squares.filter((s) => along(s) >= 0)].filter((s) => s.length);
}

// The view through it, for each metre. Snow hides far more than rain.
export const thickness = (rate, snow) => rate ** .62 * (.00042 + (.0030 - .00042) * snow);

// The preview: one snow shower that crosses the bay in ten minutes, again and again.
export function previewShower(now, windX, windZ) {
  const t = ((now / 1000 + 300) % 600) - 300, ends = Math.min(1, (300 - Math.abs(t)) / 30);
  return { x: 1250 + windX * t, z: 3050 + windZ * t, radius: 1250, rate: 2.4 * ends };
}
export function rateIn(showers, x, z) {
  return Math.max(0, ...showers.map((s) => s.rate * Math.min(1, Math.max(0, (s.radius - Math.hypot(s.x - x, s.z - z)) / 250))));
}
