import { alongLine } from "./lane-graph.js";
// The line that a car drives through a tour of lanes. Used by bake-traffic.js.
const cornerRadius = 7;
const cross = (a, b) => a[0] * b[1] - a[1] * b[0], dot = (a, b) => a[0] * b[0] + a[1] * b[1];

// A line beside the mapped one, `by` metres to the right.
export function beside(points, by) {
  return points.map((p, i) => {
    const a = points[Math.max(0, i - 1)], b = points[Math.max(1, i)], c = points[Math.min(points.length - 1, i + 1)];
    const u = [b[0] - a[0], b[1] - a[1]], v = i < points.length - 1 ? [c[0] - p[0], c[1] - p[1]] : u;
    const m = Math.hypot(...u), n = Math.hypot(...v);
    const x = u[0] / m + v[0] / n, z = u[1] / m + v[1] / n, l = Math.max(1.2, (x * x + z * z) / 2);
    return [p[0] - (z / l) * by, p[1] + (x / l) * by];
  });
}

function cut(points, from, until) {
  const at = alongLine(points), out = [];
  const place = (d) => {
    let i = 1;
    while (i < at.length - 1 && at[i] < d) i++;
    const f = (d - at[i - 1]) / (at[i] - at[i - 1]);
    return [0, 1].map((k) => points[i - 1][k] + (points[i][k] - points[i - 1][k]) * f);
  };
  out.push(place(from));
  points.forEach((p, i) => at[i] > from + 0.4 && at[i] < until - 0.4 && out.push(p));
  out.push(place(until));
  return out;
}
const heading = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
const apart = (line) => line.filter((p, i) => { const q = line.at(i - 1); return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.2; });

// How much of the lanes before and after a junction the curve between them takes.
function room(a, b) {
  const p = a.at(-1), q = b[0], u = heading(a.at(-2), p), v = heading(q, b[1]);
  const gap = [q[0] - p[0], q[1] - p[1]], sin = cross(u, v), cos = dot(u, v);
  if (cos > 0.9) {
    // Straight on. Half the length of a lane change on either side.
    const half = Math.min(18, 1.5 + 5 * Math.abs(cross(u, gap)));
    return [half - Math.min(0, dot(gap, u)), half];
  }
  if (cos < -0.8) {
    // Round the end of a median. Begin and end the turn side by side.
    const ahead = dot(gap, u);
    return [2 + Math.max(0, -ahead), 2 + Math.max(0, ahead)];
  }
  const reach = cornerRadius * Math.tan(Math.acos(cos) / 2);
  return [reach - cross(gap, v) / sin, reach + cross(gap, u) / sin];
}

export function tourLine(tour, posts = [], offsetOf = ({ edge, lane }) => edge.offsets[lane]) {
  const lanes = tour.map((s) => beside(s.edge.points, offsetOf(s)));
  const lengths = lanes.map((l) => alongLine(l).at(-1));
  // A piece that is shorter than the curves at its ends is no piece to drive
  // along: one curve joins the lanes before and after it.
  let used = lanes.map((_, i) => i);
  const rooms = () => used.map((i, k) => room(lanes[i], lanes[used[(k + 1) % used.length]]));
  let need = rooms();
  while (used.length > 3) {
    let worst = -1, most = 1;
    used.forEach((i, k) => {
      const over = (Math.max(0.5, need.at(k - 1)[1]) + Math.max(0.5, need[k][0])) / lengths[i];
      if (lengths[i] < 30 && over > most) { most = over; worst = k; }
    });
    if (worst < 0) break;
    used = used.filter((_, k) => k !== worst);
    need = rooms();
  }
  const cuts = need.map(([end, start], k) => {
    const own = lengths[used[k]], next = lengths[used[(k + 1) % used.length]];
    return [Math.max(0.5, Math.min(end, own * 0.48)), Math.max(0.5, Math.min(start, next * 0.48))];
  });
  const line = [], starts = [], marks = [], ends = [];
  let length = 0;
  const add = (p) => {
    const last = line.at(-1), d = last ? Math.hypot(p[0] - last[0], p[1] - last[1]) : 0;
    if (last && d < 0.25) return;
    length += d;
    line.push(p);
  };
  used.forEach((i, k) => {
    const before = cuts.at(k - 1)[1], after = cuts[k][0], follows = used[(k + 1) % used.length];
    const body = cut(lanes[i], before, lengths[i] - after);
    add(body[0]);
    starts.push(length);
    marks.push(body[0]);
    ends.push(before);
    body.slice(1).forEach(add);
    const far = cut(lanes[follows], cuts[k][1], lengths[follows] - 0.1);
    const p = body.at(-1), q = far[0];
    bezier(p, heading(body.at(-2), p), q, heading(q, far[1]), 1.6, add);
  });
  const out = smooth(line, starts.map((d, i) => ({ d, p: marks[i] })), posts);
  // Where along the tour the mapped start of each lane would be.
  const own = new Map(used.map((i, k) => [i, out.starts[k] - ends[k]]));
  // A piece left out begins where the one before it ends.
  let last = own.get(used[0]) ?? 0;
  const all = lanes.map((_, i) => (last = own.get(i) ?? last + (i ? lengths[i - 1] : 0)));
  return { ...out, starts: all };
}

const bezier = (p, u, q, v, step, add) => {
  const d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(2, Math.ceil(d / step));
  for (let k = 1; k <= n; k++) {
    const t = k / n, s = 1 - t, h = (dot(u, v) < 0 ? 0.4 - 0.26 * dot(u, v) : 0.4) * d;
    add([0, 1].map((c) => s * s * s * p[c] + 3 * s * s * t * (p[c] + u[c] * h) + 3 * s * t * t * (q[c] - v[c] * h) + t * t * t * q[c]));
  }
};
const loopLength = (line) => alongLine([...line, line[0]]).at(-1);
function hookAt(line, from = 0) {
  const n = line.length;
  for (let k = 0; k < n; k++) {
    const i = (from + k) % n, p = line.at(i - 1), q = line[i], r = line[(i + 1) % n];
    const u = [q[0] - p[0], q[1] - p[1]], v = [r[0] - q[0], r[1] - q[1]];
    if (dot(u, v) < 0.8 * Math.hypot(...u) * Math.hypot(...v)) return i;
  }
  return -1;
}
// Where pieces of a few metres meet, the curves between them can leave a hook.
// One curve then replaces the stretch around it, a longer one if it has to.
function smooth(line, marks, posts) {
  line = apart(line);
  const whole = line, enough = loopLength(line) * 0.93 - 15;
  for (let round = 0; round < 800; round++) {
    const hook = hookAt(line);
    if (hook < 0) break;
    // Turn the loop so that the hook lies in the middle of the list.
    const n = line.length, by = (hook - (n >> 1) + n) % n;
    const open = [...line.slice(by), ...line.slice(0, by)], at = alongLine(open), mid = at[n >> 1];
    let best;
    for (const reach of [5, 8, 12, 17, 24]) {
      const a = at.findLastIndex((d) => d <= mid - reach), b = at.findIndex((d) => d >= mid + reach);
      if (a < 1 || b < 0 || b > n - 2) break;
      const bridge = [];
      bezier(open[a], heading(open[a - 1], open[a]), open[b], heading(open[b], open[b + 1]), 1.6, (p) => bridge.push(p));
      best = [...open.slice(0, a + 1), ...bridge.slice(0, -1), ...open.slice(b)];
      const near = best.slice(a - 1, a + bridge.length + 2);
      let clean = true;
      for (let i = 1; i < near.length - 1; i++) {
        const u = heading(near[i - 1], near[i]), v = heading(near[i], near[i + 1]);
        clean &&= dot(u, v) >= 0.8;
      }
      if (clean) break;
    }
    if (!best) break;
    line = apart(best);
    // A hook that no curve can mend would eat the tour. Leave it in place, for
    // whoever drives the tour to find.
    if (loopLength(line) < enough) {
      line = whole;
      break;
    }
  }
  line = relax(line, posts);
  // Find the start of every lane again, in order along the tour.
  const n = line.length, length = loopLength(line);
  const first = line.reduce((k, p, i) => Math.hypot(p[0] - marks[0].p[0], p[1] - marks[0].p[1]) < Math.hypot(line[k][0] - marks[0].p[0], line[k][1] - marks[0].p[1]) ? i : k, 0);
  line = [...line.slice(first), ...line.slice(0, first)];
  const along = alongLine(line);
  let k = 0;
  const starts = marks.map(({ d, p }) => {
    let best = k, least = Infinity;
    for (let i = k; i < n && along[i] < d - marks[0].d + 60; i++) {
      const away = Math.hypot(line[i][0] - p[0], line[i][1] - p[1]);
      if (away < least) { least = away; best = i; }
    }
    k = best;
    return along[best];
  });
  return { line, starts, length };
}

// A driver takes a tight corner a little wider. Pull the line straight around
// every place that is tighter than a car can turn, and nowhere else.
const step = 1.5, tightest = 6;
// Drivers steer around a post that stands close to their lane.
const postRoom = 1.9, sway = 14;
function giveRoom(points, posts) {
  const n = points.length, by = new Map();
  for (const [x, z] of posts) {
    let least = postRoom, at = -1;
    points.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - z); if (d < least) { least = d; at = i; } });
    if (at < 0) continue;
    const u = heading(points.at(at - 1), points[(at + 1) % n]);
    const side = Math.sign((points[at][0] - x) * -u[1] + (points[at][1] - z) * u[0]) || 1;
    for (let j = -Math.ceil(sway / step); j <= sway / step; j++) {
      const k = (at + j + n) % n, share = Math.cos((Math.min(1, Math.abs(j * step) / sway) * Math.PI) / 2) ** 2;
      const move = side * (postRoom - least) * share;
      if (Math.abs(move) > Math.abs(by.get(k) ?? 0)) by.set(k, move);
    }
  }
  return by.size ? points.map((p, i) => {
    const move = by.get(i);
    if (!move) return p;
    const u = heading(points.at(i - 1), points[(i + 1) % n]);
    return [p[0] - u[1] * move, p[1] + u[0] * move];
  }) : points;
}
function relax(line, posts) {
  const at = alongLine([...line, line[0]]), length = at.at(-1), n = Math.round(length / step);
  const ring = [...line, line[0]];
  let points = [], i = 1;
  for (let k = 0; k < n; k++) {
    const d = (k * length) / n;
    while (at[i] < d) i++;
    const f = (d - at[i - 1]) / (at[i] - at[i - 1]);
    points.push([0, 1].map((c) => ring[i - 1][c] + (ring[i][c] - ring[i - 1][c]) * f));
  }
  points = giveRoom(points, posts);
  const get = (k) => points[((k % n) + n) % n];
  for (let round = 0; round < 120; round++) {
    const soft = new Set();
    for (let k = 0; k < n; k++) {
      // The bend over a wheelbase, as the app will drive it.
      const u = heading(get(k - 2), get(k)), v = heading(get(k), get(k + 2)), d = Math.hypot(get(k + 1)[0] - get(k - 1)[0], get(k + 1)[1] - get(k - 1)[1]);
      if (Math.abs(Math.atan2(cross(u, v), dot(u, v))) > (2 * step) / tightest || d < step)
        for (let j = -6; j <= 6; j++) soft.add((((k + j) % n) + n) % n);
    }
    if (!soft.size) break;
    const next = points.slice();
    for (const k of soft) {
      const p = get(k), a = get(k - 1), b = get(k + 1);
      next[k] = [0, 1].map((c) => p[c] + 0.5 * ((a[c] + b[c]) / 2 - p[c]));
    }
    points = next;
  }
  return points;
}

// The fewest points that keep the line within `most` metres.
export function thin(line, most = 0.05) {
  const keep = new Uint8Array(line.length), open = [[0, line.length - 1]];
  keep[0] = keep[line.length - 1] = 1;
  while (open.length) {
    const [a, b] = open.pop(), [x, z] = line[a], dx = line[b][0] - x, dz = line[b][1] - z, d = Math.hypot(dx, dz);
    let far = most, at = -1;
    for (let i = a + 1; i < b; i++) {
      const u = line[i][0] - x, v = line[i][1] - z;
      const away = d < 1 ? Math.hypot(u, v) : Math.abs(u * dz - v * dx) / d;
      if (away > far) { far = away; at = i; }
    }
    if (at < 0) continue;
    keep[at] = 1;
    open.push([a, at], [at, b]);
  }
  return line.filter((_, i) => keep[i]);
}
