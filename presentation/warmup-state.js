// How far the programs for the first minute have come. The title waits for
// this. `total` can still grow while the city arrives. `complete` follows once
// the kinds outside the first view are done as well.
const state = { done: 0, total: 0, ready: false, complete: false };
const listeners = new Set();
const held = new WeakSet();
let prepare, open, pending = 0, finished = -Infinity;
const preparing = new Promise((resolve) => { prepare = resolve; });
const opened = new Promise((resolve) => { open = resolve; });
// Give the first blocks priority, then overlap scenery with the last part of
// pipeline compilation. The title still waits for the full picture and uploads.
export function prepareScenery(done, total, arrived) {
  if (prepare && total > 0 && done >= total * .7 && arrived()) {
    prepare();
    prepare = null;
  }
}
// Roofs, cars, landmarks and others wait for the same moment. They begin one a picture. A
// page that is hidden draws none, so a timer goes on without it.
const picture = () => globalThis.requestAnimationFrame && !globalThis.document?.hidden
  ? new Promise((resolve) => { requestAnimationFrame(resolve); setTimeout(resolve, 100); }) : undefined;
let turn = preparing;
export const warmup = {
  // Keeps something new out of the picture until its pipeline is there.
  hold(material) { held.add(material); },
  release(material) { held.delete(material); },
  holds: (material) => held.has(material),
  preparing,
  get preparingScenery() { return !prepare; },
  // Resolves once the first picture is there.
  opened,
  // New objects whose programs are linked pass here before they appear. A film
  // sets `rehearse` and draws them when nobody sees the driver stand still.
  rehearse: undefined,
  rehearsed(meshes, appear = () => {}) {
    const waiting = this.rehearse?.(meshes);
    return waiting ? waiting.then(appear) : appear();
  },
  // Start one job per picture, keeping the title over any that are still busy.
  async follow(work) {
    pending++;
    try {
      await (turn = turn.then(picture));
      return await work();
    } finally {
      pending--;
      finished = performance.now();
    }
  },
  // The first view can be drawn without waiting.
  get ready() {
    return state.ready;
  },
  get following() {
    return pending > 0 || performance.now() - finished < 250;
  },
  // For the title: `work` is what happens now, by kind and name, and how far it is.
  state,
  // Work for later views waits for this: the driver builds one after another.
  get complete() {
    return state.complete || performance.now() > 95000;
  },
  subscribe(callback) {
    listeners.add(callback);
    callback(state);
    return () => listeners.delete(callback);
  },
};
export function reportWarmup(done, total, ready, complete = ready, work) {
  Object.assign(state, { done, total, ready, complete, work });
  if (ready) {
    // A skipped title or a visit without a pipeline list can go straight here.
    prepare?.();
    prepare = null;
    open();
  }
  for (const listener of listeners) listener(state);
}
