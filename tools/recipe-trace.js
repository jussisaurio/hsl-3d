// Local builds only: node build-pages.js --loading-lab --recipes.
// Keep the original table index through the opening profile's group changes.
// Multiple rows can reach one pipeline, e.g. identical WGSL or a float texture
// that the device cannot filter. Record each source on the actual pipeline.
export function recipeProbes(src, id) {
  function change(from, to) {
    if (src.split(from).length !== 2) throw Error("Missing or ambiguous recipe probe: " + from);
    src = src.replace(from, to);
  }
  if (id.endsWith("/gpu/word-table.js")) {
    change("state, group, use]) => ({ key,", "state, group, use], row) => ({ row, key,");
  } else if (id.endsWith("/gpu/context.js")) {
    change("building++;", "made.started = start; building++;");
    change("building--; made.finish();", "made.ended = start + took; building--; made.finish();");
    change("pipeline.wanted = true;", "pipeline.requested ??= performance.now(); pipeline.wanted = true;");
    change("target.draws.push(made);", "pipeline.drawn ??= performance.now(); target.draws.push(made);");
    change("recipes.map(async ({ key, ints, kinds, recipe })", "recipes.map(async ({ key, ints, kinds, recipe, row, group })");
    change("if (words) await pipelineFor(", "if (words) { const built = pipelineFor(");
    change("recipe, true, later).done;", "recipe, true, later); (built.sources ??= []).push([row, group]); await built.done; }");
    change("gl.recipes = () =>", `gl.recipeTrace = () => [...kits.values()].flatMap(kit => [...kit.made.values()].map(
      ({ key, ints, kinds, recipe, sources = [], started, ended, requested, drawn, missed, skips, failed }) =>
      ({ key, ints, kinds, recipe, sources, started, ended, requested, drawn, missed, skips, failed })));
    gl.recipes = () =>`);
  } else return;
  return src;
}

// Count elapsed time exactly once up to 'whole'. When several builds overlap,
// split the interval equally. This is occupancy, not driver CPU time or a
// prediction of the savings from removing a recipe.
function occupancy(entries, until) {
  const events = [];
  for (const entry of entries) {
    entry.share = 0;
    if (!(entry.started < until)) continue;
    events.push([entry.started, entry, true], [Math.min(entry.ended ?? until, until), entry, false]);
  }
  const active = new Set();
  let last = 0, busy = 0;
  for (const [at, entry, start] of events.sort((a, b) => a[0] - b[0])) {
    if (active.size) {
      busy += at - last;
      for (const other of active) other.share += (at - last) / active.size;
    }
    if (start) active.add(entry); else active.delete(entry);
    last = at;
  }
  return busy;
}

export function recipeReport(trace, { mark, pipelines: { list, states } }, until) {
  if (!trace?.length) throw Error("No recipe probes. Build with --loading-lab --recipes");
  if (!Number.isFinite(until)) throw Error("No whole picture to measure");
  const byState = new Map(states.map((state, i) => [JSON.stringify(state), i]));
  const entries = trace.map(({ recipe, ...entry }) => {
    const state = byState.get(JSON.stringify(recipe));
    for (const [row] of entry.sources) {
      if (!list[row] || list[row][3] !== state) throw Error("Recipe does not match the shipped table at row " + row);
    }
    const opening = entry.sources.some(([, group]) => group === 0);
    return { ...entry, opening, state, ...(state === undefined && { recipe }) };
  });
  const busy = occupancy(entries, until);
  const opening = entries.filter((e) => e.opening);
  const unused = opening.filter((e) => e.requested == null && !e.failed);
  return { mark, until, busy, opening: opening.length, unused: unused.length,
    unusedShare: unused.reduce((sum, e) => sum + e.share, 0), entries };
}
