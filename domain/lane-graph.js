// The lanes of mapped streets as a graph, and closed tours of cars through it.
// Metres, +X east and +Z south, so the right of a driver heading (dx, dz) is
// (-dz, dx). Used by bake-traffic.js only.
export const laneWidth = (kind) => (kind > 3 ? 3.5 : 3.2);
const straight = 0.77; // cosine up to which a street carries on
const uTurn = -0.94;

// Lateral places of the lanes of one direction, from left to right. OSM draws
// a one-way street along its middle unless `place` names a lane.
export function laneOffsets({ lanes: [there, back], one, place, class: kind }, forward) {
  const w = laneWidth(kind), n = forward ? there : back;
  if (one) {
    const [, side, k] = place?.match(/^(left|right|middle)_of:(\d)$/) ?? [];
    const line = side ? (+k - (side === "left" ? 1 : side === "right" ? 0 : 0.5)) * w : (n * w) / 2;
    return Array.from({ length: n }, (_, i) => (i + 0.5) * w - line);
  }
  // A two-way street has its line in the middle of all lanes.
  const shift = ((there - back) * w) / 2 * (forward ? 1 : -1);
  return Array.from({ length: n }, (_, i) => (i + 0.5) * w - shift);
}

const direction = (p, q) => {
  const x = q[0] - p[0], z = q[1] - p[1], d = Math.hypot(x, z) || 1;
  return [x / d, z / d];
};
export function alongLine(points) {
  let d = 0;
  return points.map((p, i) => (d += i ? Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0));
}

// Directed edges between junctions. Interior nodes that only bend stay inside,
// `marks` such as traffic lights end an edge.
export function streetEdges(streets, marks = []) {
  const uses = new Map(marks.map((n) => [n, 2]));
  for (const { nodes } of streets)
    nodes.forEach((n, i) => uses.set(n, (uses.get(n) ?? 0) + (i && i < nodes.length - 1 ? 1 : 2)));
  const edges = [];
  for (const street of streets) {
    const { nodes, xz } = street;
    let from = 0;
    for (let i = 1; i < nodes.length; i++) {
      if (i < nodes.length - 1 && uses.get(nodes[i]) < 2) continue;
      const points = [];
      for (let k = from; k <= i; k++) {
        const p = [xz[2 * k] / 10, xz[2 * k + 1] / 10], last = points.at(-1);
        if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > 0.3) points.push(p);
      }
      if (points.length > 1) {
        const add = (forward) => {
          const offsets = laneOffsets(street, forward);
          if (!offsets.length) return;
          const line = forward ? points : points.toReversed();
          const at = forward ? [nodes[from], nodes[i]] : [nodes[i], nodes[from]];
          const last = forward ? i === nodes.length - 1 : from === 0;
          const turns = last ? street.turns?.[forward ? 0 : 1] : "", cars = street.cars?.[forward ? 0 : 1];
          edges.push({
            id: edges.length, street, kind: street.class, from: at[0], to: at[1], points: line, offsets,
            length: alongLine(line).at(-1), turns: turns ? turns.split("|") : null,
            open: offsets.map((_, k) => cars?.[k] !== "0"),
            head: direction(line[0], line[1]), tail: direction(line.at(-2), line.at(-1)), twin: null,
          });
          return edges.at(-1);
        };
        const a = add(true), b = street.one ? null : add(false);
        if (a && b) { a.twin = b; b.twin = a; }
      }
      from = i;
    }
  }
  return edges;
}

const wants = (mark, way) =>
  !mark || mark === "none" || mark.split(";").some((m) =>
    way === "ahead" ? /through|merge|slight/.test(m) : way === "left" ? /left/.test(m) && !/merge/.test(m) : /right/.test(m) && !/merge/.test(m));

// From which lanes of `a` a driver gets to which lanes of `b`, with the
// metres of detour that each choice is worth.
export function laneLinks(a, b) {
  if (a.twin === b) return [];
  const dot = a.tail[0] * b.head[0] + a.tail[1] * b.head[1], cross = a.tail[0] * b.head[1] - a.tail[1] * b.head[0];
  if (dot < uTurn) return [];
  const way = dot > straight ? "ahead" : cross > 0 ? "right" : "left";
  const from = a.offsets.map((_, i) => i).filter((i) => a.open[i]), to = b.offsets.map((_, i) => i).filter((i) => b.open[i]);
  if (!from.length || !to.length) return [];
  const out = [];
  if (way === "ahead") {
    const marked = a.turns?.length === a.offsets.length ? from.filter((i) => wants(a.turns[i], way)) : from;
    for (const i of marked.length ? marked : from)
      for (const j of to) {
        const aside = Math.abs(a.offsets[i] - b.offsets[j]);
        const least = Math.min(...to.map((k) => Math.abs(a.offsets[i] - b.offsets[k])));
        // The lane ahead, or one beside it where there is length to change.
        if (aside > least + 0.1 && (aside > 4.2 || Math.min(a.length, b.length) < (aside < 2.6 ? 9 : 14))) continue;
        out.push([i, j, aside > least + 0.1 ? 60 : 0]);
      }
    return out;
  }
  const marked = a.turns?.length === a.offsets.length ? from.filter((i) => a.turns[i] && wants(a.turns[i], way)) : [];
  const lanes = marked.length ? marked : [way === "right" ? from.at(-1) : from[0]];
  lanes.forEach((i, k) => {
    const j = way === "right" ? to.at(k - lanes.length) ?? to[0] : to[Math.min(k, to.length - 1)];
    out.push([i, j, way === "right" ? 40 : 70]);
  });
  return out;
}

class Heap {
  items = [];
  push(cost, value) {
    const h = this.items;
    let i = h.length;
    h.push([cost, value]);
    while (i) {
      const up = (i - 1) >> 1;
      if (h[up][0] <= cost) break;
      h[i] = h[up];
      i = up;
    }
    h[i] = [cost, value];
  }
  pop() {
    const h = this.items, top = h[0], last = h.pop();
    if (h.length) {
      let i = 0;
      for (;;) {
        let k = 2 * i + 1;
        if (k >= h.length) break;
        if (k + 1 < h.length && h[k + 1][0] < h[k][0]) k++;
        if (h[k][0] >= last[0]) break;
        h[i] = h[k];
        i = k;
      }
      h[i] = last;
    }
    return top;
  }
}

export const linkName = (a, b) => `${a.edge.id}:${a.lane}>${b.edge.id}:${b.lane}`;

// The lanes that can be driven, each with the lanes that follow it.
export function laneStates(edges, { usable = () => true, barred = new Set() } = {}) {
  const outOf = new Map();
  for (const e of edges) {
    if (!usable(e)) continue;
    if (!outOf.has(e.from)) outOf.set(e.from, []);
    outOf.get(e.from).push(e);
  }
  const states = [], stateOf = new Map();
  for (const e of edges)
    if (usable(e)) e.offsets.forEach((_, i) => {
      if (!e.open[i]) return;
      stateOf.set(e.id * 16 + i, states.length);
      states.push({ edge: e, lane: i, next: [], shared: 0 });
    });
  for (const s of states)
    for (const b of outOf.get(s.edge.to) ?? [])
      for (const [i, j, extra] of laneLinks(s.edge, b))
        if (i === s.lane && !barred.has(linkName(s, { edge: b, lane: j }))) s.next.push([stateOf.get(b.id * 16 + j), extra]);
  return states;
}

// The way from a lane out and back to it, as states. `dear(from, to)` gives the
// metres of detour that are better than this turn.
export function wayHome(states, start, dear = () => 0, limit = 40000) {
  const cost = new Map(), before = new Map(), heap = new Heap();
  heap.push(0, start);
  while (heap.items.length) {
    const [c, s] = heap.pop();
    if (c > (cost.get(s) ?? 0)) continue;
    if (s === start && c) {
      const way = [];
      for (let k = before.get(start); k !== start; k = before.get(k)) way.push(states[k]);
      return [...way, states[start]].reverse();
    }
    for (const [n, extra] of states[s].next) {
      const d = c + extra + states[n].edge.length + dear(states[s], states[n]);
      if (d >= (cost.get(n) ?? limit)) continue;
      cost.set(n, d);
      before.set(n, s);
      heap.push(d, n);
    }
  }
}

// Closed tours that together use every lane that lies on one. No car has to
// begin or end in a street. `usable(edge)` leaves out what cannot be driven.
export function laneTours(edges, { usable = () => true, barred = new Set(), reach = 700, longest = 9000, busy = () => false } = {}) {
  const states = laneStates(edges, { usable, barred });
  // Cars park along small streets, which leaves one lane for one direction.
  const closed = new Uint8Array(edges.length);
  const single = (e) => e.kind === 0 && e.twin;
  const cost = new Float64Array(states.length), before = new Int32Array(states.length);
  let spread = true;
  const price = ({ edge, shared }) => edge.length * (edge.shares ? 3 : edge.kind ? 1 : 2.2) * (!shared ? 1 : spread ? 2.5 + shared : 1 + shared / 3);
  function search(start, goal, limit) {
    cost.fill(Infinity);
    before.fill(-1);
    const heap = new Heap();
    for (const [n, extra] of states[start].next) {
      if (closed[states[n].edge.id]) continue;
      const c = extra + price(states[n]);
      if (c < cost[n]) { cost[n] = c; before[n] = start; heap.push(c, n); }
    }
    while (heap.items.length) {
      const [c, s] = heap.pop();
      if (c > cost[s]) continue;
      if (c > limit) return -1;
      if (goal(s, c)) return s;
      for (const [n, extra] of states[s].next) {
        if (closed[states[n].edge.id]) continue;
        const d = c + extra + price(states[n]);
        if (d < cost[n]) { cost[n] = d; before[n] = s; heap.push(d, n); }
      }
    }
    return -1;
  }
  const trace = (start, goal) => {
    const path = [goal];
    let s = goal;
    do path.push((s = before[s])); while (s !== start);
    return path.reverse();
  };
  const order = states.map((_, i) => i).sort((p, q) =>
    states[q].edge.kind - states[p].edge.kind || states[q].edge.length - states[p].edge.length || p - q);
  const tours = [];
  for (const start of order) {
    const { edge, shared } = states[start];
    if (shared || closed[edge.id]) continue;
    const [x, z] = edge.points[0];
    const away = (s) => Math.hypot(states[s].edge.points[0][0] - x, states[s].edge.points[0][1] - z);
    // Out to a lane that nobody uses yet, and home again.
    const own = closed[edge.twin?.id ?? -1];
    if (single(edge)) closed[edge.twin.id] = 1;
    let tour;
    const turn = search(start, (s) => !states[s].shared && states[s].edge.kind >= Math.min(1, edge.kind) && away(s) > reach, longest);
    if (turn >= 0) {
      const there = trace(start, turn);
      if (search(turn, (s) => s === start, longest * 1.5) >= 0) tour = [...there.slice(0, -1), ...trace(turn, start).slice(0, -1)];
    }
    if (!tour && search(start, (s) => s === start, longest) >= 0) tour = trace(start, start).slice(0, -1);
    // Both ways along a small street within one tour would meet head on.
    const used = tour && new Set(tour.map((s) => states[s].edge.id));
    const length = tour?.reduce((sum, s) => sum + states[s].edge.length, 0);
    if (!tour || length < 400 || tour.some((s) => single(states[s].edge) && used.has(states[s].edge.twin.id))) {
      if (single(edge)) closed[edge.twin.id] = own ?? 0;
      continue;
    }
    for (const s of tour) {
      states[s].shared++;
      if (single(states[s].edge)) closed[states[s].edge.twin.id] = 1;
    }
    tours.push(tour.map((s) => states[s]));
  }
  // Cars of a closed tour gather at its slowest light. A light that should have
  // a queue in every lane gets a tour of its own through each of them. The
  // shortest way home is the same crowded one for all, so avoid full lanes a little.
  spread = false;
  states.forEach((state, start) => {
    if (!busy(state) || closed[state.edge.id] || search(start, (s) => s === start, longest * 3) < 0) return;
    const tour = trace(start, start).slice(0, -1);
    for (const s of tour) states[s].shared++;
    tours.push(Object.assign(tour.map((s) => states[s]), { busy: true }));
  });
  return { tours, states };
}
