import { decodeShore } from "./shore.mjs";
import { decode, reachEngine } from "./reach-engine.mjs";
import { together } from "./meeting.mjs";
let engine, result, second, revision, request, alternatives;
function compute(query) {
  const a = engine.compute({ ...query, meetup: !!query.friend });
  const b = query.friend
    ? engine.compute({ ...query, ...query.friend, meetup: true })
    : null;
  return { a, b, arrivals: b ? together(a.arrivals, b.arrivals) : a.arrivals };
}
// Retain just the two additional arrival arrays, never the alternative path
// trees. Subsequent platform changes reuse the same departure snapshot.
function compare(index) {
  alternatives ??= [0, 30, 60].map((delay) => {
    if (delay === request.delay) return null;
    const at = request.at + (delay - request.delay) * 60000;
    if (at < engine.first || at >= engine.last) return null;
    return compute({ ...request, at }).arrivals;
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
      const { a, b, arrivals } = compute(data);
      result = a;
      second = b;
      request = { delay: 0, ...data };
      alternatives = null;
      revision = id;
      const pair = b ? [a.arrivals, b.arrivals] : null;
      self.postMessage(
        { id, action, arrivals, pair, offshore: a.offshore || !!b?.offshore },
        [arrivals.buffer, ...(pair ?? []).map((t) => t.buffer)],
      );
    } else if (action === "route") {
      if (!result || revision !== data.revision)
        throw Error("New search in progress");
      self.postMessage({
        id,
        action,
        times: request.reverse ? null : compare(data.index),
        legs: data.hidden ? null : result.route(data.index),
        approach: data.hidden ? null : result.approach(data.index),
        friend:
          !data.hidden && second
            ? {
                legs: second.route(data.index),
                approach: second.approach(data.index),
              }
            : null,
        index: data.index,
      });
    } else throw Error("Unknown request");
  } catch (error) {
    self.postMessage({ id, action, error: error.message });
  }
};
