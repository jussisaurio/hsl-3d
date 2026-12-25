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

// [metres along the tour, offset] in order. A negative offset is a side street.
export function stopsOf(tour, { starts, length }, lights) {
  const out = [];
  let last, passed = -Infinity;
  tour.forEach(({ edge }, i) => {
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
    if (at > 12 && at < length - 2) out.push([at, main ? light.group.offset : -light.group.offset]);
  });
  return out;
}
