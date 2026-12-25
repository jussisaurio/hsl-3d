// Neighbouring trees as one dot on a phone, where each alone is a few pixels wide.
// A list is { position, build, tint }: place, two turned radii and the height, and
// the colour that carries the kind (floor of blue) and the lamps (floor of green).
const spread = (v) => { let r = 0; for (let i = 0; i < 12; i++) r |= ((v >> i) & 1) << (2 * i); return r; };

// What two circles cover together.
function cover(r, s, d) {
  const both = Math.PI * (r * r + s * s);
  if (d >= r + s) return both;
  if (d <= Math.abs(r - s)) return Math.PI * Math.max(r, s) ** 2;
  const a = Math.acos((d * d + r * r - s * s) / (2 * d * r)), b = Math.acos((d * d + s * s - r * r) / (2 * d * s));
  return both - (r * r * (a - Math.sin(2 * a) / 2) + s * s * (b - Math.sin(2 * b) / 2));
}

// Pairs of one kind that stand no farther apart than that many metres become one that covers as much.
export function pairCrowns({ position: p, build, tint }, apart = 14) {
  const n = p.length / 3, out = { position: [], build: [], tint: [] };
  // Kind, place along a Z over the plane and number in one: sorts without a function.
  const order = Float64Array.from({ length: n }, (_, i) =>
    (Math.floor(tint[3 * i + 2]) * 2 ** 24 + (spread((p[3 * i] >> 2) + 2048) | (spread((p[3 * i + 2] >> 2) + 2048) << 1))) * 2 ** 20 + i).sort();
  const radius = (i) => Math.hypot(build[3 * i], build[3 * i + 1]);
  const put = (at, turned, from) => { out.position.push(...at); out.build.push(...turned); out.tint.push(tint[3 * from], tint[3 * from + 1], tint[3 * from + 2]); };
  const taken = new Uint8Array(n), ids = Uint32Array.from(order, (v) => v % 2 ** 20), kind = (i) => Math.floor(tint[3 * i + 2]);
  for (let k = 0; k < n; k++) {
    const i = ids[k];
    if (taken[i]) continue;
    const r = radius(i), at = [p[3 * i], p[3 * i + 1], p[3 * i + 2]], own = [build[3 * i], build[3 * i + 1], build[3 * i + 2]];
    // The nearest of the next few.
    let j = -1, d = apart;
    for (let q = k + 1; q < Math.min(n, k + 9); q++) {
      const o = ids[q], away = Math.hypot(at[0] - p[3 * o], at[2] - p[3 * o + 2]);
      if (!taken[o] && kind(o) === kind(i) && away <= d) { j = o; d = away; }
    }
    if (j < 0) { put(at, own, i); continue; }
    taken[j] = 1;
    // It grows in height as well: seen at a slant two crowns also stand behind each other.
    const s = radius(j), share = s * s / (r * r + s * s), grown = Math.sqrt(cover(r, s, d) / Math.PI) / r, tall = Math.sqrt(cover(r, s, d) / Math.PI / Math.max(r, s) ** 2);
    put(at.map((v, a) => v + (p[3 * j + a] - v) * share), [own[0] * grown, own[1] * grown, (own[2] + (build[3 * j + 2] - own[2]) * share) * tall], share > .5 ? j : i);
  }
  return out;
}

// All trees, then pairs, fours and eights behind them in one list.
export function crownLevels(list) {
  const levels = [], all = { position: [], build: [], tint: [] };
  for (let k = 0, one = list; k < 4; k++, one = k < 4 ? pairCrowns(one, [0, 14, 24, 40][k]) : one) {
    levels.push({ start: all.position.length / 3, count: one.position.length / 3 });
    for (const name of Object.keys(all)) for (const v of one[name]) all[name].push(v);
  }
  return { ...all, levels };
}

// Which list to draw where a crown of the usual size is that many pixels in radius.
export const crownLevel = (pixels) => pixels < .9 ? 3 : pixels < 1.7 ? 2 : pixels < 2.2 ? 1 : 0;
export const usualCrown = 3.5;
