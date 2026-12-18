import assert from "node:assert/strict";

// Assign whole meter windows, never individual frames. Maximize coverage,
// then minimize total variation of the active GPU state distributions.
// Costs are integer thousandths of a percentage point as recorded by
// energyStats. Neither eligibility nor cost uses the GPU frame time.
export function matchWindows(controls, candidates, threshold) {
  const sink = 1 + controls.length + candidates.length;
  const graph = Array.from({ length: sink + 1 }, () => []);
  function connect(u, v, cost) {
    const forward = { to: v, cost, free: true };
    const reverse = { to: u, cost: -cost, free: false };
    forward.back = reverse;
    reverse.back = forward;
    graph[u].push(forward);
    graph[v].push(reverse);
    return forward;
  }
  const eligible = [];
  controls.forEach((a, i) => {
    connect(0, i + 1, 0);
    candidates.forEach((b, j) => {
      const delta = Math.abs(a.phase - b.phase);
      if (Math.min(delta, 240 - delta) > 8) return;
      assert.equal(a.activePct.length, b.activePct.length);
      const cost = Math.round(
        a.activePct.reduce((s, n, k) => s + Math.abs(n - b.activePct[k]), 0) *
          1000,
      );
      assert(Number.isSafeInteger(cost));
      if (cost > threshold * 200000) return;
      const edge = connect(i + 1, controls.length + 1 + j, cost);
      eligible.push({ a, b, edge });
    });
  });
  candidates.forEach((_, j) => connect(controls.length + 1 + j, sink, 0));

  // Shortest augmenting paths may undo earlier pairs via negative-cost
  // reverse edges. The graph only has a few hundred windows per trace.
  for (;;) {
    const distance = graph.map(() => Infinity),
      previous = [],
      queue = [0],
      queued = new Set(queue);
    distance[0] = 0;
    for (let i = 0; i < queue.length; i++) {
      const u = queue[i];
      queued.delete(u);
      for (const edge of graph[u]) {
        const { to, cost, free } = edge;
        if (!free || distance[u] + cost >= distance[to]) continue;
        distance[to] = distance[u] + cost;
        previous[to] = edge;
        if (!queued.has(to) && to !== sink) {
          queue.push(to);
          queued.add(to);
        }
      }
    }
    if (!previous[sink]) break;
    for (let v = sink; v !== 0;) {
      const edge = previous[v];
      edge.free = false;
      edge.back.free = true;
      v = edge.back.to;
    }
  }
  return eligible
    .filter(({ edge }) => !edge.free)
    .map(({ a, b, edge }) => ({ a, b, tv: edge.cost / 200000 }));
}
