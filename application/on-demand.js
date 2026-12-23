// Load an optional feature the first time it has something to show. Calls
// made while it loads collapse into the latest one. A failed request is
// retried after a pause, so one lost chunk does not cost a request a frame.
export function onDemand(load, { needed, ready, retry = 5000, now = Date.now }) {
  let run, latest, pending = false, failed = -Infinity;
  return (...args) => {
    if (run) return run(...args);
    latest = args;
    if (pending || !needed(...args) || now() - failed < retry) return;
    pending = true;
    load().then((feature) => {
      run = feature;
      run(...latest);
      ready?.();
    }).catch((error) => {
      failed = now();
      console.warn("Feature unavailable", error);
    }).finally(() => { pending = false; });
  };
}
