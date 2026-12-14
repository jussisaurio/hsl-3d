// Vector tiles quantize a 1216 m tile to a 4096 step grid. Fillet the
// interior bends only, preserving feature endpoints, junctions and the
// original observations used for map matching. Maximum movement at the
// midpoint is trim * sin(turn/2) / 2, below half a grid step.
export function railCurves(line) {
  if (line.length < 2) return line;
  const segments = [];
  let { x, y } = line[0],
    length = 0;
  function to(a, b) {
    const dx = a - x,
      dy = b - y,
      d = Math.hypot(dx, dy);
    if (d < 1e-6) return;
    segments.push({ x, y, ux: dx / d, uy: dy / d, d, length });
    x = a;
    y = b;
    length += d;
  }
  for (let i = 1; i < line.length; i++) {
    const p = line[i - 1],
      q = line[i];
    const cos = p.ux * q.ux + p.uy * q.uy;
    if (cos > 0.99985 || cos < 0.7 || Math.min(p.d, q.d) < 0.8) {
      to(q.x, q.y);
      continue;
    }
    const half = Math.sqrt((1 - cos) * 0.5);
    const trim = Math.min(0.46 * p.d, 0.46 * q.d, 4, 0.29 / half);
    // Keep the inside edge of the 1.66 m wide band from folding over.
    if (trim * (1 - half * half) < 2 * half) {
      to(q.x, q.y);
      continue;
    }
    const steps = half > 0.12 ? 6 : half > 0.045 ? 4 : 2;
    for (let j = 0; j <= steps; j++) {
      const t = j / steps,
        a = trim * (1 - t) ** 2,
        b = trim * t * t;
      to(q.x - p.ux * a + q.ux * b, q.y - p.uy * a + q.uy * b);
    }
  }
  const last = line.at(-1);
  to(last.x + last.d * last.ux, last.y + last.d * last.uy);
  return segments;
}
