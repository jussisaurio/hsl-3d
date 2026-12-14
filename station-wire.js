// Intersect each rail with the skew gantry centreline in plan, then
// sample the sagging messenger separately from the contact wire.
export const skew = 0.054;
export function crossAt(t, portal) {
  const k = t.ux / t.uz;
  return (portal.z - skew * (t.x - t.z * k - portal.l)) / (1 + skew * k);
}
export function wireSpans(t, portals, ground, emit) {
  const at = (z) => t.x + ((z - t.z) * t.ux) / t.uz;
  const cuts = [
    0,
    ...portals.map((p) => crossAt(t, p)).filter((z) => z > 0 && z < t.z),
    t.z,
  ];
  for (let j = 1; j < cuts.length; j++) {
    const a = cuts[j - 1],
      b = cuts[j];
    const count = Math.ceil((b - a) / 10);
    let prev, top;
    for (let i = 0; i <= count; i++) {
      const k = i / count,
        z = a + (b - a) * k,
        x = at(z),
        y = ground(x, z) + 5.83;
      const middle = 4 * k * (1 - k);
      const rise = 0.86 - 0.44 * middle * Math.min(1, ((b - a) / 52) ** 2);
      const point = [x, y, z],
        upper = [x, y + rise, z];
      if (i) {
        emit(prev, point, 0.035, "contact");
        emit(top, upper, 0.025, "messenger");
        if (i < count) emit(point, upper, 0.019, "dropper");
      }
      prev = point;
      top = upper;
    }
  }
}
