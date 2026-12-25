// Bridges from the measured profiles of bake-decks.py. The road strips lie on
// top. DECKS.md tells which parts are measured, published or only typical.
import { Masonry } from "./shore-meshes.js";

// Finishes of the harbour material. Those from 200 lie outside the street light.
const paint = { ballast: 198, asphalt: 199, coping: 1, planks: 2, granite: 249, concrete: 250, timber: 251, steel: 245, white: 248 };
const bed = (deck) => deck.land === "rail" ? paint.ballast : paint.asphalt;
const girders = { concrete: paint.concrete, steel: paint.steel, timber: paint.timber, granite: paint.granite };
// The strips lie 18 mm over the surface. The deck keeps clear of them.
const sunk = 0.06, seabed = -1.5, run = 24, slope = 6;

const mix = (a, b, f) => a + (b - a) * f;

// A deck as a line one can walk along: `at` counts metres from its first node.
export function deckLine({ line, fill: [before, after] }) {
  const nodes = [];
  for (let i = 0; i < line.length; i += 5) {
    const [x, z, h, lo, hi] = line.slice(i, i + 5).map((v) => v / 100);
    nodes.push({ x, z, h, lo, hi });
  }
  nodes.forEach((n, i) => {
    const a = nodes[Math.max(0, i - 1)], b = nodes[Math.min(nodes.length - 1, i + 1)];
    const d = Math.hypot(b.x - a.x, b.z - a.z);
    n.u = (b.x - a.x) / d;
    n.v = (b.z - a.z) / d;
    n.t = i ? nodes[i - 1].t + Math.hypot(n.x - nodes[i - 1].x, n.z - nodes[i - 1].z) : 0;
  });
  const zero = nodes[before].t;
  for (const n of nodes) n.t -= zero;
  const last = nodes.length - 1 - after;
  const at = (t) => {
    let i = before + 1;
    while (i < last && nodes[i].t < t) i++;
    const a = nodes[i - 1], b = nodes[i], f = (t - a.t) / (b.t - a.t), n = { t };
    for (const k of ["x", "z", "h", "lo", "hi", "u", "v"]) n[k] = mix(a[k], b[k], f);
    return n;
  };
  return { nodes, first: before, last, at, length: nodes[last].t };
}
// Metres to the side of the axis, and a height.
const spot = (n, side, y) => [n.x - n.v * side, y, n.z + n.u * side];
const along = (n, d) => ({ ...n, x: n.x + n.u * d, z: n.z + n.v * d });

// A solid between two level rectangles, given by half sizes along and across.
function leg(out, n, side, [d0, y0, w0, l0], [d1, y1, w1, l1], k) {
  const ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const low = ring.map(([i, j]) => spot(along(n, d0 + i * w0), side + j * l0, y0));
  const top = ring.map(([i, j]) => spot(along(n, d1 + i * w1), side + j * l1, y1));
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    out.quad(low[i], low[j], top[j], top[i], k, 0, i % 2 ? 2 * l0 : 2 * w0, y1, y0);
  }
  out.quad(...top, k);
}

// The section of a deck from one side to the other, as pairs of side and height.
function section(n, deck) {
  const { lo, hi, h } = n, { depth, finish } = deck, wide = hi - lo;
  const rim = h - (finish === "granite" ? 0.7 : 0.55), inset = Math.min(2.2, wide * 0.16);
  const flare = finish === "steel" ? 0 : Math.min(0.8, wide * 0.05), under = h - depth;
  const step = Math.min(rim - 0.05, mix(rim, under, 0.3));
  return [
    [lo + 0.35, h - sunk], [lo + 0.35, h + 0.14], [lo, h + 0.14], [lo, rim],
    [lo + inset, step], [lo + inset + flare, under], [hi - inset - flare, under], [hi - inset, step],
    [hi, rim], [hi, h + 0.14], [hi - 0.35, h + 0.14], [hi - 0.35, h - sunk],
  ];
}

function span(out, a, b, deck, open = []) {
  const girder = girders[deck.finish], p = section(a, deck), q = section(b, deck);
  const top = deck.finish === "timber" ? paint.planks : bed(deck);
  for (let i = 0; i < 12; i++) {
    // Where another deck joins there is no kerb.
    if (open.includes("lo") && i < 3 || open.includes("hi") && i > 7 && i < 11) continue;
    const j = (i + 1) % 12, edge = i < 3 || i > 7 && i < 11;
    const kind = i === 11 ? top : edge ? (deck.finish === "timber" ? girder : paint.coping) : girder;
    // Joints every few metres, as in formwork and girders.
    out.quad(spot(a, ...p[i]), spot(b, ...q[i]), spot(b, ...q[j]), spot(a, ...p[j]), kind, a.t / 3, b.t / 3,
      p[j][1], p[i][1]);
  }
}

function railing(out, posts, a, b, open) {
  for (const side of ["lo", "hi"]) {
    if (open.includes(side)) continue;
    const s = side === "lo" ? 0.17 : -0.17;
    const bar = (to, y, tall) => to.quad(spot(a, a[side] + s, a.h + y), spot(b, b[side] + s, b.h + y),
      spot(b, b[side] + s, b.h + y + tall), spot(a, a[side] + s, a.h + y + tall), paint.steel);
    bar(out, 1.08, 0.09);
    for (const y of [0.36, 0.58, 0.8]) bar(posts, y, 0.03);
    const count = Math.max(1, Math.round((b.t - a.t) / 2));
    for (let i = 0; i < count; i++) {
      const f = i / count, h = mix(a.h, b.h, f), n = { ...a, x: mix(a.x, b.x, f), z: mix(a.z, b.z, f) };
      const at = mix(a[side], b[side], f) + s, w = 0.035;
      for (const [d, l] of [[w, 0], [0, w]])
        posts.quad(spot(along(n, -d), at - l, h + 0.14), spot(along(n, d), at + l, h + 0.14),
          spot(along(n, d), at + l, h + 1.1), spot(along(n, -d), at - l, h + 1.1), paint.steel);
    }
  }
}

// The street climbs to the bridge on an earth bank with paved sides.
function ramp(out, a, b, ground, deck) {
  out.quad(spot(a, a.lo, a.h - sunk), spot(b, b.lo, b.h - sunk), spot(b, b.hi, b.h - sunk), spot(a, a.hi, a.h - sunk), bed(deck));
  // The banks fall to the ground as deckHeight() says, which follows its bends.
  const rows = 3, steps = Math.max(1, Math.ceil((b.t - a.t) / 6)), n = {};
  const place = (i, j, side, way) => {
    for (const k of ["x", "z", "h", "lo", "hi", "u", "v"]) n[k] = mix(a[k], b[k], i / steps);
    const f = j / rows, p = spot(n, n[side] + way * slope * f, 0), y = Math.min(n.h, ground(p[0], p[2]));
    p[1] = mix(n.h, y, f) - (j < rows ? sunk : 0.12);
    return p;
  };
  for (const [side, way] of [["lo", -1], ["hi", 1]])
    for (let i = 0; i < steps; i++) for (let j = 0; j < rows; j++) {
      const [s, t] = [i, i + 1].map((k) => mix(a.t, b.t, k / steps));
      out.quad(place(i, j + 1, side, way), place(i + 1, j + 1, side, way), place(i + 1, j, side, way), place(i, j, side, way),
        deck.land ? bed(deck) : paint.granite, s, t, slope * (1 - j / rows), slope * (1 - (j + 1) / rows));
      out.tread();
    }
}

// The wall that ends the water or the street below.
function abutment(out, n, deck, ground) {
  const low = (side) => {
    const p = spot(n, side, 0);
    return Math.min(n.h - 1, ground(p[0], p[2])) - 1;
  };
  out.quad(spot(n, n.lo, low(n.lo)), spot(n, n.hi, low(n.hi)), spot(n, n.hi, n.h - sunk - 0.02), spot(n, n.lo, n.h - sunk - 0.02),
    deck.finish === "granite" ? paint.granite : paint.concrete, 0, (n.hi - n.lo) / 3, n.h, low(n.lo));
}

function pier(out, n, deck, ground) {
  const wide = n.hi - n.lo, middle = (n.lo + n.hi) / 2, top = n.h - deck.depth + 0.05;
  const base = (side) => {
    const p = spot(n, side, 0), y = ground(p[0], p[2]);
    return y > 0.3 ? y - 0.5 : seabed;
  };
  const kind = deck.finish === "timber" ? paint.timber : paint.concrete;
  if (deck.finish === "timber") {
    for (const s of [n.lo + 0.7, n.hi - 0.7]) leg(out, n, s, [0, seabed, 0.17, 0.17], [0, top, 0.17, 0.17], kind);
    return;
  }
  if (deck.land && wide > 8) {
    // The ground slopes under these, so each column has a foot of its own.
    const count = Math.max(2, Math.round(wide / 7));
    for (let i = 0; i < count; i++) {
      const s = n.lo + (wide * (i + 0.5)) / count;
      if (top - base(s) > 1.5) leg(out, n, s, [0, base(s), 0.45, 0.45], [0, top, 0.45, 0.45], kind);
    }
    return;
  }
  if (wide > 13 && deck.structure !== "cable-stayed") {
    for (const s of [middle - wide * 0.24, middle + wide * 0.24]) leg(out, n, s, [0, base(s), 0.7, wide * 0.1], [0, top, 0.7, wide * 0.1], kind);
    return;
  }
  // The tall piers of the light rail bridge open upwards.
  const tall = deck.structure === "cable-stayed";
  leg(out, n, middle, [0, base(middle), tall ? 1.1 : 0.5, wide * (tall ? 0.14 : 0.22)], [0, top, tall ? 1.1 : 0.5, wide * (tall ? 0.29 : 0.22)], kind);
}

const line = (table, t) => {
  let i = 1;
  while (i < table.length - 1 && table[i][0] < t) i++;
  const [a, b] = [table[i - 1], table[i]], f = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])));
  return a.map((v, k) => mix(v, b[k], f));
};

// Kruunuvuorensilta. The mapped footprint lies in the middle of the deck with
// its legs along it, so tracks and paths pass on either side.
function pylon(out, stays, { at, length }, { at: foot, deck, join, top, cables, anchors, median }, reach = 260) {
  const n = at(foot + 1.7), side = 1.7, half = 3.25;
  leg(out, n, side, [0, seabed, 7, 4.2], [0, 2.2, 7, 4.2], paint.concrete);
  for (const way of [-1, 1]) {
    leg(out, n, side, [way * 2.6, 2, 2.5, half], [way * 10.2, deck, 1.7, half], paint.white);
    leg(out, n, side, [way * 10.2, deck, 1.7, half], [way * 1.1, join, 1.1, half], paint.white);
  }
  leg(out, n, side, [0, join - 0.5, 2.15, half], [0, top, 1.5, 2], paint.white);
  for (let i = 0; i < cables; i++) {
    const f = (i + 1) / cables, y = mix(top - anchors + 3, top - 4, f);
    for (const way of [-1, 1]) {
      const t = foot + way * reach * mix(0.09, 0.96, f);
      if (t < 0 || t > length) continue;
      const m = at(t), s = line(median, t)[1];
      for (const pair of [-0.45, 0.45])
        stays.beam(spot(m, s + pair, m.h), spot(along(n, way * 1.2), side + pair, y), 0.09, paint.white);
    }
  }
}

// Crusellinsilta. Two leaning masts and their stays, as in the 2021 scan.
function masts(out, wires, { at }, { at: foot, top, planes, lean, toward, stays }) {
  const n = at(foot);
  for (const side of [-planes, planes]) {
    leg(out, n, side, [toward * 1, seabed, 1.5, 0.9], [toward * 1, n.h, 1.4, 0.8], paint.concrete);
    leg(out, n, side, [toward * 1, n.h, 1.4, 0.8], [toward * lean, top, 1.1, 0.6], paint.white);
    stays.heights.forEach((y, i) => {
      const from = spot(along(n, toward * mix(1, lean, (y - n.h) / (top - n.h))), side, y);
      for (const t of [stays.front[i], stays.back[i]]) {
        const m = at(foot + toward * t);
        wires.beam(from, spot(m, side, m.h), 0.07, paint.white);
      }
    });
  }
}

// Isoisänsilta. The scan gives the top of the arch every six metres.
function arch(out, wires, { at, length }, ribs) {
  const r = 0.5;
  ribs.forEach(([t, top, spread], i) => {
    const n = at(t);
    if (i) for (const way of spread ? [-1, 1] : [0]) {
      const [t0, top0, spread0] = ribs[i - 1], m = at(t0);
      const p = [[-r, -2 * r], [r, -2 * r], [r, 0], [-r, 0]];
      for (let k = 0; k < 4; k++) {
        const [a, b] = [p[k], p[(k + 1) % 4]];
        out.quad(spot(m, way * spread0 + a[0], top0 + a[1]), spot(n, way * spread + a[0], top + a[1]),
          spot(n, way * spread + b[0], top + b[1]), spot(m, way * spread0 + b[0], top0 + b[1]), paint.white);
      }
    }
    if (t > 4 && t < length - 4 && top - n.h > 4)
      for (const [side, way] of [["lo", -1], ["hi", 1]])
        wires.beam(spot(n, way * spread, top - 2 * r), spot(n, n[side] - way * 0.2, n.h), 0.035, paint.steel);
  });
}

// Pitkäsilta. Granite walls with three openings, vaulted from side to side.
function vaults(out, { at }, { count, from, to }, clearance) {
  const footing = 3, spring = 0.9, wide = (to - from - footing * (count - 1) - 3) / count, steps = 12;
  const place = (a, b, low0, low1) => {
    const p = at(a), q = at(b), k = paint.granite;
    for (const side of ["lo", "hi"]) {
      const s = side === "lo" ? 0.12 : -0.12;
      out.quad(spot(p, p[side] + s, low0), spot(q, q[side] + s, low1), spot(q, q[side] + s, q.h - 0.5), spot(p, p[side] + s, p.h - 0.5), k, a, b, p.h - 0.5, low0);
    }
    out.quad(spot(p, p.lo + 0.12, low0), spot(q, q.lo + 0.12, low1), spot(q, q.hi - 0.12, low1), spot(p, p.hi - 0.12, low0), k, a, b, p.hi - p.lo);
  };
  let t = from + 1.5;
  place(from, t, seabed, seabed);
  for (let i = 0; i < count; i++) {
    const low = (f) => spring + (clearance - spring) * Math.sqrt(Math.max(0, 1 - (2 * f - 1) ** 2));
    for (let j = 0; j < steps; j++) place(t + (wide * j) / steps, t + (wide * (j + 1)) / steps, low(j / steps), low((j + 1) / steps));
    const ends = [t, t + wide].map(at);
    for (const n of ends) out.quad(spot(n, n.lo + 0.12, seabed), spot(n, n.hi - 0.12, seabed), spot(n, n.hi - 0.12, spring), spot(n, n.lo + 0.12, spring), paint.granite, 0, n.hi - n.lo, spring, seabed);
    t += wide;
    const next = i < count - 1 ? t + footing : to;
    place(t, next, seabed, seabed);
    t = next;
  }
}

export function deckMeshes(list, ground) {
  const parts = [], safe = (x, z) => ground(x, z) || 0;
  const batch = () => new Masonry(ground);
  const ship = (out, reach) => out.vertex && parts.push({ ...out.pack(), reach });
  for (const deck of list) {
    const path = deckLine(deck), { nodes, first, last } = path, stone = deck.arches;
    for (let from = 0; from < nodes.length - 1; from += run) {
      const body = batch(), rails = batch(), posts = batch(), end = Math.min(nodes.length - 1, from + run);
      for (let i = from + 1; i <= end; i++) {
        const a = nodes[i - 1], b = nodes[i];
        if (i <= first || i > last) ramp(body, a, b, safe, deck);
        else {
          const open = ["lo", "hi"].filter((_, side) => deck.open?.includes(2 * (i - 1) + side));
          span(body, a, b, stone ? { ...deck, depth: 0.8 } : deck, open);
          railing(rails, posts, a, b, open);
        }
      }
      for (const i of [first, last]) if (!deck.joined?.includes(i === first ? 0 : 1) && i >= from && (i < end || i === nodes.length - 1)) abutment(body, nodes[i], deck, safe);
      for (const t of deck.piers) if (t >= nodes[from].t && t < nodes[end].t) pier(body, path.at(t), deck, safe);
      ship(body, 9000);
      ship(rails, 700);
      ship(posts, 260);
    }
    const tall = batch(), wires = batch();
    if (deck.pylon) pylon(tall, wires, path, deck.pylon);
    if (deck.mast) masts(tall, wires, path, deck.mast);
    if (deck.ribs) arch(tall, wires, path, deck.ribs);
    if (stone) vaults(tall, path, stone, Math.min(...nodes.slice(first, last + 1).map((n) => n.h)) - deck.depth + 0.2);
    ship(tall, 9000);
    ship(wires, 3000);
  }
  return parts;
}
