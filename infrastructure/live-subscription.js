import { workerErrors } from "./worker-errors.js";
import { pageActivity } from "../suspension.js";

const hiddenGrace = 20000;
const retryDelay = 15000;

// The fleet and selected service share one page-lifetime worker. A watch
// belongs to a service request, independently of any worker generation.
export function liveSubscription(spawn, receive) {
  let source,
    timer,
    hiddenSince,
    state,
    selection,
    token = 0;
  function retire() {
    const old = source;
    source = undefined;
    if (old) {
      workerErrors(old, null);
      old.onmessage = null;
      old.terminate();
    }
  }
  function failed() {
    retire();
    clearTimeout(timer);
    if (state === "active") timer = setTimeout(start, retryDelay);
    selection?.update({ status: "offline" });
  }
  function send() {
    try {
      source?.postMessage(selection?.request ?? null);
    } catch {
      failed();
    }
  }
  function watch(stream, line, update) {
    const request = { id: stream.id, mode: stream.mode, line, token: ++token };
    selection = { request, update };
    send();
    return () => {
      if (selection?.request !== request) return;
      selection = undefined;
      send();
    };
  }
  function start() {
    if (source || state !== "active") return;
    try {
      const current = (source = spawn());
      workerErrors(current, () => {
        if (source === current) failed();
      });
      current.onmessage = ({ data }) => {
        if (source !== current) return;
        if (Array.isArray(data)) receive(data);
        else if (selection && data?.token === selection.request.token)
          selection.update(data);
      };
    } catch {
      failed();
      return;
    }
    if (selection) send();
  }
  function stop() {
    if (!source) return;
    retire();
    selection?.update({ status: "offline" });
  }
  function connect() {
    if (state) return;
    pageActivity((next) => {
      state = next;
      clearTimeout(timer);
      if (next === "hidden") {
        hiddenSince = Date.now();
        if (source) timer = setTimeout(stop, hiddenGrace);
        return;
      }
      // A sleeping device can return before the queued timer fires.
      if (
        next === "suspended" ||
        (hiddenSince != null && Date.now() - hiddenSince >= hiddenGrace)
      )
        stop();
      hiddenSince = undefined;
      start();
    });
  }
  return { connect, watch };
}
