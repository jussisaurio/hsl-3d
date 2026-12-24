// The path of van Wijk and Nuij between two views of a map: rise until both
// ends are in sight, cross, and come down. The picture moves at an even pace
// whatever the distance. Zoom is the orbit distance in metres.
const rho = 1.35;
// Above this the flat regional map would take over in the middle of a flight.
const ceiling = 3600;

export function voyage(from, to) {
  const dx = to.x - from.x, dz = to.z - from.z;
  const span = Math.hypot(dx, dz);
  const a = from.distance, b = to.distance;
  let length, at;
  if (span < 0.02 * Math.min(a, b)) {
    const rate = Math.log(b / a);
    length = Math.abs(rate) / rho;
    at = (k) => [k, a * Math.exp(rate * k)];
  } else {
    const far = rho * rho * span;
    const lead = (b * b - a * a + far * far) / (2 * a * far);
    const tail = (b * b - a * a - far * far) / (2 * b * far);
    const start = -Math.asinh(lead), end = -Math.asinh(tail);
    length = (end - start) / rho;
    at = (k) => {
      const r = start + (end - start) * k;
      return [
        (a / far) * (Math.cosh(start) * Math.tanh(r) - Math.sinh(start)),
        (a * Math.cosh(start)) / Math.cosh(r),
      ];
    };
  }
  const low = Math.max(a, b) < 0.6 * ceiling;
  const turn = Math.atan2(Math.sin(to.yaw - from.yaw), Math.cos(to.yaw - from.yaw));
  const tilt = to.elevation - from.elevation;
  return {
    to,
    seconds: Math.min(3.4, Math.max(0.75, 0.6 + 0.5 * length + 0.12 * Math.abs(turn))),
    // Leave a little sooner than it settles, as a hand would.
    sample(share, out) {
      const t = Math.min(1, share) ** 0.85;
      const k = t * t * t * (t * (t * 6 - 15) + 10);
      const [along, zoom] = at(k);
      const last = k === 1;
      out.x = last ? to.x : from.x + dx * along;
      out.z = last ? to.z : from.z + dz * along;
      out.distance = last ? b : low ? zoom / (1 + (zoom / ceiling) ** 12) ** (1 / 12) : zoom;
      out.elevation = from.elevation + tilt * k;
      out.yaw = from.yaw + turn * k;
      out.share = k;
      return last;
    },
  };
}
