import { progressTracker } from "./simulation/route-progress.js";
import { connectionRadius } from "./domain/street.js";
import { reminderPanel } from "./ride-reminder.js";
import { streetRegister } from "./street-register.js";
import { linkRides } from "./ride-links.js";
import {
  connectingLines,
  connectingPoles,
} from "./ride-connections.js";
function metres(distance) {
  return distance >= 1000
    ? (distance / 1000).toFixed(1) + " km"
    : Math.max(10, Math.round(distance / 10) * 10) + " m";
}
function write(el, s) {
  if (el.textContent !== s) el.textContent = s;
}
export function installRideStops(container, refresh, state) {
  const progress = progressTracker();
  const panel = document.createElement("details");
  panel.id = "ride-stops";
  panel.hidden = true;
  panel.innerHTML =
    '<summary title="Estimated stops along the route"><small>Next</small><b></b><span></span></summary><ol></ol><div>Estimated route · Both directions · Check schedules separately</div>';
  const list = panel.querySelector("ol"),
    name = panel.querySelector("b"),
    distance = panel.querySelector("span");
  container.append(panel);
  const remind = reminderPanel(panel, refresh);
  panel.ontoggle = () => {
    if (panel.open || activeRide !== undefined) refresh();
  };
  let activeRide, shown, from, register, swedish;
  function showTranslations() {
    if (!swedish) return;
    for (const li of list.children) {
      const fi = li.firstChild.textContent;
      const sv = swedish[fi];
      if (!sv || sv === fi || li.querySelector("[lang=sv]")) continue;
      const other = document.createElement("small");
      other.lang = "sv";
      other.textContent = sv;
      li.children[1].after(other);
    }
  }
  const links = [];
  function reset() {
    panel.hidden = true;
    panel.open = false;
    shown = undefined;
    links.length = 0;
    list.replaceChildren();
  }
  function update({ ride, passenger, v, time }, path, point) {
    const changed = activeRide !== ride;
    if (changed) reset();
    activeRide = ride;
    const pos = progress(v, time, path, point, true);
    update.nextStop = pos?.stops[pos.next]?.[2];
    update.call = update.nextStop && { index: pos.next, left: pos.marks[pos.next] - pos.distance, past: pos.distance - (pos.marks[pos.next - 1] ?? -Infinity) };
    const requested = remind(ride, passenger, time, pos, point);
    if (update.call) update.call.requested = requested === pos.next;
    if (!pos || pos.next === pos.stops.length) {
      if (!panel.hidden) reset();
      return;
    }
    const { marks, stops, next } = pos;

    if (panel.hidden) panel.hidden = false;
    write(name, panel.open ? "Upcoming stops" : stops[next][2]);
    write(
      distance,
      panel.open ? "" : "≈ " + metres(marks[next] - pos.distance),
    );
    if (!panel.open) return;
    if (!swedish) {
      swedish = {};
      import("./swedish-names.js")
        .then(({ default: names }) => {
          swedish = names;
          showTranslations();
        })
        .catch(() => {});
    }
    const end = Math.min(next + 4, stops.length);
    if (shown !== stops || from !== next || register !== streetRegister.revision) {
      if (shown !== stops) list.replaceChildren();
      shown = stops;
      from = next;
      register = streetRegister.revision;
      const expanded = new Set(
        [...list.querySelectorAll("details[open]")].map(
          (el) => el.dataset.index,
        ),
      );
      const nodes = [];
      links.length = 0;
      for (let i = next; i < end; i++) {
        const li = document.createElement("li"),
          rows = streetRegister.candidates(stops[i][0], stops[i][1], connectionRadius, true),
          lines = connectingLines(stops[i], rows, v);
        li.innerHTML = "<b></b><span></span>";
        li.firstChild.textContent = stops[i][2];
        const count = lines.tram.length + lines.bus.length;
        const transfers = count ? document.createElement("details") : li;
        if (transfers !== li) {
          transfers.dataset.index = String(i);
          transfers.open = expanded.has(String(i));
          const title = document.createElement("summary");
          title.textContent =
            count + (count === 1 ? " line" : " lines") + " · Nearby rides";
          transfers.append(title);
          li.append(transfers);
        }
        for (const mode of ["tram", "bus"]) {
          const services = lines[mode];
          if (!services.length) continue;
          const small = document.createElement("small");
          small.className = mode;
          small.textContent =
            (mode === "tram" ? "Tram  " : "Bus  ") + services.join(" · ");
          transfers.append(small);
        }
        if (count)
          links.push(
            linkRides(
              transfers,
              connectingPoles(stops[i], rows),
              state,
              refresh,
            ),
          );
        nodes.push(li);
      }
      list.replaceChildren(...nodes);
      showTranslations();
    }
    for (const updateLinks of links) updateLinks();
    for (let i = next; i < end; i++)
      write(
        list.children[i - next].children[1],
        metres(marks[i] - pos.distance),
      );
  }
  return update;
}
