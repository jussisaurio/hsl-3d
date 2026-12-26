// How far the programs for the first minute have come. The title waits for
// this. `total` can still grow while the city arrives. `complete` follows once
// the kinds outside the first view are done as well.
const state = { done: 0, total: 0, ready: false, complete: false };
const listeners = new Set();
const held = new WeakSet();
let open, pending = 0, finished = -Infinity;
const opened = new Promise((resolve) => { open = resolve; });
// Roofs, cars, landmarks and others wait for the same moment. They begin one a picture. A
// page that is hidden draws none, so a timer goes on without it.
const picture = () => globalThis.requestAnimationFrame && !globalThis.document?.hidden
  ? new Promise((resolve) => { requestAnimationFrame(resolve); setTimeout(resolve, 100); }) : undefined;
let turn = opened;
export const warmup = {
  // Keeps something new out of the picture until its pipeline is there.
  hold(material) { held.add(material); },
  release(material) { held.delete(material); },
  holds: (material) => held.has(material),
  // Resolves once the first picture is there.
  opened,
  // New objects whose programs are linked pass here before they appear. A film
  // sets `rehearse` and draws them when nobody sees the driver stand still.
  rehearse: undefined,
  rehearsed(meshes, appear = () => {}) {
    const waiting = this.rehearse?.(meshes);
    return waiting ? waiting.then(appear) : appear();
  },
  // For what nobody can make out in the first view: it waits until that is
  // there, and the camera waits for it in turn.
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
  if (ready) open();
  for (const listener of listeners) listener(state);
}
