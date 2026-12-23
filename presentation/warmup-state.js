// How far the programs for the first minute have come. The title waits for
// this. `total` can still grow while the city arrives.
const state = { done: 0, total: 0, ready: false };
const listeners = new Set();
export const warmup = {
  subscribe(callback) {
    listeners.add(callback);
    callback(state);
    return () => listeners.delete(callback);
  },
};
export function reportWarmup(done, total, ready) {
  Object.assign(state, { done, total, ready });
  for (const listener of listeners) listener(state);
}
