import { reminderPanel } from "./ride-reminder.js";
import { stopCount, stopsAt } from "./stops.js";
import { progressTracker, connectingLines } from "./ride-progress.js";
function metres(distance) {
  return distance >= 1000
    ? (distance / 1000).toFixed(1) + " km"
    : Math.max(10, Math.round(distance / 10) * 10) + " m";
}
function write(el, s) {
  if (el.textContent !== s) el.textContent = s;
}
export function installRideStops(container, refresh) {
  const progress = progressTracker();
  const panel = document.createElement("details");
  panel.id = "ride-stops";
  panel.hidden = true;
  panel.innerHTML =
    '<summary title="Estimated stops along the route"><small>Next</small><b></b><span></span></summary><ol></ol><div>Estimated route · Nearby bus and tram lines</div>';
  const list = panel.querySelector("ol"),
    name = panel.querySelector("b"),
    distance = panel.querySelector("span");
  container.append(panel);
  const remind = reminderPanel(panel, refresh);
  panel.ontoggle = () => {
    if (panel.open || vehicle !== undefined) refresh();
  };
  let vehicle, shown, from, register;
  function reset() {
    panel.hidden = true;
    panel.open = false;
    shown = undefined;
  }
  function update(v, time, path, point) {
    const changed = vehicle !== v?.id;
    if (changed) reset();
    vehicle = v?.id;
    const pos = progress(v, time, path, point, true);
    remind(pos, point, changed);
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
    const end = Math.min(next + 4, stops.length);
    if (shown !== stops || from !== next || register !== stopCount()) {
      if (shown !== stops) list.replaceChildren();
      shown = stops;
      from = next;
      register = stopCount();
      const expanded = new Set(
        [...list.querySelectorAll("details[open]")].map(
          (el) => el.dataset.index,
        ),
      );
      const nodes = [];
      for (let i = next; i < end; i++) {
        const li = document.createElement("li"),
          lines = connectingLines(
            stops[i],
            stopsAt(stops[i][0], stops[i][1]),
            v,
          );
        li.innerHTML = "<b></b><span></span>";
        li.firstChild.textContent = stops[i][2];
        const count = lines.tram.length + lines.bus.length;
        const transfers = count > 8 ? document.createElement("details") : li;
        if (transfers !== li) {
          transfers.dataset.index = String(i);
          transfers.open = expanded.has(String(i));
          const title = document.createElement("summary");
          title.textContent = count + " nearby lines";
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
        nodes.push(li);
      }
      list.replaceChildren(...nodes);
    }
    for (let i = next; i < end; i++)
      write(
        list.children[i - next].children[1],
        metres(marks[i] - pos.distance),
      );
  }
  return update;
}
