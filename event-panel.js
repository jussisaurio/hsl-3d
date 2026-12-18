import { eventDisplay } from "./event-display.js";
import { loadStops } from "./stop-register.js";

const state = {
  search: "Finding transmitter",
  offline: "Reconnecting",
  listening: "Listening",
  unavailable: "Unavailable",
  ended: "Trip changed",
};
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  timeStyle: "medium",
});
export function eventPanel(panel, stream, line, current, watch) {
  const host = document.createElement("details");
  host.className = "event-panel";
  host.open = true;
  host.innerHTML = `
    <summary>Live vehicle radio <output></output></summary>
    <ol aria-label="Recent vehicle events"></ol>
    <p>HSL HFP · Helsinki time · Last 3 min from opening. Coverage varies. ACK acknowledges a priority request. It does not confirm a green light. NAK is a negative reply.</p>`;
  panel.append(host);
  const list = host.querySelector("ol"),
    status = host.querySelector("output");
  const log = [];
  let names,
    closed = false,
    loading = false,
    unwatch,
    timer,
    mode = "search";
  function draw(event) {
    status.textContent = state[mode];
    status.dataset.link = mode;
    const rows = eventDisplay(log, event, Date.now(), names);
    list.replaceChildren();
    if (!rows.length) {
      const empty = document.createElement("li");
      empty.textContent =
        mode === "unavailable"
          ? "Events unavailable for this trip."
          : mode === "ended"
            ? "Live session ended."
            : "Waiting for a stop, door or traffic signal report…";
      list.append(empty);
      return;
    }
    for (const row of rows.slice(0, 12)) {
      const item = document.createElement("li");
      item.dataset.kind = row.kind;
      item.innerHTML = "<time></time><b></b><em></em>";
      item.querySelector("time").textContent = clock.format(row.at);
      item.querySelector("b").textContent = row.title;
      item.querySelector("em").textContent = row.detail;
      list.append(item);
    }
    if (!loading && log.some((e) => e.stop)) {
      loading = true;
      loadStops()
        .then((stops) => {
          if (closed) return;
          names = new Map(
            stops.map((s) => [Number(s.id), s.name + " · " + s.code]),
          );
          draw();
        })
        .catch(() => {});
    }
  }
  function stop() {
    unwatch?.();
    unwatch = null;
    clearInterval(timer);
    document.removeEventListener("visibilitychange", sync);
  }
  function sync() {
    if (!current(line) || mode === "ended" || mode === "unavailable") {
      stop();
      if (mode !== "unavailable") mode = "ended";
      log.length = 0;
      draw();
    } else if (document.hidden) {
      unwatch?.();
      unwatch = null;
      mode = "offline";
    } else if (!unwatch) {
      mode = "search";
      draw();
      unwatch = watch(stream, line, (packet) => {
        if (!current(line)) return sync();
        mode = packet.status;
        if (mode === "ended" || mode === "unavailable") return sync();
        draw(packet.event);
      });
    } else if (log.length && log[0].at < Date.now() - 180000) draw();
  }
  timer = setInterval(sync, 1000);
  document.addEventListener("visibilitychange", sync);
  sync();
  return () => {
    closed = true;
    stop();
  };
}
