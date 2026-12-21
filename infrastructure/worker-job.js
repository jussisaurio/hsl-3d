import { workerErrors } from "./worker-errors.js";
// One worker, one result. Keep the static Worker URL and the recovery
// strategy with the caller. A missing input means the worker starts itself.
const jobTimeoutMs = 30_000;

export async function workerJob(spawn, input, transfer = [], signal) {
  signal?.throwIfAborted();
  const worker = spawn();
  let deadline, abort;
  try {
    return await new Promise((resolve, reject) => {
      if (signal) {
        abort = () => reject(signal.reason);
        signal.addEventListener("abort", abort, { once: true });
        signal.throwIfAborted();
      }
      worker.onmessage = ({ data }) => resolve(data);
      workerErrors(worker, reject);
      deadline = setTimeout(
        () => reject(Error("Worker job timed out")),
        jobTimeoutMs,
      );
      // Traffic starts its worker while the route download is in flight.
      // Other jobs transfer ownership synchronously.
      if (input instanceof Promise) {
        input
          .then((data) => {
            if (worker.onmessage && !signal?.aborted)
              worker.postMessage(data, transfer);
          })
          .catch(reject);
      } else if (input !== undefined) worker.postMessage(input, transfer);
    });
  } finally {
    if (abort) signal.removeEventListener("abort", abort);
    clearTimeout(deadline);
    worker.onmessage = null;
    workerErrors(worker, null);
    worker.terminate();
  }
}
