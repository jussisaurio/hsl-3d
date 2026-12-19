import { shipCamera, shipViewpoint } from "./ship-camera.js";
import { readBoard } from "./port-calls.js";
import { portInfo, shipFacts } from "./ship-details.js";
import "./ship-card.css";

export function shipCard(track, camera, dismiss, follow) {
  const panel = document.createElement("aside");
  panel.className = "glass ship-card";
  panel.setAttribute("aria-label", "Vessel identification");
  panel.innerHTML = `
    <div><small></small><strong></strong></div>
    <button aria-label="Close vessel details">×</button>
    <span></span>
    <details><summary>Helsinki port call</summary><div role="status"></div></details>
    <div class="ship-actions"><a href="https://www.digitraffic.fi/en/marine-traffic/" target="_blank" rel="noopener noreferrer">Digitraffic</a>
    <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
    <button>Follow ship ›</button></div>`;
  const name = panel.querySelector("strong"),
    type = panel.querySelector("small"),
    detail = panel.querySelector("span");
  panel.querySelector("button").onclick = dismiss;
  panel.querySelector(".ship-actions button").onclick = () =>
    follow(shipCamera, shipViewpoint(track));
  document.querySelector("#viewport").append(panel);
  const details = panel.querySelector("details"),
    status = details.querySelector("div");
  let next = 0,
    attempt = 0,
    controller,
    board;
  function refreshPort() {
    if (!details.open || controller) return;
    const now = Date.now();
    if (now >= attempt) {
      controller = new AbortController();
      const { signal } = controller;
      attempt = now + 5000;
      if (!board) status.textContent = "Checking port calls…";
      readBoard(signal)
        .then((result) => {
          if (signal.aborted) return;
          board = result;
          if (result) attempt = Math.max(attempt, result.checked + 120000);
        })
        .catch(() => {
          if (!signal.aborted) board = null;
        })
        .finally(() => {
          if (signal.aborted) return;
          controller = null;
          refreshPort();
        });
      return;
    }
    const text = portInfo(board, track, now);
    if (status.textContent !== text) status.textContent = text;
  }
  details.ontoggle = refreshPort;
  function update() {
    const now = performance.now();
    if (now < next) return;
    next = now + 500;
    refreshPort();
    const {label,size,line}=shipFacts(track,camera.position);
    if (name.textContent !== label) name.textContent = label;
    if (type.textContent !== size) type.textContent = size;
    if (detail.textContent !== line) detail.textContent = line;
  }
  update();
  return {
    update,
    dispose() {
      details.ontoggle = null;
      controller?.abort();
      panel.remove();
    },
  };
}
