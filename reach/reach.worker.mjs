import { decodeShore } from "./shore.mjs";
import { decode, reachEngine } from "./reach-engine.mjs";
let engine, result, revision;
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
        legs: result.route(data.index),
        approach: result.approach(data.index),
        index: data.index,
      });
    } else throw Error("Unknown request");
  } catch (error) {
    self.postMessage({ id, action, error: error.message });
  }
};
