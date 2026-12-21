import { workerErrors } from "./worker-errors.js";
import { cabinGroups, shellRequest } from "../domain/fleet-assets.js";

const responseTimeout = 30_000;
const retryDelay = 15_000;

// Pages can start the exterior worker before the renderer loads. Its last
// task is the separately requested station geometry, which may arrive much
// later than the shells. Each request owns its own completion condition.
export function exteriorStream({ spawn, preloaded, receive }) {
  const waiting = new Set(shellRequest.modes);
  let worker, timer, landmarkResult, finish, request;
  let retried = false,
    deliveredLandmarks = false;

  function retire() {
    clearTimeout(timer);
    worker?.terminate();
    worker = undefined;
  }
  function settle(result) {
    finish?.(result);
    finish = request = landmarkResult = undefined;
    deliveredLandmarks = true;
  }
  function fail() {
    retire();
    // Vehicle shells have synchronous fallbacks. Cars and pedestrians
    // have none. Give unfinished work one new owner without delaying
    // fallback rendering or retrying a permanently unavailable worker.
    if (!retried && (waiting.size || finish)) {
      retried = true;
      start();
      return;
    }
    waiting.clear();
    settle(null);
  }
  function arm() {
    clearTimeout(timer);
    if (waiting.size || finish)
      timer = setTimeout(() => {
        // The landmark caller already waited its full fallback deadline.
        if (finish) settle(null);
        fail();
      }, responseTimeout);
    else if (deliveredLandmarks) retire();
  }
  function message({ data }) {
    if (data.kind === "landmarks") {
      if (!finish) return;
      settle(data);
    } else if (data.kind === "opening") {
      receive(data);
      return;
    } else {
      if (data.kind !== "shell" || !waiting.has(data.mode)) return;
      receive(data);
      waiting.delete(data.mode);
    }
    arm();
  }
  function start(existing) {
    try {
      const current = (worker = existing ?? spawn());
      workerErrors(current, () => {
        if (worker === current) fail();
      });
      current.onmessage = (event) => {
        if (worker === current) message(event);
      };
      for (const data of current.opening ?? []) message({ data });
      current.opening = null;
      arm();
      if (waiting.size)
        current.postMessage({ kind: shellRequest.kind, modes: [...waiting] });
      if (request && worker === current) current.postMessage(request);
    } catch {
      fail();
    }
  }
  start(preloaded);
  return {
    waitingFor: (mode) => !retried && waiting.has(mode),
    landmarks(grid) {
      if (landmarkResult) return landmarkResult;
      if (!worker || deliveredLandmarks) return null;
      const pending = new Promise((resolve) => {
        finish = resolve;
      });
      landmarkResult = pending;
      request = { kind: "landmarks", grid };
      arm();
      try {
        worker.postMessage(request);
      } catch {
        fail();
      }
      return pending;
    },
  };
}

// A worker owns the undelivered packets. Each delivery hands ownership
// to the renderer until its layers are published or rolled back. Retiring
// the worker must never cancel an unrelated shader link.
export function cabinStream({
  spawn,
  receive,
  now = () => performance.now(),
  onFailure = (mode, error) =>
    console.warn("Cabin detail unavailable", mode, error),
}) {
  const groups = new Map();
  return function prepare(group) {
    const modes = cabinGroups[group];
    if (!modes) return;
    let state = groups.get(group);
    if (!state) {
      state = { due: new Map(modes.map((mode) => [mode, 0])), busy: false };
      groups.set(group, state);
    }
    if (state.busy || !state.due.size) return;
    const time = now();
    const waiting = new Set();
    for (const [mode, after] of state.due) if (time >= after) waiting.add(mode);
    if (!waiting.size) return;
    for (const mode of waiting) state.due.delete(mode);
    state.busy = true;
    let worker,
      timer,
      stopped = false;
    function retry(mode) {
      state.due.set(mode, now() + retryDelay);
    }
    function stop() {
      if (stopped) return;
      stopped = true;
      clearTimeout(timer);
      worker?.terminate();
      for (const mode of waiting) retry(mode);
      state.busy = false;
    }
    function failed(mode, error) {
      retry(mode);
      onFailure(mode, error);
    }
    try {
      worker = spawn();
      workerErrors(worker, stop);
      worker.onmessage = ({ data }) => {
        if (stopped || data.kind !== "cabin" || !waiting.delete(data.mode))
          return;
        if (!waiting.size) stop();
        try {
          const published = receive(data);
          if (published)
            Promise.resolve(published).catch((error) =>
              failed(data.mode, error),
            );
        } catch (error) {
          failed(data.mode, error);
        }
      };
      timer = setTimeout(stop, responseTimeout);
      worker.postMessage({ kind: "cabin", modes: [...waiting] });
    } catch {
      stop();
    }
  };
}
