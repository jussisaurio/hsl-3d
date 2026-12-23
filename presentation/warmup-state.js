// Stand-in until the shader warmup reports here. It has nothing to wait for.
const state = { done: 0, total: 0, ready: true };
export const warmup = {
  subscribe(callback) {
    callback(state);
    return () => {};
  },
};
