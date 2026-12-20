// Some browsers dispatch messageerror without exposing an onmessageerror
// property on Worker. Assigning that property silently misses the event.
// A worker has one error owner, including across the Pages startup handoff.
export function workerErrors(worker, handle) {
  if (worker.onerror) worker.removeEventListener("messageerror", worker.onerror);
  worker.onerror = handle;
  if (handle) worker.addEventListener("messageerror", handle);
}
