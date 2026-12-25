// The surface of the bridges, which the bare-earth terrain does not hold.
// bake-decks.py measures them, the tile worker brings them along.
// Each node of a line is x, z, height, and the signed distance to both edges, in centimetres.
const cell = 64, cells = new Map(), stride = 5;
export const decks = [];
const key = (a, b) => a * 4096 + b;

// Returns the lookup, for a page that loads this file on demand.
export function addDecks(list) {
  if (decks.length || !list) return deckHeight;
  for (const { line, fill, under, ...deck } of list) {
    const count = line.length / stride, first = fill[0], last = count - 1 - fill[1];
    const nodes = Float64Array.from(line, (v) => v / 100), below = new Set(under);
    const entry = { ...deck, nodes, count, first, last };
    decks.push(entry);
    // Half the bend at a node, as a tangent. Positive turns towards the positive side.
    const bend = (i) => {
      if (i < 1 || i > count - 2) return 0;
      const at = (n, k) => nodes[n * stride + k], ax = at(i, 0) - at(i - 1, 0), az = at(i, 1) - at(i - 1, 1);
      const bx = at(i + 1, 0) - at(i, 0), bz = at(i + 1, 1) - at(i, 1);
      return Math.max(-0.5, Math.min(0.5, (ax * bz - az * bx) / (Math.hypot(ax, az) * Math.hypot(bx, bz) + ax * bx + az * bz)));
    };
    for (let i = 1; i < count; i++) {
      const a = (i - 1) * stride, b = i * stride;
      const x = nodes[a], z = nodes[a + 1], dx = nodes[b] - x, dz = nodes[b + 1] - z, d = Math.hypot(dx, dz);
      // On a ramp the ground rises to the road, so its sides slope down instead of ending.
      const ramp = i <= first || i > last;
      const s = { entry, nodes, a, x, z, d, ux: dx / d, uz: dz / d, ramp, under: below.has(i - 1 - first), from: bend(i - 1), to: bend(i) };
      const pad = 12 + Math.max(nodes[a + 4], nodes[b + 4], -nodes[a + 3], -nodes[b + 3]);
      for (let p = Math.floor((Math.min(x, nodes[b]) - pad) / cell); p <= (Math.max(x, nodes[b]) + pad) / cell; p++)
        for (let q = Math.floor((Math.min(z, nodes[b + 1]) - pad) / cell); q <= (Math.max(z, nodes[b + 1]) + pad) / cell; q++) {
          const k = key(p, q);
          if (!cells.has(k)) cells.set(k, []);
          cells.get(k).push(s);
        }
    }
  }
  return deckHeight;
}

deckHeight.near = (x, z) => cells.has(key(Math.floor(x / cell), Math.floor(z / cell)));

const slope = 6;
// The surface at a point, never below `ground`. Where something passes under a
// deck, a direction tells the two apart: only what runs along the deck is on it.
// `reach` allows for a position that drifts past the edge.
// `part` says more about a street strip: "bridge" where the map marks its way as one,
// "rail", "street" or "kerb" where it does not.
export function deckHeight(x, z, ground, dx, dz, reach = 1, part) {
  const near = cells.get(key(Math.floor(x / cell), Math.floor(z / cell)));
  if (!near) return ground;
  let height = ground;
  for (const s of near) {
    const u = x - s.x, v = z - s.z, t = u * s.ux + v * s.uz;
    // Outside a bend two pieces leave a wedge open, which belongs to both.
    const side = v * s.ux - u * s.uz;
    if (t < -0.4 - Math.max(0, -side * s.from) || t > s.d + 0.4 + Math.max(0, -side * s.to)) continue;
    const along = Math.abs(dx * s.ux + dz * s.uz), { land, turn = 0.8 } = s.entry;
    if (s.under && along < turn) continue;
    const { nodes, a } = s, f = Math.min(1, Math.max(0, t / s.d));
    const over = Math.max(nodes[a + 3] + (nodes[a + 8] - nodes[a + 3]) * f - side,
      side - nodes[a + 4] - (nodes[a + 9] - nodes[a + 4]) * f);
    if (over > (s.ramp ? slope : reach)) continue;
    let y = nodes[a + 2] + (nodes[a + 7] - nodes[a + 2]) * f;
    if (s.ramp && over > 0) y = ground + (y - ground) * (1 - over / slope);
    // The approach to a bridge lies on its end without a mark, a street far below does too.
    if ((s.under || land && !s.ramp) && part && part !== "bridge" && !(part === "rail" && land === "rail") &&
      (part === "kerb" || land === "rail" || !(along > 0.97) || y - ground > 4.2)) continue;
    if (y > height) height = y;
  }
  return height;
}

// For a corner of a street strip. A street beside a bridge reaches below its
// edge, so a corner is only on the deck where the axis of its strip is.
export function stripHeight(x, z, ground, dx, dz, ax, az, part) {
  const height = deckHeight(x, z, ground, dx, dz, 3, part);
  const lies = height > ground && !Number.isNaN(ax) && deckHeight(ax, az, ground, dx, dz, 0.5, part) <= ground ? ground : height;
  // Undefined where a street of a bridge is drawn wider than its deck. It would hang down to the ground.
  return part === "bridge" && lies <= ground && deckHeight(x, z, ground, dx, dz, 8, part) > ground + 2.5 ? undefined : lies;
}
