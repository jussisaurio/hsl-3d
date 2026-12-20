import { workerErrors } from "./worker-errors.js";
// One worker, one result. Keep the static Worker URL and the recovery
// strategy with the caller. A missing input means the worker starts itself.
const jobTimeoutMs = 30_000;

export async function workerJob(spawn, input, transfer = []) {
  const worker = spawn();
  let deadline;
  try {
    return await new Promise((resolve, reject) => {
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
            if (worker.onmessage) worker.postMessage(data, transfer);
          })
          .catch(reject);
      } else if (input !== undefined) worker.postMessage(input, transfer);
    });
  } finally {
    clearTimeout(deadline);
    worker.onmessage = null;
    workerErrors(worker, null);
    worker.terminate();
  }
}
