import { streetMode } from "./domain/transit-modes.js";
// The recorder and the driver can be open at once. Keep the existing
// single worker subscription until both leave the selected journey.
export function sharedRadio(connect) {
  let current;
  return (v, line, update) => {
    if (
      current &&
      (current.id !== v.id || current.mode !== v.mode || current.line !== line)
    ) {
      const old = current;
      current = undefined;
      old.off();
      for (const listener of old.listeners) listener({ status: "ended" });
    }
    const sub = (current ??= {
      id: v.id,
      mode: v.mode,
      line,
      listeners: new Set(),
    });
    sub.listeners.add(update);
    if (!sub.off) {
      sub.off = connect(v, line, (packet) => {
        if (current !== sub) return;
        sub.status = packet.status;
        for (const listener of sub.listeners) listener(packet);
      });
    } else if (sub.status) {
      // Only replay link status to a new consumer, never old events.
      queueMicrotask(() => {
        if (current === sub && sub.listeners.has(update))
          update({ status: sub.status });
      });
    }
    return () => {
      sub.listeners.delete(update);
      if (current === sub && !sub.listeners.size) {
        current = undefined;
        sub.off();
      }
    };
  };
}

// Worker events are live. The cab follows the three-second buffered
// position clock. Request numbers wrap, so only pair within 10 seconds.
// Equal stamps occur frequently, sometimes reply first on the wire.
export function priorityDisplay(watch, page) {
  const events = [];
  let off, id, mode, line, ended;
  function clear() {
    off?.();
    off = id = mode = line = undefined;
    events.length = 0;
    ended = false;
  }
  page.addEventListener("visibilitychange", clear);
  function receive({ status, event }) {
    if (
      status === "offline" ||
      status === "ended" ||
      status === "unavailable"
    ) {
      events.length = 0;
      ended = status !== "offline";
    }
    if (ended || !(event?.kind === "tlr" || event?.kind === "tla")) return;
    if (
      events.some(
        (e) => e.kind === event.kind && e.id === event.id && e.at === event.at,
      )
    )
      return;
    // A delayed request can supply the group for an already seen reply.
    if (event.kind === "tlr")
      for (const e of events) {
        if (e.kind === "tla" && e.id === event.id && e.at >= event.at)
          e.display = undefined;
      }
    events.push({ ...event });
    events.sort(
      (a, b) =>
        a.at - b.at || Number(a.kind === "tla") - Number(b.kind === "tla"),
    );
    if (events.length > 32) events.shift();
  }
  return (v, time) => {
    if (!v || page.hidden || !streetMode(v.mode)) {
      if (off) clear();
      return;
    }
    if (id !== v.id || mode !== v.mode || line !== v.line) {
      clear();
      id = v.id;
      mode = v.mode;
      line = v.line;
      off = watch(v, line, receive);
    }
    if (ended || !events.length || !Number.isFinite(time)) return;
    const now = time * 1000;
    while (events.length && events[0].at < now - 20000) events.shift();
    let i = events.length - 1;
    while (i >= 0 && events[i].at > now) i--;
    const last = events[i];
    if (!last || now - last.at >= 10000) return;
    if (!last.display) {
      let request = last;
      const reply = last.kind === "tla";
      if (reply) {
        while (--i >= 0) {
          const e = events[i];
          if (e.kind === "tlr" && e.id === last.id) {
            if (e.level !== "norequest" && last.at - e.at <= 10000) request = e;
            break;
          }
        }
      }
      const suppressed = request.level === "norequest";
      const code = reply
        ? last.decision
        : suppressed
          ? "SKIP"
          : request.level === "high"
            ? "HIGH"
            : "REQ";
      const group = request.group != null ? "G" + request.group + " " : "";
      const description = reply
        ? last.decision === "ACK"
          ? "acknowledged"
          : "negative reply"
        : suppressed
          ? "not requested"
          : request.level === "high"
            ? "high request"
            : "requested";
      last.display = {
        label: "TLP " + group + code,
        text: "Priority " + description,
      };
    }
    return last.display;
  };
}
