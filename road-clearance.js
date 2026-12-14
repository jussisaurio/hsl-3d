// Positions are in local tile metres. Test the actual strip widths used by
// the renderer and allow room for a trunk on the edge of a strip.
export function roadClearance(roads, tram, rail) {
  const segments = roads.slice();
  for (const [lines, half] of [
    [tram, 1.4],
    [rail, 1.8],
  ]) {
    for (let i = 0; i < lines.length; i += 4) {
      const dx = lines[i + 2] - lines[i],
        dy = lines[i + 3] - lines[i + 1];
      const d = Math.hypot(dx, dy);
      if (d > 0.01)
        segments.push([lines[i], lines[i + 1], dx / d, dy / d, d, half]);
    }
  }
  // Index carriageways once so dense tiles avoid a full scan for each pole.
  const grid = new Map();
  for (const segment of segments) {
    const [u, v, dx, dy, d, w] = segment;
    const px = u + dx * d,
      py = v + dy * d;
    for (
      let i = Math.floor((Math.min(u, px) - w - 1) / 32);
      i <= Math.floor((Math.max(u, px) + w + 1) / 32);
      i++
    )
      for (
        let j = Math.floor((Math.min(v, py) - w - 1) / 32);
        j <= Math.floor((Math.max(v, py) + w + 1) / 32);
        j++
      ) {
        const key = i + 128 * j;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(segment);
      }
  }

  return (x, y, margin = 0) => {
    const cell = grid.get(Math.floor(x / 32) + 128 * Math.floor(y / 32));
    if (!cell) return false;
    for (const [u, v, dx, dy, d, w] of cell) {
      const t = (x - u) * dx + (y - v) * dy;
      if (
        t >= -1 &&
        t < d + 1 &&
        Math.abs((y - v) * dx - (x - u) * dy) < w + margin
      )
        return true;
    }
    return false;
  };
}
