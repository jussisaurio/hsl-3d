import { createElement } from "lucide";
import { central, inBoardRange } from "../domain/rail-network.js";
import { timeText } from "../helsinki-time.js";
import { recordedText } from "./sky-note.js";
import { transitModes } from "./transit-modes.js";

// Scope updates to the controls we mounted. Other panels may own their
// own navigation buttons or clocks. Initial paint never issues a command.
export function installTransitControls({
  nav,
  status,
  clock,
  station,
  change,
  openBoard,
}) {
  const doc = nav.ownerDocument;
  const buttons = new Map();
  let filter = "";
  nav.setAttribute("aria-label", "Filter vehicles");
  function add(mode, style) {
    const button = doc.createElement("button");
    button.dataset.mode = mode;
    if (style) {
      button.append(createElement(style.icon));
      button.style.setProperty("--color", style.color);
      const label = doc.createElement("span");
      label.textContent = style.label;
      button.append(label);
      button.title = style.label;
    } else button.textContent = "All";
    button.setAttribute("aria-label", style?.label ?? "All vehicles");
    const total = doc.createElement("small");
    button.append(total);
    button.onclick = () => {
      select(filter === mode ? "" : mode);
      change(filter);
    };
    buttons.set(mode, { button, total, count: 0 });
    nav.append(button);
  }
  function select(mode) {
    if (!buttons.has(mode)) throw Error("Unknown transit filter " + mode);
    filter = mode;
    for (const [id, { button }] of buttons) {
      button.classList.toggle("active", id === mode);
      button.setAttribute("aria-pressed", String(id === mode));
    }
  }
  add("");
  for (const [mode, style] of Object.entries(transitModes)) add(mode, style);
  select("");
  station.onclick = openBoard;

  // Only counting the citywide fleet needs a throttle. A changed ride,
  // source or camera can invalidate the other controls on any frame.
  let nextCount = 0,
    lastSource,
    lastSecond,
    lastStatus;
  function update(now, feed, session) {
    const ready = Number.isFinite(feed.time);
    const second = ready ? Math.floor(feed.time) : undefined;
    const source = !ready ? "Loading" : feed.online ? "Live" : "Replay";
    const waiting = ready && feed.online && session.follow && session.held;
    const live = ready && feed.online && !waiting;
    const marine = live && !!session.observed?.ais;
    const text = waiting ? "Reconnecting" : marine ? "Live · AIS" : source;
    if (text !== lastStatus) {
      lastStatus = status.textContent = text;
      status.classList.toggle("live", live);
      status.classList.toggle("waiting", waiting);
      status.classList.toggle("marine", marine);
    }
    if (second !== lastSecond || source !== lastSource) {
      lastSecond = second;
      clock.textContent = !ready ? "" : (feed.online ? timeText : recordedText)(second * 1000);
    }
    if (lastSource === source && now < nextCount) return;
    lastSource = source;
    nextCount = now + 500;
    for (const item of buttons.values()) item.count = 0;
    for (const v of feed.vehicles) {
      const item = buttons.get(v.mode);
      if (item) item.count++;
    }
    buttons.get("").count = feed.vehicles.length;
    for (const { total, count } of buttons.values()) {
      const value = second === undefined ? "" : String(count);
      if (total.textContent !== value) total.textContent = value;
    }
  }

  function place(x, z, distance, blocked) {
    const hidden = blocked || !inBoardRange(central, x, z, distance);
    if (station.hidden !== hidden) station.hidden = hidden;
  }

  function dispose() {
    station.onclick = null;
    for (const { button } of buttons.values()) {
      button.onclick = null;
      button.remove();
    }
    buttons.clear();
  }

  return {
    get filter() {
      return filter;
    },
    select,
    update,
    place,
    dispose,
  };
}
