import { eventDisplay, seconds } from "./event-display.js";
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
    <section class="stop-clock" hidden aria-label="Latest timed stop">
      <strong></strong><div class="stop-times"></div>
      <div class="stop-span" aria-hidden="true"></div>
      <div class="stop-totals"></div>
    </section>
    <ol aria-label="Recent vehicle events"></ol>
    <p>HSL HFP · Helsinki time · Last 3 min from opening. Gold shows matched door openings between arrival and leaving the stop area. Reports can be missing. Reply times compare HSL timestamps. ACK acknowledges a priority request. It does not confirm a green light. NAK is a negative reply.</p>`;
  panel.append(host);
  const list = host.querySelector("ol"),
    status = host.querySelector("output");
  const log = [];
  const card = host.querySelector(".stop-clock");
  function showVisit(visit) {
    card.hidden = !visit;
    if (!visit) return;
    const { arrival, departure, intervals, total, name } = visit;
    const span = departure - arrival;
    card.querySelector("strong").textContent = name;
    card.querySelector(".stop-times").textContent =
      clock.format(arrival) + " → " + clock.format(departure);
    const bar = card.querySelector(".stop-span");
    bar.replaceChildren();
    for (const [from, to] of intervals) {
      const strip = document.createElement("i");
      strip.style.left = ((from - arrival) * 100) / span + "%";
      strip.style.width = ((to - from) * 100) / span + "%";
      bar.append(strip);
    }
    const totals = card.querySelector(".stop-totals");
    const doors = document.createElement("b");
    doors.textContent =
      seconds(total) +
      " open" +
      (intervals.length > 1 ? " (" + intervals.length + "×)" : "");
    totals.replaceChildren(doors, seconds(span) + " to exit area");
  }
  let session = 0,
    names,
    closed = false,
    loading = false,
    unwatch,
    timer,
    mode = "search";
  function draw(event) {
    status.textContent = state[mode];
    status.dataset.link = mode;
    const rows = eventDisplay(log, event, Date.now(), names);
    showVisit(rows.find((row) => row.visit)?.visit);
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
      session++;
      draw();
      unwatch = watch(stream, line, (packet) => {
        if (!current(line)) return sync();
        mode = packet.status;
        // Never join a close or departure across an unobserved gap.
        if (mode === "offline") session++;
        if (mode === "ended" || mode === "unavailable") return sync();
        draw(packet.event && { ...packet.event, session });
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
