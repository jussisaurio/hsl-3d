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

// The same lists with neighbours in groups of `each`, and a box for each group. Every
// list begins with a new group, so the last tree of one may stand there several times.
// `groups` says of each whether it has bushes, trees or both (1, 2, 3).
export function crownPlots({ position, build, tint }, levels, each, bush) {
  const out = { position: [], build: [], tint: [] }, from = { position, build, tint }, starts = [], boxes = [], groups = [];
  for (const { start, count } of levels) {
    starts.push({ start: out.position.length / 3, count });
    const isBush = (i) => Math.floor(tint[3 * i + 2]) === bush;
    const order = Float64Array.from({ length: count }, (_, k) => {
      const i = start + k;
      return ((isBush(i) ? 2 ** 24 : 0) + (spread((position[3 * i] >> 2) + 2048) | (spread((position[3 * i + 2] >> 2) + 2048) << 1))) * 2 ** 20 + k;
    }).sort();
    for (let k = 0; k < Math.ceil(count / each) * each; k++) {
      const i = start + order[Math.min(k, count - 1)] % 2 ** 20;
      for (const name in out) for (let a = 0; a < 3; a++) out[name].push(from[name][3 * i + a]);
      if (k % each === 0) { boxes.push(Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity); groups.push(0); }
      groups[groups.length - 1] |= isBush(i) ? 1 : 2;
      // A ball around it, and three metres for the half pixel that a point is wider.
      const o = boxes.length - 6, room = 1.5 * Math.max(Math.hypot(build[3 * i], build[3 * i + 1]), Math.abs(build[3 * i + 2])) + 3;
      for (let a = 0; a < 3; a++) {
        boxes[o + a] = Math.min(boxes[o + a], position[3 * i + a] - room);
        boxes[o + 3 + a] = Math.max(boxes[o + 3 + a], position[3 * i + a] + room);
      }
    }
  }
  return { ...out, levels: starts, boxes: Float32Array.from(boxes), groups };
}

// Which list to draw where a crown of the usual size is that many pixels in radius.
export const crownLevel = (pixels) => pixels < .7 ? 3 : pixels < 1.2 ? 2 : pixels < 2 ? 1 : 0;
export const usualCrown = 3.5;
