import { find } from "./deep-ways.js";

// The routes that people take through a station of domain/metro-stations.js, found on its
// floors: from every door down to the platform, up again, and between the stairs and the
// places where one waits. tools/station.js bakes them, the crowd (simulation/way-folk.js) and
// the tests walk them. `stones` lets them take stone steps too, on which the crowd of
// way-folk.js cannot go yet.
const cell = 0.25, room = 0.32, eye = 1.68, outside = 3.5;
const round = (v) => Math.round(v * 100) / 100, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ring = Array.from({ length: 8 }, (_, i) => [room * Math.cos(i * Math.PI / 4), room * Math.sin(i * Math.PI / 4)]);

export function routesOf(way, plan, hall, stones = false) {
  // The floor at a place for somebody who stands at the height y, or nothing.
  function floorAt([u, w], y) {
    const [x, z] = plan.toWorld(u, w), at = find(way, plan, x, z, y + eye), deck = hall.floor(x, z, y + eye);
    if (at?.carry && (at.u - at.carry.from) * (at.u - at.carry.to) < 0) return;
    const floor = Math.max(at?.floor ?? -Infinity, deck);
    return Math.abs(floor - y) < 0.2 ? floor : undefined;
  }
  const clear = (p, y) => ring.every(([a, b]) => floorAt([p[0] + a, p[1] + b], y) !== undefined);
  // The same for the cells of one grid over all of it, which every search asks again.
  const known = new Map(), spot = (i, j) => [i * cell, j * cell];
  function cellAt(i, j, y) {
    const name = `${i},${j},${Math.round(y * 10)}`;
    let one = known.get(name);
    if (!one) { const floor = floorAt(spot(i, j), y); known.set(name, one = { floor, free: floor !== undefined && clear(spot(i, j), floor) }); }
    return one;
  }
  // The shortest way over one floor from a to b that keeps off the walls.
  function walk(a, b, y) {
    const seen = new Map(), key = (i, j) => i + "," + j, open = [[]], put = (d, node) => { const n = Math.floor(d * 8); (open[n] ??= []).push(node); };
    const about = (p) => ({ i: Math.round(p[0] / cell), j: Math.round(p[1] / cell) }), goal = about(b), left = (i, j) => cell * Math.hypot(goal.i - i, goal.j - j), first = about(a);
    put(left(first.i, first.j), { ...first, d: 0, y });
    for (let n = 0; n < open.length; n++) for (const node of open[n] ?? []) {
      const { i, j, d } = node, name = key(i, j);
      if (seen.has(name)) continue;
      seen.set(name, node);
      if (i === goal.i && j === goal.j) return pull(node, a, b, y);
      for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        if (seen.has(key(i + p, j + q))) continue;
        const { floor, free } = cellAt(i + p, j + q, node.y);
        if (floor === undefined) continue;
        const far = d + cell * Math.hypot(p, q) * (free ? 1 : 4);
        put(far + left(i + p, j + q), { i: i + p, j: j + q, d: far, y: floor, from: node });
      }
    }
    // Pulled tight: only its corners are left.
    function pull(node, first, last, start) {
      const path = [];
      for (let at = node; at; at = at.from) path.unshift({ p: spot(at.i, at.j), y: at.y });
      path[0] = { p: first, y: start }; path[path.length - 1] = { p: last, y: node.y };
      for (const one of path) one.free = clear(one.p, one.y);
      const straight = (m, n, everywhere) => {
        const [s, t] = [path[m], path[n]], steps = Math.ceil(far(s.p, t.p) / 0.12);
        let h = s.y;
        for (let k = 1; k < steps; k++) {
          const q = [0, 1].map((v) => s.p[v] + (t.p[v] - s.p[v]) * k / steps);
          h = floorAt(q, h);
          if (h === undefined) return false;
          const near = !everywhere && (!s.free && far(q, s.p) < 1 || !t.free && far(q, t.p) < 1);
          if (!near && !clear(q, h)) return false;
        }
        return true;
      };
      const corners = [0];
      for (let m = 0; m < path.length - 1;) {
        // As far as it goes straight: twice as far each time, then half way back.
        let near = m + 1, off = path.length;
        for (let n = m + 2; n < off; n = Math.min(m + 2 * (n - m), off - 1)) { if (!straight(m, n)) { off = n; break; } near = n; if (n === off - 1) break; }
        while (off - near > 1) { const n = (near + off) >> 1; if (n < path.length && straight(m, n)) near = n; else off = n; }
        corners.push(near); m = near;
      }
      // The third number says that there is room on all sides, there and up to both neighbours.
      return { length: node.d, line: corners.map((m, k) => [...path[m].p.map(round), ...(path[m].free && k && k < corners.length - 1 && straight(corners[k - 1], m, true) && straight(m, corners[k + 1], true) ? [1] : [])]) };
    }
  }
  const flights = way.flights.flatMap((list, group) => list.map((f, index) => ({ f, group, index, k: group ? -1 : 1 })));
  const nodes = [
    ...way.doors.map((door) => ({ door: door.name, p: door.at(0, 1.4), y: door.street })),
    ...way.mouths.map(({ k, front, middle }, i) => ({ mouth: i, p: [front - 1.6 * k, middle], y: way.platform })),
  ];
  const paths = new Map(), between = (a, b) => { const name = [...a.p, ...b.p, a.y].join(); if (!paths.has(name)) paths.set(name, Math.abs(a.y - b.y) < 0.1 ? walk(a.p, b.p, a.y) : undefined); return paths.get(name); };
  // From one node to another, with one of the lanes of every flight: the `turn`th that
  // runs that way.
  function route(from, to, turn) {
    const lanes = flights.flatMap(({ f, group, index, k }) => [1, -1].flatMap((sense) => {
      const own = f.lanes.filter(({ way }) => way === sense || stones && !way), lane = own[turn % own.length];
      if (!lane) return [];
      const top = [k * (f.from + 1), k * lane.w], foot = [k * (f.to - 1), k * lane.w], a = { p: top, y: f.high }, b = { p: foot, y: f.low };
      return [{ ride: [group, index], w: lane.w, sense, ends: [k * (f.from + 0.1), k * (f.to - 0.1)].map((u) => [u, k * lane.w]), in: sense > 0 ? a : b, out: sense > 0 ? b : a, long: 0.7 * (f.from - f.to) }];
    }));
    const best = new Map([[from, { d: 0, legs: [] }]]), done = new Set();
    for (;;) {
      const [at, { d, legs }] = [...best].filter(([one]) => !done.has(one)).sort((a, b) => a[1].d - b[1].d)[0] ?? [];
      if (!at) return;
      if (at === to) return { long: d, legs };
      done.add(at);
      const here = at.out ?? at;
      for (const next of [...lanes, to]) {
        if (done.has(next)) continue;
        const path = between(here, next.in ?? next);
        if (!path) continue;
        const total = d + path.length + (next.long ?? 0);
        if (total >= (best.get(next)?.d ?? Infinity)) continue;
        // On to the first step, and off the last one.
        const line = [...(at.ride ? [at.ends[at.sense > 0 ? 1 : 0].map(round)] : []), ...path.line, ...(next.ride ? [next.ends[next.sense > 0 ? 0 : 1].map(round)] : [])];
        best.set(next, { d: total, legs: [...legs, { y: here.y, walk: line }, ...(next.ride ? [{ ride: next.ride, w: next.w, way: next.sense }] : [])] });
      }
    }
  }
  const choices = Math.max(1, ...flights.map(({ f }) => Math.max(...[1, -1].map((sense) => f.lanes.filter(({ way }) => way === sense || stones && !way).length))));
  // Through the door too, and a few steps out on the pavement.
  const front = (name) => way.doors.find((door) => door.name === name), steps = (door, sense) => [door.at(0.5 * sense, -0.9), door.at(0.5 * sense, 0.9)].map((p) => p.map(round));
  const doors = nodes.filter(({ door }) => door), mouths = nodes.filter(({ mouth }) => mouth !== undefined), down = [], up = [], told = new Set();
  for (let turn = 0; turn < choices; turn++) for (const at of doors) for (const foot of mouths) {
    const door = front(at.door);
    for (const [list, a, b] of [[down, at, foot], [up, foot, at]]) {
      const found = route(a, b, turn);
      if (!found) continue;
      const { legs } = found, last = legs.at(-1);
      if (list === down) legs[0] = { ...legs[0], walk: [...steps(door, 1), ...legs[0].walk.slice(1)] };
      else legs[legs.length - 1] = { ...last, walk: [...last.walk.slice(0, -1), ...steps(door, -1).reverse()] };
      const name = JSON.stringify([list === down, legs]);
      if (!told.has(name)) { told.add(name); list.push({ door: at.door, mouth: foot.mouth, legs }); }
    }
  }
  // Where one waits: along every edge of the platform.
  const { west, east } = plan.ends, spots = [];
  for (let u = west + 5; u <= east - 5; u += 7) for (const [k, { edge, inward }] of plan.boards.entries()) for (const deep of [1.3, 2.2]) {
    const p = [round(u + (k ? 2.6 : 0) + deep), round(edge(u) + inward * deep)];
    if (!clear(p, way.platform)) continue;
    const lines = mouths.map(({ p: foot, y }) => walk(foot, p, y)?.line);
    if (lines.every(Boolean)) spots.push({ at: p, turn: inward > 0 ? round(Math.PI) : 0, lines });
  }
  return { down, up, spots };
}
// One of these routes as a line for the feet, from the street before the door or back to it.
export function lineOf({ door, legs }, way, sense) {
  const own = way.doors.find(({ name }) => name === door), street = own.at(0, -outside);
  const line = legs.flatMap(({ walk }) => walk ?? []).map(([u, w]) => [u, w]);
  return sense > 0 ? [street, ...line] : [...line, street];
}
