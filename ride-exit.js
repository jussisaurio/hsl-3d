import { landing } from "./alight.js";
import "./ride-exit.css";

export function installExit(state, dimensions, route, clear, island, walk) {
  const button = document.createElement("button");
  button.id = "alight";
  button.hidden = true;
  button.setAttribute("aria-keyshortcuts", "E");
  button.innerHTML = "<kbd>E</kbd>Get off <span></span>";
  document.querySelector("#info").append(button);
  const label = button.lastChild;
  let offered, last;
  function refresh(tick) {
    if (tick !== undefined && tick === last) return;
    last = tick;
    const { v, time, vehicles, rows } = state();
    const point =
      v && landing(v, time, vehicles, rows, route, dimensions, clear, island);
    offered = point && { id: v.id, ...point };
    if (button.hidden !== !point) button.hidden = !point;
    if (point && label.textContent !== point.stop)
      label.textContent = point.stop;
  }
  function exit() {
    const old = offered;
    if (!old) return false;
    refresh();
    if (old.id !== offered?.id || old.stop !== offered.stop) return false;
    walk(offered);
    return true;
  }
  button.onclick = exit;
  return { refresh, exit };
}
