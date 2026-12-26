import { arm, armCeiling, armFloor, armShops, behindDoors, belts, ceiling as top, coveredCeiling, exitA, exitB, exitCity, passages, shops } from "../domain/station-tunnel.js";
import { climb, covered, doorHeight, openStairs } from "../domain/open-stairs.js";
import { hall, levels } from "../domain/metro-way.js";
import { light, pack, planes, sheet } from "../indoor-sheets.js";
import { finish, stairKit } from "../metro-way-meshes.js";

// The passages round the compass level with the fronts of the shops and the two short
// escalators at the western end, as triangles, in the metres of domain/station-tunnel.js.
const { floor, wall, ceiling, steel, dark, glass, edge, tread, stone, brown, guard, column } = finish;
const texel = { [finish.lamp]: 1e9, [glass]: 1e9, [edge]: 0.5, [finish.rubber]: 0.6, [floor]: 0.35, [ceiling]: 0.5, [wall]: 0.3 };
// Rows of the picture with the signs, before those with the names of the shops.
const cityRow = 3, openRow = 4, signRows = 7;
const round = ([x, y, z]) => [-x, y, -z];

export function tunnelMeshes() {
  const solid = sheet(texel, 0.25), clear = sheet(texel), lamps = [], signs = [], treads = [], { quad } = solid;
  const { up, down, north, south, east, west, box } = planes(quad), { wallOf, tube, bar } = stairKit(solid, [], lamps);
  const back = { charts: solid.charts, quad: (a, b, c, d, id) => quad(round(a), round(b), round(c), round(d), id), strip: (rows, id) => solid.strip(rows.map((row) => row.map(([p, n]) => [round(p), round(n)])), id) };
  const y = levels.deck, lower = levels.compass, { north: N, corner, west: W, south: S } = passages, door = y + 2.4;

  for (const [a, b, n, s] of Object.values(passages)) { up(a, b, n, s, y, floor); down(a, b, n, s, top, ceiling); }
  const fronts = (look) => shops.filter((shop) => shop.look === look && shop.floor === y).map(({ u, half, height }) => [u - half, u + half, y + height]);
  // Exit A opens in the northern wall.
  const { open: [mid, half], foot } = exitA.wells[0], way = [mid - half, mid + half, door];
  wallOf(south, N[0], N[1], y, top, N[2], wall, [way, ...fronts(1)]);
  south(corner[0], corner[1], y, top, corner[2], wall); west(corner[2], corner[3], y, top, corner[1], wall);
  // Between the escalators and the deck both passages are open to the hall.
  north(W[1], hall.west, y, top, N[3], wall);
  wallOf(east, N[2], S[3], y, top, N[0], wall, [[passages.far[2], passages.far[3], top]]);
  wallOf(west, W[2], W[3], y, top, W[1], wall, belts.map((f) => [f.north, f.south, top]));
  // Exit B goes on in the southern one, and its well begins behind an opening of its own.
  const { link: L, cross: X, toCity: C } = passages, B = passages.toB, { open: [midB, halfB] } = exitB.wells[0];
  wallOf(north, S[0], S[1], y, top, S[3], wall, [...fronts(-1), [B[0], B[1], top], [L[0], L[1], top]]);
  east(B[2], B[3], y, top, B[0], wall); west(B[2], B[3], y, top, B[1], wall); wallOf(north, B[0], B[1], y, top, B[3], wall, [[midB - halfB, midB + halfB, door]]);
  south(W[1], hall.west, y, top, S[2], wall);
  // On to Citycenter: a link beside the arm, the passage across both, and its escalator.
  const { open: [midC, halfC] } = exitCity.wells[0], alko = armShops.find(({ u }) => u === X[0]);
  wallOf(east, L[2], L[3], y, top, L[0], wall, [[behindDoors[0][2], behindDoors[0][3], door + 0.1]]); west(L[2], L[3], y, top, L[1], wall);
  wallOf(south, X[0], X[1], y, top, X[2], wall, [[L[0], L[1], top], [arm.west, arm.east, top]]);
  wallOf(north, X[0], X[1], y, top, X[3], wall, [[C[0], C[1], top]]);
  wallOf(east, X[2], X[3], y, top, X[0], wall, [[alko.w - alko.half, alko.w + alko.half, alko.head]]); east(alko.w - alko.half, alko.w + alko.half, y, alko.sill, X[0], dark);
  south(X[1], C[1], y, top, C[2], wall);
  west(X[2], X[3], y, top, X[1], wall); east(C[2], C[3], y, top, C[0], wall); north(C[0], C[1], y, top, C[3], wall);
  wallOf(west, C[2], C[3], y, top, C[1], wall, [[midC - halfC, midC + halfC, door]]);
  { const [n, s, u] = [midC - halfC, midC + halfC, C[1]], end = u + 0.1; up(u, end, n, s, y, floor); down(u, end, n, s, door, steel); south(u, end, y, door, n, steel); north(u, end, y, door, s, steel); }
  { const [a, b, n, s] = passages.sill; east(n, s, y, top, a, wall); west(n, s, y, top, b, wall); }
  south(passages.sill[1], S[1], y, top, S[2], wall);

  // What one sees through a window: shelves with boxes on them, or a counter. It stands for
  // a shop and shows nobody's goods. `at` puts [along the front from -1 to 1, metres from the rear wall].
  const stock = (at, y, goods) => {
    const block = (l0, l1, d0, d1, y0, y1, id) => { const [p, q] = [at(l0, d0), at(l1, d1)]; box(Math.min(p[0], q[0]), Math.max(p[0], q[0]), y0, y1, Math.min(p[1], q[1]), Math.max(p[1], q[1]), id); };
    const tones = [guard, stone, edge, column, glass, steel, brown];
    if (goods === "counter") {
      block(-0.8, 0.8, 0.55, 0.95, y + 0.021, y + 0.98, brown); block(-0.82, 0.82, 0.5, 1, y + 0.98, y + 1.03, stone);
      for (let i = 0; i < 5; i++) block(-0.7 + 0.29 * i, -0.5 + 0.29 * i, 0.02, 0.07, y + 1.5, y + 2, i % 2 ? guard : dark);
      return;
    }
    for (let s = 0; s < 4; s++) {
      const base = y + 0.25 + 0.5 * s;
      block(-0.94, 0.94, 0.03, 0.42, base, base + 0.03, steel);
      for (let i = 0; i < 9; i++) { const k = (i * 5 + s * 3 + Math.round(y * 7 + 100)) % 7, l = -0.92 + 0.205 * i; if (k !== 3) block(l, l + 0.13 + 0.01 * k, 0.05, 0.36, base + 0.031, base + 0.2 + 0.03 * k, tones[k]); }
    }
  };
  // The eastern arm: its floor and ceiling fall, and its walls between them.
  {
    const { west: a, east: b, north: n, south: s, from, to } = arm, cuts = [n, from, to, s];
    for (let i = 1; i < cuts.length; i++) {
      const [p, q] = [cuts[i - 1], cuts[i]], [f0, f1, c0, c1] = [armFloor(p), armFloor(q), armCeiling(p), armCeiling(q)];
      quad([a, f1, q], [b, f1, q], [b, f0, p], [a, f0, p], floor); quad([a, c0, p], [b, c0, p], [b, c1, q], [a, c1, q], ceiling);
    }
    for (const [look, u] of [[1, a], [-1, b]]) {
      const face = (p, q, low, high, id = wall) => { if (q > p) quad(...(look > 0 ? [[u, low(q), q], [u, low(p), p], [u, high(p), p], [u, high(q), q]] : [[u, low(p), p], [u, low(q), q], [u, high(q), q], [u, high(p), p]]), id); };
      const mine = armShops.filter((shop) => shop.u === u).sort((p, q) => p.w - q.w), ends = [from, to], gaps = [...mine.map((shop) => [shop.w - shop.half, shop.w + shop.half, shop]), ...(look > 0 ? [[S[2], S[3]]] : [behindDoors[1].slice(2)])].sort((p, q) => p[0] - q[0]);
      // Straight pieces only, so a wall is cut where the slope begins and ends.
      const run = (p, q) => { const all = [p, ...ends.filter((w) => w > p && w < q), q]; for (let i = 1; i < all.length; i++) face(all[i - 1], all[i], armFloor, armCeiling); };
      let at = n;
      for (const [p, q, shop] of gaps) {
        run(at, p);
        if (shop) for (const [p0, q0] of [p, ...ends.filter((w) => w > p && w < q), q].map((w, i, all) => [w, all[i + 1]]).slice(0, -1)) { face(p0, q0, armFloor, () => shop.sill, dark); face(p0, q0, () => shop.head, armCeiling); }
        at = q;
      }
      run(at, s);
      if (look < 0) face(...behindDoors[1].slice(2), () => door + 0.1, armCeiling);
    }
    for (const { w, half: h, deep, u, look, sill, head, goods } of armShops) {
      const [p, q] = [w - h, w + h], rear = u - look * deep, [l, r] = [Math.min(u, rear), Math.max(u, rear)];
      up(l, r, p, q, sill, floor); down(l, r, p, q, head, wall); south(l, r, sill, head, p, wall); north(l, r, sill, head, q, wall);
      (look > 0 ? east : west)(p, q, sill, head, rear, wall);
      tube((l + r) / 2 - 0.06, (l + r) / 2 + 0.06, p + 0.5, q - 0.5, head - 0.01, 1.5);
      stock((along, across) => [rear + look * across, w - look * along * h], sill, goods);
      const pane = u - look * 0.08;
      for (let i = 0; i <= 4; i++) { const m = p + (q - p) * i / 4; box(pane - 0.03, pane + 0.03, sill, head, Math.max(p, m - 0.035), Math.min(q, m + 0.035), dark); }
      clear.quad([pane, sill, look > 0 ? q : p], [pane, sill, look > 0 ? p : q], [pane, head, look > 0 ? p : q], [pane, head, look > 0 ? q : p], glass);
    }
    for (let m = n + 0.7; m < s - 2.4; m += 3.6) for (const u of [a + 0.8, b - 0.8]) tube(u - 0.06, u + 0.06, m, m + 2.4, Math.min(armCeiling(m), armCeiling(m + 2.4)) - 0.03, 1.05);
  }
  { // The same behind the way to exit B, and its lamp.
    const [a, b, w] = [midB - halfB, midB + halfB, B[3]], end = w + 0.1;
    up(a, b, w, end, y, floor); down(a, b, w, end, door, steel); east(w, end, y, door, a, steel); west(w, end, y, door, b, steel);
    tube((B[0] + B[1]) / 2 - 0.07, (B[0] + B[1]) / 2 + 0.07, B[2] + 0.4, w - 0.4, top - 0.03, 1.05);
  }
  { // The reveal between the passage and the stairs of exit A.
    const w = -foot - 0.1, [a, b] = way;
    up(a, b, w, N[2], y, floor); down(a, b, w, N[2], door, steel); east(w, N[2], y, door, a, steel); west(w, N[2], y, door, b, steel);
  }

  // A front: a lit window with its frame, and nothing told of what is behind it.
  for (const { u, half: h, deep, height, look, w, floor: y, goods } of shops) {
    const [a, b] = [u - h, u + h], rear = w - look * deep, [n, s] = [Math.min(w, rear), Math.max(w, rear)], high = y + height;
    up(a, b, n, s, y + 0.02, floor); (look > 0 ? south : north)(a, b, y, y + 0.02, w, dark); down(a, b, n, s, high, wall); east(n, s, y, high, a, wall); west(n, s, y, high, b, wall);
    (look > 0 ? south : north)(a, b, y, high, rear, wall);
    tube(a + 0.5, b - 0.5, (n + s) / 2 - 0.06, (n + s) / 2 + 0.06, high - 0.01, 1.5);
    stock((along, across) => [u + look * along * h, rear + look * across], y, goods);
    const pane = w - look * 0.08, thick = [pane - 0.03, pane + 0.03];
    for (let i = 0, n = Math.round(h * 1.8); i <= n; i++) { const m = a + (b - a) * i / n; box(Math.max(a, m - 0.035), Math.min(b, m + 0.035), y + 0.02, high, ...thick, dark); }
    clear.quad([look > 0 ? a : b, y + 0.05, pane], [look > 0 ? b : a, y + 0.05, pane], [look > 0 ? b : a, high, pane], [look > 0 ? a : b, high, pane], glass);
  }
  // Lamps in two rows under the slats.
  const row = (a, b, n, s) => {
    const long = b - a > s - n, [p, q, c, d] = long ? [a, b, n, s] : [n, s, a, b];
    for (let m = p + 0.7; m < q - 2.4; m += 3.6) for (const k of [c + 0.8, d - 0.8]) long ? tube(m, m + 2.4, k - 0.06, k + 0.06, top - 0.03, 1.05) : tube(k - 0.06, k + 0.06, m, m + 2.4, top - 0.03, 1.05);
  };
  row(N[0], corner[1], N[2], corner[3] + 1.5); row(...W); row(...S); row(...L); row(...X); row(...C);

  // Behind the doors of the open stairs: R, Q, and the way to O with its covered flight.
  for (const [i, [a, b, n, s]] of behindDoors.entries()) {
    const high = door + 0.1;
    up(a, b, n, s, y, floor); down(a, b, n, s, high, ceiling); south(a, b, y, high, n, wall); north(a, b, y, high, s, wall);
    (i ? west : east)(n, s, y, high, i ? b : a, wall);
    if (b - a > 0.8) tube((a + b) / 2 - 0.06, (a + b) / 2 + 0.06, n + 0.4, s - 0.4, high - 0.03, 1.05);
  }
  {
    const { far: F, toO: G } = passages, { foot, top: head, door: front, north: n, south: s, low, high, steps } = covered, rise = (high - low) / steps, deep = (head - foot) / (steps - 1), lid = coveredCeiling(head);
    south(F[0], F[1], y, top, F[2], wall); north(G[1], F[1], y, top, F[3], wall); wallOf(east, F[2], G[3], y, top, F[0], wall, [[F[2], F[3], top]]);
    wallOf(west, G[2], G[3], y, top, G[1], wall, [[n, s, top]]); north(G[0], G[1], y, top, G[3], wall);
    for (let i = 0; i < steps; i++) {
      const u = foot + i * deep, h = low + (i + 1) * rise;
      west(n, s, h - rise, h, u, stone);
      if (i < steps - 1) { up(u, u + 0.05, n, s, h, edge); up(u + 0.05, u + deep, n, s, h, stone); }
    }
    up(head, front, n, s, high, floor); down(head, front, n, s, lid, ceiling); west(n, s, high, lid, front, wall);
    quad([foot, top, n], [head, lid, n], [head, lid, s], [foot, top, s], ceiling);
    for (const [w, face] of [[n, 1], [s, -1]]) {
      const four = [[foot, low, w], [front, low, w], [front, lid, w], [head, lid, w], [foot, top, w]];
      // Down to the lowest step, so that nothing shows under the others.
      face > 0 ? quad(four[0], [head, low, w], [head, lid, w], four[4], wall) : quad([head, low, w], four[0], four[4], [head, lid, w], wall);
      (face > 0 ? south : north)(head, front, low, lid, w, wall);
      const rail = w + face * 0.07; bar([foot, climb(covered, foot) + 0.92, rail], [head, climb(covered, head) + 0.92, rail], 0.022, steel);
    }
    tube(head + 0.1, front - 0.1, (n + s) / 2 - 0.07, (n + s) / 2 + 0.07, lid - 0.03, 1.2);
    // Level under the sloping ceiling, one after the other.
    for (const u of [foot + 0.3, foot + 1.6, foot + 2.9]) tube(u, u + 1.1, (n + s) / 2 - 0.07, (n + s) / 2 + 0.07, coveredCeiling(u) - 0.03, 1.2);
    row(...F); row(...G);
  }

  // The short escalators.
  for (const f of belts) {
    const { north: n, south: s } = f;
    south(W[1], hall.west, lower, top, n, wall); north(W[1], hall.west, lower, top, s, wall); down(W[1], hall.west, n, s, top, ceiling);
    up(W[1] - 0, -f.from, n, s, y, floor); up(-f.to, hall.west, n, s, lower, floor);
    tube(-66.5, -61.5, (n + s) / 2 - 0.06, (n + s) / 2 + 0.06, top - 0.03, 1.2);
  }
  stairKit(back, treads, [], glass).movingStairs(belts);

  // Signs hang across the way. Row 0 "Metro", 1 exit A, 2 the exits to the hall and the
  // square, then the names of the shops.
  const hang = (at, way, row, wide = 4) => {
    signs.push({ at, way, size: [wide, wide / 8], row });
    const [u, h, w] = at, [a, b] = way, [p, q] = [u + b * 0.05, u + b * 0.006 + a * wide].sort((c, d) => c - d), [r, t] = [w - a * 0.05, w - a * 0.006 + b * wide].sort((c, d) => c - d);
    box(p, q, h - 0.03, h + wide / 8 + 0.03, r, t, dark);
  };
  const high = top - 0.8;
  hang([W[1] - 0.12, high, 22.8], [0, 1], 0); hang([W[1] - 0.12, high, 43.4], [0, 1], 0);
  hang([N[0] + 1, high, N[2] + 0.5], [1, 0], 1, 3.4); hang([-52, high, N[2] + 0.4], [0, 1], 1, 3.4); hang([-60, high, S[3] - 2.45], [0, 1], 1, 2.2);
  hang([-28, high, N[3] - 0.4], [0, -1], 2, 3.4); hang([-34, high, S[3] - 0.25], [0, -1], 2, 2.2);
  hang([arm.east - 0.4, armCeiling(17) - 0.8, 17], [-1, 0], 0, 3.2); hang([arm.west + 0.4, armCeiling(48) - 0.8, 48], [1, 0], 2, 3.2);
  hang([11.3 - 1.3, high, X[3] - 0.12], [1, 0], cityRow, 2.6);
  // The letters of the open stairs, as mapped, over the way to each.
  hang([L[0] + 0.1, door + 0.14, behindDoors[0][3]], [0, -1], openRow, 1.9);
  hang([arm.east - 0.1, door + 0.14, behindDoors[1][2]], [0, 1], openRow + 1, 1.9);
  hang([W[0] + 0.1, high, passages.far[3] - 0.4], [0, -1], openRow + 2, 2.2);
  armShops.forEach(({ u, w, half: h, look, head }, i) => signs.push({ at: [u + look * 0.05, head + 0.1, w + look * h * 0.8], way: [0, -look], size: [h * 1.6, h * 0.2], row: signRows + shops.length + i }));
  shops.forEach((shop, i) => { const { u, half: h, look, w } = shop; signs.push({ at: [u - look * Math.min(h * 0.9, 2.2), shop.floor + shop.height + 0.1, w + look * 0.05], way: [look, 0], size: [Math.min(h * 1.8, 4.4), Math.min(h * 1.8, 4.4) / 8], row: signRows + i }); });
  const ramp = (three) => solid.ids[three[0]] === tread, sized = light(solid);
  return { ...sized, solid: pack(solid, ramp), clear: pack(clear), lamps, signs, treads: treads.map((t) => ({ ...t, chart: solid.charts[t.chart] })) };
}
