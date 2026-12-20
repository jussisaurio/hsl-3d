import {
  estimated,
  crossing,
  stairs,
  arrivalMetres,
} from "../domain/footpath.js";
// Match the player to a local stretch of pavement. A nearby leg on the
// opposite side of a road must not jump us past a distant crossing.
export function followPath(path) {
  const end = path.length - 1,
    along = new Float64Array(path.length);
  for (let i = 1; i <= end; i++) {
    const [x, z] = path[i - 1],
      [u, v] = path[i];
    along[i] = along[i - 1] + Math.hypot(u - x, v - z);
  }
  const total = along[end],
    result = {};
  let index = 1,
    previousGap = 0,
    progress = 0,
    px = path[0][0],
    pz = path[0][1];
  return (x, z) => {
    const moved = Math.hypot(x - px, z - pz);
    const reach = Math.min(22, 6 + 3 * previousGap) + 1.5 * moved;
    let first = index;
    while (first > 1 && along[first - 1] > progress - reach) first--;
    let best = Infinity,
      at = progress,
      leg = index,
      gap = Infinity;
    for (let i = first; i <= end && along[i - 1] < progress + reach; i++) {
      const [a, b] = path[i - 1],
        [u, v] = path[i];
      const d = along[i] - along[i - 1];
      if (!d) continue;
      const t = Math.max(
        0,
        Math.min(1, ((x - a) * (u - a) + (z - b) * (v - b)) / (d * d)),
      );
      const s = along[i - 1] + t * d;
      if (Math.abs(s - progress) > reach) continue;
      const error = Math.hypot(x - a - t * (u - a), z - b - t * (v - b));
      const score = error + 0.08 * Math.max(0, Math.abs(s - progress) - moved);
      if (score <= best) {
        best = score;
        leg = i;
        at = s;
        gap = error;
      }
    }
    if (gap > 13) return;
    previousGap = gap;
    px = x;
    pz = z;
    index = leg;
    progress = at;
    const aim = Math.min(total, at + 4);
    let flag = 0,
      turn;
    for (let i = index; i <= end; i++) {
      if (along[i - 1] > at + 14) break;
      if (along[i] > at && along[i - 1] < at + 11) flag |= path[i][2];
      if (along[i - 1] <= aim && along[i] >= aim) {
        const [a, b] = path[i - 1],
          [u, v] = path[i];
        const fraction = (aim - along[i - 1]) / (along[i] - along[i - 1] || 1);
        result.x = a + (u - a) * fraction;
        result.z = b + (v - b) * fraction;
      }
      const metres = along[i] - at;
      if (
        !turn &&
        i < end &&
        metres >= 2 &&
        metres <= 14 &&
        !((path[i][2] | path[i + 1][2]) & estimated)
      ) {
        const [a, b] = path[i - 1],
          [u, v] = path[i],
          [c, e] = path[i + 1];
        const dx = u - a,
          dz = v - b,
          h = c - u,
          k = e - v;
        const angle = Math.atan2(dx * k - dz * h, dx * h + dz * k);
        if (Math.abs(angle) > 0.8 && Math.abs(angle) < 2.75)
          turn =
            (angle > 0 ? "Right" : "Left") + " in " + Math.round(metres) + " m";
      }
    }
    result.progress = at;
    result.distance = Math.round(total - at + gap);
    result.text =
      result.distance < arrivalMetres
        ? "At stop"
        : flag & stairs
          ? "Steps ahead"
          : turn || (flag & crossing ? "Crossing ahead" : "Est. walk");
    return result;
  };
}
