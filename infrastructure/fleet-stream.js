import { workerErrors } from "./worker-errors.js";
import { cabinGroups, shellRequest } from "../domain/fleet-assets.js";

const responseTimeout = 30_000;
const retryDelay = 15_000;

// Pages can start the exterior worker before the renderer loads. Its last
// task is the separately requested station geometry, which may arrive much
// later than the shells. Each request owns its own completion condition.
export function exteriorStream({ spawn, preloaded, receive }) {
  const waiting = new Set(shellRequest.modes);
  let worker, timer, landmarkResult, finish;
  function stop(result = null) {
    clearTimeout(timer);
    worker?.terminate();
    worker = undefined;
    waiting.clear();
    landmarkResult = undefined;
    finish?.(result);
    finish = undefined;
  }
  function arm() {
    clearTimeout(timer);
    timer = setTimeout(() => stop(), responseTimeout);
  }
  function message({ data }) {
    if (!worker) return;
    if (data.kind === "landmarks") {
      if (finish) stop(data);
      return;
    }
    if (data.kind === "opening") return receive(data);
    if (data.kind !== "shell" || !waiting.delete(data.mode)) return;
    if (waiting.size || finish) arm();
    else clearTimeout(timer);
    receive(data);
  }
  try {
    worker = preloaded ?? spawn();
    workerErrors(worker, () => stop());
    worker.onmessage = message;
    for (const data of worker.opening ?? []) message({ data });
    worker.opening = null;
    arm();
    worker.postMessage(shellRequest);
  } catch {
    stop();
  }
  return {
    waitingFor: (mode) => waiting.has(mode),
    landmarks(grid) {
      if (landmarkResult) return landmarkResult;
      if (!worker) return null;
      const pending = new Promise((resolve) => {
        finish = resolve;
      });
      landmarkResult = pending;
      arm();
      try {
        worker.postMessage({ kind: "landmarks", grid });
      } catch {
        stop();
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
