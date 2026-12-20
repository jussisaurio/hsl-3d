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

// A failed tram build must not discard a bus already delivered by the
// same worker. Retry only missing modes on the next demand after cooldown.
export function cabinStream({ spawn, receive, now = () => performance.now() }) {
  const groups = new Map();
  return function prepare(group) {
    let state = groups.get(group);
    if (!state) {
      state = { missing: new Set(cabinGroups[group]), retryAfter: 0 };
      groups.set(group, state);
    }
    if (!state.missing.size || state.busy || now() < state.retryAfter) return;
    state.busy = true;
    let worker,
      timer,
      stopped = false;
    function stop() {
      if (stopped) return;
      stopped = true;
      clearTimeout(timer);
      worker?.terminate();
      state.busy = false;
      if (state.missing.size) state.retryAfter = now() + retryDelay;
    }
    try {
      worker = spawn();
      workerErrors(worker, stop);
      worker.onmessage = ({ data }) => {
        if (stopped || data.kind !== "cabin" || !state.missing.has(data.mode))
          return;
        try {
          receive(data);
          state.missing.delete(data.mode);
          if (!state.missing.size) stop();
        } catch (error) {
          stop();
          throw error;
        }
      };
      timer = setTimeout(stop, responseTimeout);
      worker.postMessage({ kind: "cabin", modes: [...state.missing] });
    } catch {
      stop();
    }
  };
}
