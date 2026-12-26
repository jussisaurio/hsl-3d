import { workerErrors } from "./worker-errors.js";
import { cabinGroups, shellRequest } from "../domain/fleet-assets.js";

const responseTimeout = 30_000;
const retryDelay = 15_000;

// Pages can start the exterior worker before the renderer loads. A stream asks
// for its `parts` once and retires its worker with the last of them.
export function exteriorStream({ spawn, preloaded, receive, parts = shellRequest }) {
  const waiting = new Set(parts.modes);
  let worker, timer, retried = false;

  function retire() {
    clearTimeout(timer);
    worker?.terminate();
    worker = undefined;
  }
  function fail() {
    retire();
    // Vehicle shells have synchronous fallbacks. Cars and pedestrians
    // have none. Give unfinished work one new owner without delaying
    // fallback rendering or retrying a permanently unavailable worker.
    if (!retried && waiting.size) {
      retried = true;
      start();
      return;
    }
    waiting.clear();
  }
  function arm() {
    clearTimeout(timer);
    if (waiting.size) timer = setTimeout(fail, responseTimeout);
    else retire();
  }
  function message({ data }) {
    if (data.kind === "opening") {
      receive(data);
      return;
    }
    if (data.kind !== "shell" || !waiting.has(data.mode)) return;
    receive(data);
    waiting.delete(data.mode);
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
        current.postMessage({ kind: parts.kind, modes: [...waiting] });
    } catch {
      fail();
    }
  }
  start(preloaded);
  return { waitingFor: (mode) => !retried && waiting.has(mode) };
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
  // All of a group, or only one mode of it.
  function prepare(group, only) {
    const modes = cabinGroups[group];
    if (!modes) return;
    let state = groups.get(group);
    if (!state) {
      state = { due: new Map(modes.map((mode) => [mode, 0])) };
      groups.set(group, state);
    }
    if (!state.due.size) return;
    const time = now();
    const waiting = new Set();
    // What is under way is not due, so a second worker never makes it again.
    for (const [mode, after] of state.due)
      if (time >= after && (!only || mode === only)) waiting.add(mode);
    if (!waiting.size) return;
    for (const mode of waiting) state.due.delete(mode);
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
  }
  // One that was delivered has been let go: the next call sends for it once more.
  prepare.again = (group, mode) => { groups.get(group)?.due.set(mode, 0); };
  return prepare;
}
