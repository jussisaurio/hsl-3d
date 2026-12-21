import { keyAt } from "./grid.js";

// A crop, its pedestrian routes and its light map publish with one tile.
export function compileMarket({
  crop,
  yaw,
  pitchX,
  pitchZ,
  canopies,
  groups,
  lanes,
  apron,
}) {
  const { x, z, pixelsWide, pixelsHigh, metresPerPixel } = crop;
  const width = pixelsWide * metresPerPixel,
    depth = pixelsHigh * metresPerPixel;
  const tile = keyAt(x, z);
  if (
    !(width > 0 && depth > 0 && pitchX > 0 && pitchZ > 0) ||
    keyAt(x + width, z + depth) !== tile
  )
    throw Error("Invalid market crop or multiple tiles");
  if (
    !apron.patches.length ||
    keyAt(apron.x, apron.z) !== tile ||
    apron.patches.some(
      (p) =>
        p.length !== 4 || !p.every(Number.isFinite) || !(p[2] > 0 && p[3] > 0),
    )
  )
    throw Error("Invalid market apron");
  const stalls = [],
    cos = Math.cos(yaw),
    sin = Math.sin(yaw);
  for (const [cx, cy, pattern, facing = "south"] of groups) {
    const rows = pattern.split("/");
    if (facing !== "north" && facing !== "south")
      throw Error("Invalid stall facing");
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const tone = row[i];
        if (tone === " ") continue;
        const canopy = canopies[tone];
        if (!canopy || !["produce", "textiles"].includes(canopy.goods))
          throw Error("Unknown stall design " + tone);
        const u = (i - (row.length - 1) * 0.5) * pitchX;
        const v = (j - (rows.length - 1) * 0.5) * pitchZ;
        const east = x + cx * metresPerPixel + u * cos + v * sin;
        const south = z + cy * metresPerPixel + v * cos - u * sin;
        if (!(east >= x && east < x + width && south >= z && south < z + depth))
          throw Error("Stall outside market crop");
        const front =
          j === 0 && (rows.length > 1 || facing === "north") ? -1 : 1;
        stalls.push({
          x: east,
          z: south,
          canopy,
          yaw,
          front,
          heading: yaw + (front < 0 ? Math.PI : 0),
        });
      }
    });
  }
  if (!stalls.length) throw Error("Empty market");
  for (const lane of lanes) {
    const [a, b, c, d] = lane;
    if (
      lane.length !== 6 ||
      !lane.every(Number.isFinite) ||
      (a === c && b === d)
    )
      throw Error("Invalid market lane");
    if (keyAt(a, b) !== tile || keyAt(c, d) !== tile)
      throw Error("Market lane outside tile");
  }

  // Test the segment and each padded stall on the two box axes and the
  // segment normal. Strict separation leaves a tangent path unobstructed.
  function intersects(mx, mz, hx, hz, padding) {
    const rx = padding + Math.abs(hx),
      rz = padding + Math.abs(hz);
    if (
      mx + rx <= x ||
      mz + rz <= z ||
      mx - rx >= x + width ||
      mz - rz >= z + depth
    )
      return false;
    const reach = padding * (Math.abs(hx) + Math.abs(hz));
    for (const stall of stalls) {
      const dx = stall.x - mx,
        dz = stall.z - mz;
      if (
        Math.abs(dx) < rx &&
        Math.abs(dz) < rz &&
        (!reach || Math.abs(dx * hz - dz * hx) < reach)
      )
        return true;
    }
    return false;
  }
  function obstructed(x, z, padding = 1.92) {
    return intersects(x, z, 0, 0, padding);
  }
  function crossesStalls({ x, z, dx, dz, offset, length }) {
    const hx = (dx * length) / 2,
      hz = (dz * length) / 2;
    return intersects(x + dz * offset + hx, z - dx * offset + hz, hx, hz, 2.4);
  }
  return {
    tile,
    frame: { x, z, width, depth },
    apron,
    yaw,
    stalls,
    lanes,
    obstructed,
    crossesStalls,
  };
}
