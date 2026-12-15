// Dev and standalone builds use Vite's normal worker bundle. Pages emits
// the worker in the same Rollup graph so both contexts reuse geometry code.
export function cabinWorker() {
  return new Worker(new URL("./cabin.worker.js", import.meta.url), { type: "module" });
}
