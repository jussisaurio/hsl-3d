// Keep the partially assembled group private until every spatial index is
// ready. Register undo before each write because a hook can mutate then throw.
export function createTileResidency({ layer, setLamps, walkers, tramTile, signalTile, dispose }) {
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
  const removeGroup = entry => layer.remove(entry.group);

  function publish(entry, data) {
    const { key, x, y } = entry, old = active.get(key);
    if (old && !entry.again) throw Error("Duplicate tile " + key);
    // Both in one step, so that no picture is without the block.
    if (old) evict(old);
    const actions = [];
    removals.set(entry, actions);
    try {
      actions.push(removeLamps);
      setLamps(key, x, y, data.lamps, data.yard, data.masts);
      actions.push(removeWalkers);
      walkers(entry, data.walks, data.people, data.strolls);
      actions.push(removeRails);
      tramTile(entry, data.rails, data.railway, data.graph, data.tracks);
      if (data.poles) {
        actions.push(removeSignals);
        signalTile(entry, data.poles);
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
