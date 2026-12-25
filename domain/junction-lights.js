import { signalPlan } from "./signal-plan.js";
// Where a tour meets mapped traffic lights, and which phase it gets. The light
// is on the map. Its timing is simulated, like that of signal-cycle.js.
const together = 45; // metres between the lights of one junction
const before = 9; // a light mapped on the junction itself stands before it

export function junctions(lights, edges) {
  const list = lights.map(([node, x, z]) => ({ node, x: x / 10, z: z / 10, group: null }));
  const arrivals = new Map();
  for (const e of edges) {
    if (!arrivals.has(e.to)) arrivals.set(e.to, []);
    arrivals.get(e.to).push(e);
  }
  const groups = [];
  for (const light of list) {
    if (light.group) continue;
    const group = { lights: [], main: 0, offset: 0 }, open = [light];
    light.group = group;
    while (open.length) {
      const a = open.pop();
      group.lights.push(a);
      for (const b of list)
        if (!b.group && Math.hypot(a.x - b.x, a.z - b.z) < together && group.lights.length + open.length < 14) {
          b.group = group;
          open.push(b);
        }
    }
    // The widest street of the junction gets the long green.
    let most = -1;
    for (const { node } of group.lights)
      for (const { kind, offsets, tail } of arrivals.get(node) ?? []) {
        const weight = kind * 10 + offsets.length;
        if (weight > most) { most = weight; group.main = Math.atan2(tail[1], tail[0]); }
      }
    group.offset = 1 + (groups.length * 13) % (signalPlan.period - 1);
    groups.push(group);
  }
  return new Map(list.map((l) => [l.node, l]));
}

// Each junction shares its green by the cars on the fullest lane of its two
// streets. What is left of the cycle is amber and the time to clear.
const lost = 5, shortest = 9;
export function shareGreen(runs, given = () => false) {
  const loads = new Map();
  for (const { stops, weight } of runs)
    for (const [, , group, main, lane] of stops) {
      if (!loads.has(group)) loads.set(group, [new Map(), new Map()]);
      const lanes = loads.get(group)[main ? 0 : 1];
      lanes.set(lane, (lanes.get(lane) ?? 0) + weight);
    }
  const usable = signalPlan.period - 2 * lost;
  for (const [group, lanes] of loads) {
    group.green = [signalPlan.mainGreen, signalPlan.sideGreen];
    group.side = signalPlan.sideStart;
    if (given(group)) continue;
    const [a, b] = lanes.map((l) => Math.max(0, ...l.values()));
    const main = Math.max(shortest, Math.min(usable - shortest, Math.round((usable * a) / (a + b))));
    group.green = [main, usable - main];
    group.side = main + lost;
  }
}
// When the light turns green in the cycle, and for how long.
export const greenOf = ([, , group, main]) =>
  [(group.offset + (main ? 0 : group.side)) % signalPlan.period, group.green[main ? 0 : 1]];

// Neighbouring lights work together, as in a real street: the next one turns
// green shortly before the cars of this one arrive, once its own queue has
// left. Otherwise a block fills up and the cars behind it lose their green.
// `runs` are the tours as { stops, length, weight }, `set` gives the phase of a
// junction whose plan is given elsewhere, or undefined.
const pace = 7.5, clearing = 5, farthest = 350;
export function coordinate(runs, set = () => undefined) {
  const { period } = signalPlan, legs = new Map(), of = new Map();
  for (const { stops, length, weight } of runs)
    stops.forEach(([at, , group, main], i) => {
      const [there, , next, nextMain] = stops[(i + 1) % stops.length];
      const metres = (there - at + length) % length;
      if (group === next || metres > farthest || !metres) return;
      if (!of.has(group)) of.set(group, []);
      if (!of.has(next)) of.set(next, []);
      const name = [of.get(group).id ??= of.size, main, of.get(next).id ??= of.size, nextMain, Math.round(metres / 10)].join();
      let leg = legs.get(name);
      if (!leg) {
        // Seconds between the two plans that would suit these cars.
        const wanted = metres / pace - clearing + (main ? 0 : group.side) - (nextMain ? 0 : next.side);
        leg = { from: group, to: next, wanted, weight: 0 };
        legs.set(name, leg);
        of.get(group).push(leg);
        of.get(next).push(leg);
      }
      leg.weight += weight;
    });
  const free = [];
  for (const group of of.keys()) {
    const given = set(group);
    if (given === undefined) free.push(group);
    else group.offset = given;
  }
  const miss = ({ from, to, wanted, weight }) => weight * (1 - Math.cos((2 * Math.PI * (to.offset - from.offset - wanted)) / period));
  const total = () => [...legs.values()].reduce((sum, leg) => sum + miss(leg), 0);
  const before = total(), start = free.map((group) => group.offset);
  let best = { cost: Infinity };
  for (let attempt = 0; attempt < 24; attempt++) {
    free.forEach((group, i) => { group.offset = 1 + (start[i] + attempt * (i + 3) * 7) % (period - 1); });
    for (let round = 0, changed = true; changed && round < 60; round++) {
      changed = false;
      for (const group of free) {
        const cost = () => of.get(group).reduce((sum, leg) => sum + miss(leg), 0);
        let kept = group.offset, least = cost();
        for (let offset = 1; offset < period; offset++) {
          group.offset = offset;
          const now = cost();
          if (now < least - 1e-9) { least = now; kept = offset; changed = true; }
        }
        group.offset = kept;
      }
    }
    const cost = total();
    if (cost < best.cost) best = { cost, offsets: free.map((group) => group.offset) };
  }
  free.forEach((group, i) => { group.offset = best.offsets[i]; });
  return { before, after: best.cost, legs: legs.size };
}

// [metres along the tour, offset, junction, main street, lane] in order. A
// negative offset is a side street.
export function stopsOf(tour, { starts, length }, lights) {
  const out = [];
  let last, passed = -Infinity;
  tour.forEach(({ edge, lane }, i) => {
    const light = lights.get(edge.to);
    if (!light) return;
    const end = starts[i] + edge.length, same = light.group === last && end - passed < together * 1.6;
    last = light.group;
    passed = end;
    // Whoever is inside the junction clears it.
    if (same) return;
    const next = tour[(i + 1) % tour.length].edge;
    const crossing = edge.street !== next.street && edge.length > before * 2;
    const turned = Math.atan2(edge.tail[1], edge.tail[0]) - light.group.main;
    const main = Math.abs(Math.cos(turned)) > 0.7;
    const at = end - (crossing ? before : 1.5);
    if (at > 12 && at < length - 2) out.push([at, main ? light.group.offset : -light.group.offset, light.group, main, edge.id * 16 + lane]);
  });
  return out;
}
