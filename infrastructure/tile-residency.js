// Keep the partially assembled group private until every spatial index is
// ready. Register undo before each write because a hook can mutate then throw.
export function createTileResidency({ layer, setLamps, walkers, tramTile, signalTile, showFallbacks, dispose }) {
  const active = new Map();
  const removals = new WeakMap();

  function detach(entry) {
    const actions = removals.get(entry);
    removals.delete(entry);
    const errors = [];
    while (actions.length) {
      try { actions.pop()(entry); }
      catch (error) { errors.push(error); }
    }
    if (errors.length) throw new AggregateError(errors, "Failed to detach " + entry.key);
  }

  // These callbacks must not retain the worker packet after publication.
  const removeLamps = entry => setLamps(entry.key);
  const removeWalkers = entry => walkers(entry);
  const removeRails = entry => tramTile(entry);
  const removeSignals = entry => signalTile(entry);
  const resetLandmarks = () => showFallbacks();
  const removeGroup = entry => layer.remove(entry.group);

  function publish(entry, data) {
    const { key, x, y } = entry;
    if (active.has(key)) throw Error("Duplicate tile " + key);
    const actions = [];
    removals.set(entry, actions);
    try {
      actions.push(removeLamps);
      setLamps(key, x, y, data.lamps);
      actions.push(removeWalkers);
      walkers(entry, data.walks, data.people);
      actions.push(removeRails);
      tramTile(entry, data.rails, data.railway, data.graph, data.tracks);
      if (data.poles) {
        actions.push(removeSignals);
        signalTile(entry, data.poles);
      }
      if (data.horizon && data.parts.length && data.landmarks) {
        actions.push(resetLandmarks);
        showFallbacks(data.landmarks, entry.ground.material.uniforms.aerial);
      }
      actions.push(removeGroup);
      layer.add(entry.group);
      active.set(entry.key, entry);
    } catch (error) {
      try { detach(entry); }
      catch (cleanup) { throw new AggregateError([error, cleanup], "Failed to publish " + key); }
      throw error;
    }
  }

  function evict(entry) {
    if (active.get(entry.key) !== entry) return;
    active.delete(entry.key);
    try { detach(entry); }
    finally { dispose(entry); }
  }
  return { active, publish, evict };
}
