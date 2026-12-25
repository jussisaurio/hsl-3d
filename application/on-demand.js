// Load an optional feature the first time it has something to show. Calls
// made while it loads collapse into the latest one. A failed request is
// retried after a pause, so one lost chunk does not cost a request a frame.
// `prepare` loads ahead of the first use.
export function onDemand(load, { needed, ready, retry = 5000, now = Date.now }) {
  let run, latest, pending, failed = -Infinity;
  function draw(...args) {
    if (run) return run(...args);
    latest = args;
    if (needed(...args)) prepare();
  }
  function prepare() {
    if (run || pending || now() - failed < retry) return pending;
    return pending = load().then((feature) => {
      run = feature;
      if (latest) run(...latest);
      ready?.();
    }).catch((error) => {
      failed = now();
      console.warn("Feature unavailable", error);
    }).finally(() => { pending = undefined; });
  }
  draw.prepare = prepare;
  return draw;
}
