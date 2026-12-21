import { stopReference } from "../domain/stop-reference.js";
import { atCentralPlatform } from "../domain/rail-network.js";
import { element } from "./finder-elements.js";
import { sightings, siblings } from "../stop-search.js";
import { serviceLabel } from "../platform-search.js";

// One stop owns its UI, map marker, refresh timer and optional departures
// subscription. Switching platforms must retire all four together.
export function mountStopWatch({
  stop: s,
  beforeStop,
  boarding,
  viewport,
  index,
  state,
  colors,
  translations,
  saved,
  input,
  railButton,
  planner,
  endpoint,
  services,
  watchStop,
  clear,
}) {
  const { code, name, mode, lines, x, z } = s;
  const station = s.platform !== undefined;
  const ref = stopReference(s);
  let disposed = false,
    stopBoard;
  const card = element("section");
  card.id = "stop-watch";
  card.className = "glass";
  card.setAttribute("aria-label", "Stop watch");
  const close = element("button", "×"),
    title = element("button"),
    heading = element("strong", name);
  close.className = "dismiss";
  close.setAttribute("aria-label", "Close stop watch");
  close.onclick = () => {
    if (!disposed) clear();
  };
  title.title = "Recenter on " + code;
  title.className = "pole";
  title.append(
    element("b", mode.toUpperCase() + " · " + code),
    heading,
    element("span", (s.platform ? "Track " + s.platform + " · " : "") + lines),
  );
  const sv = translations?.[name];
  if (sv && sv !== name) {
    const other = element("small", sv);
    other.lang = "sv";
    heading.after(other);
  }
  title.onclick = () => {
    if (!disposed) watchStop(s, false, boarding);
  };
  card.style.setProperty("--stop-color", colors[mode]);
  const note = element("div"),
    rows = element("div");
  rows.className = "sightings";
  const link = element("a", "Stop link ↗");
  link.href = "?stop=" + encodeURIComponent(ref);
  link.title = "Open a shareable view of " + name + " " + code;
  link.target = "_blank";
  link.rel = "noopener";
  const star = element("button");
  star.className = "save-stop";
  const updateStar = () => {
    const selected = saved.read().includes(ref);
    star.setAttribute("aria-pressed", String(selected));
    star.title = selected
      ? "Remove " + code + " from saved stops"
      : "Save " + code;
    star.setAttribute("aria-label", star.title);
    star.textContent = selected ? "★" : "☆";
  };
  star.onclick = () => {
    if (disposed) return;
    saved.set(ref, star.getAttribute("aria-pressed") !== "true");
    input.value = "";
    updateStar();
  };
  updateStar();
  const tools = element("div");
  tools.className = "pole-tools";
  tools.append(title.firstChild, link, star, close);
  card.append(tools, title);
  if (atCentralPlatform(s)) card.append(railButton());
  let watched = "",
    destination = "",
    both = false,
    plan;
  const clearLine = element("button");
  clearLine.className = "clear-line";
  clearLine.hidden = true;
  const direction = element("button");
  direction.hidden = true;
  direction.className = "watch-direction";
  direction.onclick = () => {
    both = !both;
    refresh();
  };
  function selectLine(line, to) {
    if (disposed) return;
    if (!line) boarding = null;
    watched = line;
    destination = to;
    both = false;
    direction.hidden = !to;
    clearLine.hidden = !line;
    clearLine.textContent = line
      ? "Watching " + line + " · Show all lines ×"
      : "";
    if (line) rows.after(plan);
    else controls.after(plan);
    refresh();
  }
  const controls = element("div");
  controls.className = "watch-controls";
  controls.append(clearLine, direction);
  if (endpoint) {
    const board = element("div");
    board.className = "next-departures";
    plan = planner(s, beforeStop);
    card.append(board, controls, plan);
    if (s.id)
      import("../departures.js")
        .then(({ watchBoard }) => {
          if (!disposed && board.isConnected)
            stopBoard = watchBoard(s, board, {
              boarding,
              change: selectLine,
              clear: clearLine,
            });
        })
        .catch(() => {});
  }
  card.append(note, rows);
  const others = siblings(s, index);
  if (others.length) {
    const poles = element("div");
    poles.className = "other-poles";
    poles.append(element("span", station ? "Other stops" : "Other poles"));
    const strip = element("div");
    for (const pole of others) {
      const button = element(
        "button",
        pole.platform ? "Track " + pole.platform : pole.code,
      );
      button.title = serviceLabel(pole);
      button.setAttribute("aria-label", pole.code + " · " + button.title);
      button.style.color = colors[pole.mode];
      button.onclick = () => {
        if (!disposed) watchStop(pole);
      };
      strip.append(button);
    }
    poles.append(strip);
    card.append(poles);
  }
  function refresh() {
    if (disposed) return;
    const snapshot = state();
    const target = both ? "" : destination;
    if (destination) {
      const label = both ? "Match destination" : "Both ways";
      if (direction.textContent !== label) direction.textContent = label;
    }
    const matches = sightings(s, snapshot, watched, target);
    const disconnected = snapshot.online && !snapshot.connected;
    const text =
      (disconnected ? "Reconnecting" : snapshot.online ? "Live" : "Replay") +
      (watched ? " · Line " + watched : "") +
      " · 1 km · " +
      (target ? "To " + target : "Both directions");
    if (note.textContent !== text) {
      note.textContent = text;
      rows.replaceChildren();
    }
    if (!matches.length) {
      if (!rows.querySelector("small"))
        rows.replaceChildren(
          element(
            "small",
            disconnected
              ? "Waiting for vehicle reports"
              : target
                ? "No matching destination nearby. Try Both ways."
                : "No recent sightings",
          ),
        );
      return;
    }
    rows.querySelector("small")?.remove();
    for (const [i, { v, d, next: inbound }] of matches.entries()) {
      let button = rows.children[i]?.firstElementChild;
      if (!services.matches(button, v, snapshot.online)) {
        const row = services.create(v, snapshot.online, {
          stop: s,
          refresh,
          watched,
          destination: target,
        });
        if (button) button.parentElement.replaceWith(row);
        else rows.append(row);
        button = row.firstElementChild;
      }
      if (button.hasAttribute("data-next") !== inbound) {
        button.toggleAttribute("data-next", inbound);
        button.title =
          "Follow " +
          v.line +
          " " +
          v.to +
          (inbound ? " · Reports " + code + " as next stop" : "");
      }
      const distance = (inbound ? "Next stop · " : "") + d + " m";
      if (button.lastChild.textContent !== distance)
        button.lastChild.textContent = distance;
    }
    while (rows.children.length > matches.length) rows.lastChild.remove();
  }
  const pos = {};
  function draw(ctx, screen, stopLift) {
    screen(x, z, 3 + stopLift(x, z), pos);
    if (!pos.visible) return;
    ctx.save();
    ctx.translate(Math.round(pos.x), Math.round(pos.y));
    ctx.fillStyle = colors[mode];
    ctx.fillRect(-1, -23, 2, 23);
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, 2 * Math.PI);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(-31, -41, 62, 23, 7);
    ctx.fillStyle = "#0a1424";
    ctx.fill();
    ctx.strokeStyle = colors[mode];
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "white";
    ctx.font = "bold 12px Arial";
    ctx.fillText(code, 0, -29);
    ctx.restore();
  }

  refresh();
  viewport.append(card);
  const timer = setInterval(refresh, 1000);
  return {
    stop: s,
    beforeStop,
    updateStar,
    draw,
    dispose() {
      if (disposed) return;
      disposed = true;
      clearInterval(timer);
      card.remove();
      stopBoard?.();
    },
  };
}
