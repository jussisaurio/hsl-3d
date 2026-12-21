import {
  centralRideRadius,
  stopPreparationRange,
  stopRadius,
} from "../domain/street.js";
import { nearestStops } from "../domain/street-stop.js";

const refresh = 700;
const retryMs = 15000;
const covers = (area, x, z) =>
  area && (x - area.x) ** 2 + (z - area.z) ** 2 < refresh ** 2;

// Read only already-loaded poles. The visible atlas can always paint a
// single missing label synchronously without waiting for a worker.
export function stopLabelCache({
  registry,
  compact,
  available,
  idle,
  paint,
  host = globalThis,
  now = () => performance.now(),
}) {
  const cache = new Map();
  let pending,
    completed,
    warmed = false,
    retryAt = 0;
  function get(row) {
    const item = cache.get(row.code);
    if (
      item &&
      item.name === row.name &&
      item.mode === row.mode &&
      item.lines === row.lines
    )
      return item;
  }
  function cancel() {
    const job = pending;
    if (!job) return;
    pending = undefined;
    if (job.ticket !== undefined) host.cancelIdleCallback?.(job.ticket);
    job.controller.abort();
  }
  function prepare(x, z, distance, warm) {
    if (distance > stopPreparationRange || !registry.count) return cancel();
    if (pending && !covers(pending, x, z)) cancel();
    if (
      pending ||
      (completed?.revision === registry.revision && covers(completed, x, z))
    )
      return;
    if (!host.requestIdleCallback || !available() || now() < retryAt) return;
    const small = compact();
    warmed ||= warm || distance < stopRadius;
    if ((small && !warmed) || !idle()) return;
    const job = (pending = { x, z, controller: new AbortController() });
    job.ticket = host.requestIdleCallback(() => run(job, small));
  }
  async function run(job, small) {
    if (pending !== job) return;
    job.ticket = undefined;
    try {
      if (!idle()) return;
      const { x, z } = job,
        revision = registry.revision;
      const central = !small && x * x + z * z < 900 ** 2;
      const reach = central ? centralRideRadius + stopRadius : 2 * refresh;
      const a = central ? 0 : x,
        b = central ? 0 : z;
      const limit = small ? 128 : 448;
      const rows = nearestStops(
        registry.candidates(a, b, reach),
        a,
        b,
        reach,
      ).slice(0, limit);
      const missing = rows.filter((row) => !get(row));
      if (missing.length) {
        const { layers, palette } = await paint(missing, job.controller.signal);
        if (pending !== job || revision !== registry.revision) return;
        const byCode = new Map(layers);
        if (missing.some((row) => !byCode.has(row.code)))
          throw Error("Incomplete stop labels");
        // Publish as a single batch. Keep the current area more recent
        // than older entries when the next neighbourhood needs space.
        for (const row of rows) {
          const { code, name, mode, lines } = row;
          const item = get(row) ?? {
            name,
            mode,
            lines,
            layer: byCode.get(code),
            palette,
          };
          cache.delete(code);
          cache.set(code, item);
        }
        while (cache.size > limit) cache.delete(cache.keys().next().value);
      }
      completed = { x, z, revision };
    } catch {
      if (pending === job) retryAt = now() + retryMs;
    } finally {
      if (pending === job) pending = undefined;
    }
  }
  return { get, prepare, cancel };
}
