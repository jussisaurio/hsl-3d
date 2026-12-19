import { freshBoard, modelFor, readBoard, timeline } from "./port-calls.js";

const local = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const date = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  day: "2-digit",
  month: "short",
});
export const portTime = (at, now) =>
  (date.format(at) === date.format(now) ? "" : date.format(at) + " ") +
  local.format(at);
const element = (type, txt) => {
  const el = document.createElement(type);
  if (txt) el.textContent = txt;
  return el;
};

export function portPanel(
  section,
  models,
  select,
  viewBerth,
  chart,
  callPanel,
) {
  const status = section.querySelector('[role="status"]'),
    list = section.querySelector(".port-list");
  let board,
    controller,
    attempt = 0,
    stale = true,
    rendered,
    source,
    stamp,
    slots = [];
  function announce(message) {
    if (status.textContent !== message) status.textContent = message;
  }
  function clear() {
    list.replaceChildren();
    rendered = source = undefined;
    slots = [];
  }
  function draw(now) {
    if (!freshBoard(board, now)) {
      if (!stale) clear();
      stale = true;
      announce(
        controller
          ? "Reading Helsinki port calls…"
          : "No recent port board · retrying",
      );
      return;
    }
    stale = false;
    // Reuse focused controls while AIS reports and vessel positions change.
    const minute = Math.floor(now / 60000);
    if (board !== source || minute !== stamp) {
      const events = timeline(board.calls, now);
      const signature = date.format(now) + JSON.stringify(events);
      if (signature !== rendered) {
        clear();
        for (const event of events) {
          const { call, arrival, actual } = event;
          const row = element("li"),
            heading = element("strong", call.name);
          const destination = arrival ? call.from : call.to;
          const kind = actual
            ? arrival
              ? "Arrived"
              : "Departed"
            : arrival
              ? "Est. arrival"
              : "Est. departure";
          const when = element(
            "span",
            portTime(event.time, now) + " · " + kind,
          );
          if (actual) when.className = "port-actual";
          const route = destination
            ? (arrival ? "From " : "Next port ") + destination
            : "";
          const details = element(
            "small",
            [route, call.port, call.berth].filter(Boolean).join(" · "),
          );
          const button = element("button", "Find ship");
          button.type = "button";
          button.setAttribute(
            "aria-label",
            "Find " + call.name + " on the map now",
          );
          button.onclick = () => {
            const t = Date.now();
            if (!section.open || !slots.some((s) => s.button === button))
              return;
            const track = freshBoard(board, t) && modelFor(call, models(), t);
            if (track) {
              select(track);
              section.open = false;
            } else draw(t);
          };
          row.append(heading, when, details, button);
          if (call.quay && viewBerth) {
            const spot = element("button", "View berth");
            spot.type = "button";
            spot.setAttribute(
              "aria-label",
              "View berth " + call.berth + " for " + call.name,
            );
            spot.onclick = () => {
              if (!section.open || !slots.some((s) => s.button === button))
                return;
              const t = Date.now();
              if (!freshBoard(board, t)) return draw(t);
              viewBerth(call.quay);
              section.open = false;
            };
            row.append(spot);
          }
          list.append(row);
          slots.push({ button, call });
        }
        rendered = signature;
      }
      stamp = minute;
      source = board;
    }
    for (const { button, call } of slots) {
      const visible = !!modelFor(call, models(), now);
      if (button.hidden === visible) button.hidden = !visible;
    }
    announce(
      (slots.length
        ? slots.length + (slots.length === 1 ? " movement" : " movements")
        : "No movements in this window") +
        " · Checked " +
        local.format(board.checked) +
        (board.sourceTime ? " · Feed " + local.format(board.sourceTime) : ""),
    );
  }
  function update() {
    if (document.hidden) return;
    if (!section.open && !chart?.open && !callPanel?.open) {
      if (controller || slots.length || attempt) pause();
      return;
    }
    const now = Date.now();
    if (now >= attempt && !controller) {
      // The reader owns the network cooldown. A rapid reopening may see
      // an aborted request's cooldown but should not wait two full minutes.
      attempt = now + 5000;
      const task = (controller = new AbortController());
      readBoard(task.signal)
        .then((result) => {
          if (controller === task && result) {
            board = result;
            attempt = Math.max(attempt, result.checked + 120000);
          }
        })
        .catch(() => {})
        .finally(() => {
          if (controller === task) {
            controller = null;
            if (section.open) draw(Date.now());
          }
        });
    }
    if (section.open) draw(now);
  }
  function pause() {
    controller?.abort();
    controller = null;
    attempt = 0;
    clear();
  }
  section.ontoggle = update;
  return {
    update,
    get loading() {
      return !!controller;
    },
    current(now) {
      return freshBoard(board, now) ? board : null;
    },
    pause,
    dispose() {
      pause();
      section.ontoggle = null;
    },
  };
}
