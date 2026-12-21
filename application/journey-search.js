import { itinerary } from "../domain/journey.js";
import { unproject } from "../domain/grid.js";

// Take a value snapshot even for a moving map/vehicle origin. Only persist
// what is needed to reproduce the query and distinguish the chosen platforms.
function point(value) {
  if (!value) return null;
  const { x, z, name, code, platform } = value;
  if (
    !Number.isFinite(x) ||
    !Number.isFinite(z) ||
    typeof name !== "string" ||
    !name ||
    (code != null && typeof code !== "string") ||
    (platform != null &&
      typeof platform !== "string" &&
      !Number.isFinite(platform))
  )
    throw Error("Invalid journey point");
  return Object.freeze({ x, z, name, code, platform });
}

export function createJourneySearch({ start, destination, recovery, request }) {
  // The existing reload format is an ordered pair, including older records
  // written before platform labels were saved.
  if (recovery) {
    const pair = recovery.data;
    if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(Boolean))
      throw Error("Invalid journey recovery");
    [start, destination] = pair;
  }
  let from = point(start),
    to = point(destination),
    pending;
  if (!from) throw Error("Missing journey origin");
  const origin = from;

  function cancel() {
    const job = pending;
    pending = undefined;
    job?.abort();
  }
  function select(side, value) {
    const next = point(value);
    if (side === "from") from = next;
    else if (side === "to") to = next;
    else throw Error("Unknown journey field");
    cancel();
  }
  function swap() {
    [from, to] = [to, from];
    cancel();
  }
  function ready() {
    return !!(from && to && !pending);
  }
  async function search() {
    if (!ready()) return;
    const job = (pending = new AbortController());
    const target = to;
    try {
      const routes = await request(
        [...unproject(from.x, from.z), ...unproject(to.x, to.z)],
        job.signal,
      );
      if (job !== pending) return;
      if (!Array.isArray(routes)) throw Error("Invalid journey response");
      return { routes: routes.map(itinerary).filter(Boolean), target };
    } catch (error) {
      if (job !== pending) return;
      if (error?.minimum) return { minimum: error.minimum };
      return {
        failure:
          error?.message === "429"
            ? "limited"
            : error?.message === "update_server"
              ? "updating"
              : "unavailable",
      };
    } finally {
      if (job === pending) pending = undefined;
    }
  }
  return {
    select,
    swap,
    search,
    cancel,
    ready,
    origin,
    get from() {
      return from;
    },
    get to() {
      return to;
    },
    recoveryData() {
      if (!from || !to) throw Error("Incomplete journey");
      return [from, to];
    },
  };
}
