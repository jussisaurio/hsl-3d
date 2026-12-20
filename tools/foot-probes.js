import { sheetFor } from "../foot-route.js";

// Compare routing, progress and building clearance on identical starts.
// The four sheets touching the grid origin cover the central test area.
export function* approaches(x, z, count = 8, radius = 100) {
  if (sheetFor(x, z).some(index => index < -1 || index > 0)) return;
  for (let i = 0; i < count; i++) {
    const bearing = i * 2 * Math.PI / count;
    yield [x + radius * Math.sin(bearing), z + radius * Math.cos(bearing)];
  }
}
