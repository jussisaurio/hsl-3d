import { workerErrors } from "./worker-errors.js";

const timeout = 30000;

// Exactly one owner of the transferable buffer. Do not expose it while
// the worker is starting, computing, or after a transport failure.
export function trafficChannel(worker, routes, step) {
  let phase = "starting",
    sequence = 0,
    state,
    timer,
    deadline;
  function fail() {
    if (phase === "failed") return;
    phase = "failed";
    clearTimeout(timer);
    state = undefined;
    worker.onmessage = null;
    workerErrors(worker, null);
    worker.terminate();
  }
  // Keep a single wakeup across consecutive predictions. A new frame
  // extends the deadline without allocating a timer on every dispatch.
  function check() {
    timer = undefined;
    if (phase === "ready" || phase === "failed") return;
    const remaining = deadline - performance.now();
    if (remaining <= 0) fail();
    else timer = setTimeout(check, remaining);
  }
  function arm() {
    deadline = performance.now() + timeout;
    timer ??= setTimeout(check, timeout);
  }
  worker.onmessage = ({ data }) => {
    if (phase === "failed") return;
    if (phase === "starting") {
      if (data !== null) return fail();
      state = step.allocate();
    } else {
      if (
        phase !== "pending" ||
        data?.sequence !== sequence ||
        !step.validResult(data.state)
      )
        return fail();
      state = data.state;
    }
    phase = "ready";
  };
  workerErrors(worker, fail);
  try {
    arm();
    worker.postMessage({ routes });
  } catch {
    fail();
  }
  function send(request) {
    if (phase !== "ready") throw Error("Traffic buffer unavailable");
    request.state = state;
    request.sequence = ++sequence;
    const transfer = [state.buffer];
    phase = "pending";
    state = undefined;
    try {
      arm();
      worker.postMessage(request, transfer);
    } catch {
      fail();
    }
  }
  return {
    send,
    close: fail,
    get buffer() {
      return state;
    },
    get failed() {
      return phase === "failed";
    },
  };
}
