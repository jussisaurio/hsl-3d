import { decodeShore } from "./shore.mjs";
import { decode, reachEngine } from "./reach-engine.mjs";
let engine, result, revision, request, alternatives;
// Retain just the two additional arrival arrays, never the alternative path
// trees. Subsequent platform changes reuse the same departure snapshot.
function compare(index) {
  alternatives ??= [0, 30, 60].map((delay) => {
    if (delay === request.delay) return null;
    const at = request.at + (delay - request.delay) * 60000;
    if (at < engine.first || at >= engine.last) return null;
    return engine.compute({ ...request, at }).arrivals;
  });
  return alternatives.map((a) => a?.[index] ?? null);
}
self.onmessage = async ({ data }) => {
  const { id, action } = data;
  try {
    if (action === "init") {
      if (engine) throw Error("Already initialized");
      async function load(url) {
        const response = await fetch(url, {
          credentials: "omit",
          referrerPolicy: "no-referrer",
          signal: AbortSignal.timeout(30000),
        });
        if (!response.ok) throw Error("Schedule unavailable");
        return response.arrayBuffer();
      }
      const [schedule, packed] = await Promise.all([
        load(data.url).then(decode),
        load(data.shore),
      ]);
      engine = reachEngine(schedule, await decodeShore(packed, schedule));
      const { first, last, stops, version } = engine;
      self.postMessage({ id, action, first, last, stops, version });
    } else if (action === "search") {
      result = engine.compute(data);
      request = { delay: 0, ...data };
      alternatives = null;
      revision = id;
      const { arrivals } = result;
      self.postMessage({ id, action, arrivals, offshore: result.offshore }, [
        arrivals.buffer,
      ]);
    } else if (action === "route") {
      if (!result || revision !== data.revision)
        throw Error("New search in progress");
      self.postMessage({
        id,
        action,
        times: compare(data.index),
        legs: data.hidden ? null : result.route(data.index),
        approach: data.hidden ? null : result.approach(data.index),
        index: data.index,
      });
    } else throw Error("Unknown request");
  } catch (error) {
    self.postMessage({ id, action, error: error.message });
  }
};
