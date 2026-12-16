import { connections } from "./ride-connections.js";

// Only consult the full pole IDs when a rider asks for live sightings.
// Finder uses this same promise. Static lines still work without it.
let ids, loading;
function requestIds() {
  if (!loading)
    loading = import("./stop-register.js")
      .then(({ loadStops }) => loadStops())
      .then((rows) => {
        ids = new Map(rows.map(({ code, id }) => [code, id]));
      })
      .catch(() => {
        loading = undefined;
      });
}

export function linkRides(details, poles, state, refresh) {
  const section = document.createElement("div");
  section.className = "ride-links";
  details.append(section);
  const title = document.createElement("small");
  section.append(title);
  let second, live, register;
  details.ontoggle = () => {
    second = undefined;
    if (details.open && details.isConnected) {
      if (state().online) requestIds();
      refresh();
    }
  };
  return () => {
    if (!details.open) return;
    const snapshot = state();
    const now = Math.floor(snapshot.time);
    if (now === second && live === snapshot.online && register === ids) return;
    if (snapshot.online && !live) requestIds();
    second = now;
    live = snapshot.online;
    register = ids;
    const rows = connections(poles, snapshot, ids);
    const label =
      (live ? "Live" : "Replay") +
      " · " +
      (rows.length ? "Switch passenger view" : "No nearby rides");
    if (title.textContent !== label) title.textContent = label;
    const keep = new Set();
    for (const [i, { v, code, distance, exact }] of rows.entries()) {
      const { id, line, to, mode } = v;
      const key = JSON.stringify([id, line, to, mode, snapshot.online]);
      let button = Array.from(section.children).find(
        (el) => el.dataset.ride === key,
      );
      if (!button) {
        button = document.createElement("button");
        button.dataset.ride = key;
        button.dataset.mode = mode;
        const service = document.createElement("span");
        service.textContent =
          (mode === "tram" ? "Tram " : "Bus ") + line + (to ? " → " + to : "");
        button.title = "Switch to the passenger seat · " + service.textContent;
        button.append(service, document.createElement("small"));
        button.onclick = () => {
          if (
            !button.isConnected ||
            !details.open ||
            !details.closest("#ride-stops[open]")
          )
            return;
          const latest = state();
          const current = connections(poles, latest, ids).find(
            ({ v }) =>
              v.id === id && v.line === line && v.to === to && v.mode === mode,
          );
          if (
            current &&
            latest.online === snapshot.online &&
            snapshot.v.id === latest.v.id
          )
            latest.board(current.v);
          else {
            second = undefined;
            refresh();
          }
        };
      }
      const note =
        (exact ? "Next stop · " + code : "Nearby") +
        " · " +
        Math.round(distance) +
        " m";
      if (note !== button.lastChild.textContent)
        button.lastChild.textContent = note;
      if (exact !== button.hasAttribute("data-next"))
        button.toggleAttribute("data-next", exact);
      keep.add(button);
      if (section.children[i + 1] !== button)
        section.insertBefore(button, section.children[i + 1] ?? null);
    }
    for (const child of [...section.children])
      if (child !== title && !keep.has(child)) child.remove();
  };
}
