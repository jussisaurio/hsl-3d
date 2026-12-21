import { workerErrors } from "./infrastructure/worker-errors.js";
import { seedHours } from "./helsinki-time.js";
export function primeHours() {
  // Load the formatter while waiting for the network. A slow, unsupported
  // or failed worker always falls back to localHour on demand.
  if (typeof Worker === "undefined") return;
  let worker, timer;
  const close = () => {
    clearTimeout(timer);
    if (!worker) return;
    workerErrors(worker, null);
    worker.onmessage = null;
    worker.terminate();
    worker = undefined;
  };
  try {
    worker = new Worker(new URL("./clock.worker.js", import.meta.url), {
      type: "module",
    });
    workerErrors(worker, close);
    timer = setTimeout(close, 15000);
    worker.onmessage = ({ data }) => {
      if (!worker) return;
      seedHours(data.hours);
      if (data.done) close();
    };
    return (start, end) => {
      try {
        worker?.postMessage([start, end]);
      } catch {
        close();
      }
    };
  } catch {
    close();
  }
}
