// Build shared render assets while network requests are in flight. If
// a close camera needs an asset first it can finish that step immediately.
const queue = [];
export function prepareOnce(build) {
  let pending = true;
  function ensure() {
    if (!pending) return;
    build();
    pending = false;
  }
  queue.push(ensure);
  return ensure;
}
export function prepareAssets() {
  if (!queue.length) return;
  const next = () => {
    queue.shift()();
    prepareAssets();
  };
  if (globalThis.requestIdleCallback) requestIdleCallback(next, { timeout: 100 });
  else setTimeout(next, 0);
}
