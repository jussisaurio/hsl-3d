import { workerErrors } from "./worker-errors.js";
// One outstanding path per Walk session. A healthy worker retains its
// district graph between directions. Retire a failed or busy worker before
// replacing it so a late reply cannot touch the next route.
export function createFootRouter({
  spawn = () =>
    new Worker(new URL("../foot-route.worker.js", import.meta.url), {
      type: "module",
    }),
  schedule = setTimeout,
  unschedule = clearTimeout,
} = {}) {
  let worker,
    pending,
    timer,
    serial = 0;
  function retire(error) {
    unschedule(timer);
    const previous = pending;
    pending = undefined;
    if (worker) {
      worker.onmessage = null;
      workerErrors(worker, null);
      worker.terminate();
      worker = undefined;
    }
    if (error) previous?.reject(error);
    else previous?.resolve();
  }
  function cancel() {
    if (pending) retire();
  }
  function connect() {
    const source = spawn();
    worker = source;
    workerErrors(source, () => {
      if (worker === source) retire(Error("Foot route worker unavailable"));
    });
    source.onmessage = ({ data }) => {
      if (worker !== source || !pending || data?.id !== pending.id) return;
      if (data.failed) return retire(Error("Foot route sheet unavailable"));
      const { resolve } = pending;
      pending = undefined;
      unschedule(timer);
      timer = schedule(() => {
        if (worker === source && !pending) retire();
      }, 45000);
      resolve(data.path);
    };
  }
  function route(query) {
    cancel();
    unschedule(timer);
    return new Promise((resolve, reject) => {
      const id = ++serial;
      pending = { id, resolve, reject };
      try {
        if (!worker) connect();
        timer = schedule(() => {
          if (pending?.id === id) retire(Error("Foot route timed out"));
        }, 12000);
        worker.postMessage({ ...query, id });
      } catch (error) {
        retire(error);
      }
    });
  }
  return { route, cancel, close: () => retire() };
}
