// Neighbouring trees as one dot on a phone, where each alone is a few pixels wide.
// A list is { position, build, tint }: place, two turned radii and the height, and
// the colour that carries the kind (floor of blue) and the lamps (floor of green).
const spread = (v) => { let r = 0; for (let i = 0; i < 12; i++) r |= ((v >> i) & 1) << (2 * i); return r; };

// Numbers up to n, along a Z over the plane, so that neighbours follow each other.
export function byPlace(n, x, z) {
  const order = new Float64Array(n);
  for (let i = 0; i < n; i++) order[i] = (spread((x(i) >> 2) + 2048) | (spread((z(i) >> 2) + 2048) << 1)) * 2 ** 20 + i;
  order.sort();
  return Uint32Array.from(order, (v) => v % 2 ** 20);
}

// What two circles cover together.
function cover(r, s, d) {
  const both = Math.PI * (r * r + s * s);
  if (d >= r + s) return both;
  if (d <= Math.abs(r - s)) return Math.PI * Math.max(r, s) ** 2;
  const a = Math.acos((d * d + r * r - s * s) / (2 * d * r)), b = Math.acos((d * d + s * s - r * r) / (2 * d * s));
  return both - (r * r * (a - Math.sin(2 * a) / 2) + s * s * (b - Math.sin(2 * b) / 2));
}

// Pairs of one kind that stand no farther apart than that many metres become one that covers as much.
// Runs for each tile that arrives, over thousands of trees: no object for a tree.
export function pairCrowns({ position: p, build, tint }, apart = 14) {
  const n = p.length / 3, order = new Float64Array(n), ids = new Uint32Array(n), radius = new Float64Array(n), kind = new Float64Array(n);
  // Kind, place along a Z over the plane and number in one: sorts without a function.
  for (let i = 0; i < n; i++) {
    kind[i] = Math.floor(tint[3 * i + 2]);
    radius[i] = Math.hypot(build[3 * i], build[3 * i + 1]);
    order[i] = (kind[i] * 2 ** 24 + (spread((p[3 * i] >> 2) + 2048) | (spread((p[3 * i + 2] >> 2) + 2048) << 1))) * 2 ** 20 + i;
  }
  order.sort();
  for (let k = 0; k < n; k++) ids[k] = order[k] % 2 ** 20;
  const taken = new Uint8Array(n), out = { position: new Float64Array(3 * n), build: new Float64Array(3 * n), tint: new Float64Array(3 * n) };
  let to = 0;
  for (let k = 0; k < n; k++) {
    const i = ids[k], a = 3 * i;
    if (taken[i]) continue;
    // The nearest of the next few.
    let j = -1, d = apart;
    for (let q = k + 1, last = Math.min(n, k + 9); q < last; q++) {
      const o = ids[q];
      if (taken[o] || kind[o] !== kind[i]) continue;
      const away = Math.hypot(p[a] - p[3 * o], p[a + 2] - p[3 * o + 2]);
      if (away <= d) { j = o; d = away; }
    }
    let share = 0, grown = 1, tall = 1;
    const b = j < 0 ? a : 3 * j;
    if (j >= 0) {
      taken[j] = 1;
      // It grows in height as well: seen at a slant two crowns also stand behind each other.
      const r = radius[i], s = radius[j], area = cover(r, s, d) / Math.PI;
      share = s * s / (r * r + s * s);
      grown = Math.sqrt(area) / r;
      tall = Math.sqrt(area / Math.max(r, s) ** 2);
    }
    const from = share > .5 ? b : a;
    for (let c = 0; c < 3; c++) {
      out.position[to + c] = p[a + c] + (p[b + c] - p[a + c]) * share;
      out.tint[to + c] = tint[from + c];
    }
    out.build[to] = build[a] * grown;
    out.build[to + 1] = build[a + 1] * grown;
    out.build[to + 2] = (build[a + 2] + (build[b + 2] - build[a + 2]) * share) * tall;
    to += 3;
  }
  for (const name in out) out[name] = out[name].subarray(0, to);
  return out;
}

// All trees, then pairs, fours and eights behind them in one list.
export function crownLevels(list) {
  const steps = [list];
  for (const apart of [14, 24, 40]) steps.push(pairCrowns(steps.at(-1), apart));
  const levels = [], total = steps.reduce((n, one) => n + one.position.length, 0);
  const all = { position: new Float32Array(total), build: new Float32Array(total), tint: new Float32Array(total), levels };
  let at = 0;
  for (const one of steps) {
    for (const name in one) all[name].set(one[name], at);
    levels.push({ start: at / 3, count: one.position.length / 3 });
    at += one.position.length;
  }
  return all;
}

// The same lists with neighbours in groups of `each`, and a box for each group. Every
// list begins with a new group, so the last tree of one may stand there several times.
// `groups` says of each whether it has bushes, trees or both (1, 2, 3).
export function crownPlots({ position, build, tint }, levels, each, bush) {
  const total = levels.reduce((sum, { count }) => sum + Math.ceil(count / each), 0), size = 3 * each * total;
  const out = { position: new Float32Array(size), build: new Float32Array(size), tint: new Float32Array(size) };
  const starts = [], boxes = new Float32Array(6 * total), groups = new Uint8Array(total);
  let group = 0;
  for (const { start, count } of levels) {
    starts.push({ start: group * each, count });
    const order = new Float64Array(count);
    for (let k = 0; k < count; k++) {
      const a = 3 * (start + k);
      order[k] = ((Math.floor(tint[a + 2]) === bush ? 2 ** 24 : 0) + (spread((position[a] >> 2) + 2048) | (spread((position[a + 2] >> 2) + 2048) << 1))) * 2 ** 20 + k;
    }
    order.sort();
    for (let first = 0; first < count; first += each, group++) {
      const o = 6 * group;
      boxes.fill(Infinity, o, o + 3);
      boxes.fill(-Infinity, o + 3, o + 6);
      for (let k = 0; k < each; k++) {
        const a = 3 * (start + order[Math.min(first + k, count - 1)] % 2 ** 20), to = 3 * (group * each + k);
        // A ball around it, and three metres for the half pixel that a point is wider.
        const room = 1.5 * Math.max(Math.hypot(build[a], build[a + 1]), Math.abs(build[a + 2])) + 3;
        groups[group] |= Math.floor(tint[a + 2]) === bush ? 1 : 2;
        for (let c = 0; c < 3; c++) {
          out.position[to + c] = position[a + c];
          out.build[to + c] = build[a + c];
          out.tint[to + c] = tint[a + c];
          boxes[o + c] = Math.min(boxes[o + c], position[a + c] - room);
          boxes[o + 3 + c] = Math.max(boxes[o + 3 + c], position[a + c] + room);
        }
      }
    }
  }
  return { ...out, levels: starts, boxes, groups };
}

// Which list to draw where a crown of the usual size is that many pixels in radius.
export const crownLevel = (pixels) => pixels < .7 ? 3 : pixels < 1.2 ? 2 : pixels < 2 ? 1 : 0;
export const usualCrown = 3.5;
