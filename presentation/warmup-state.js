// How far the programs for the first minute have come. The title waits for
// this. `total` can still grow while the city arrives. `complete` follows once
// the kinds outside the first view are done as well.
const state = { done: 0, total: 0, ready: false, complete: false };
const listeners = new Set();
let open, pending = 0, finished = -Infinity;
const opened = new Promise((resolve) => { open = resolve; });
export const warmup = {
  // Whether the title is up and still waits. `titled` marks such a visit.
  titled: false,
  get rushing() {
    return this.titled && !state.ready;
  },
  // For what nobody can make out in the first view: it waits until that is
  // there, and the camera waits for it in turn.
  async follow(work) {
    pending++;
    try {
      await opened;
      return await work();
    } finally {
      pending--;
      finished = performance.now();
    }
  },
  get following() {
    return pending > 0 || performance.now() - finished < 250;
  },
  // Work for later views waits for this: the driver builds one after another.
  get complete() {
    return state.complete || performance.now() > 20000;
  },
  subscribe(callback) {
    listeners.add(callback);
    callback(state);
    return () => listeners.delete(callback);
  },
};
export function reportWarmup(done, total, ready, complete = ready) {
  Object.assign(state, { done, total, ready, complete });
  if (ready) open();
  for (const listener of listeners) listener(state);
}
