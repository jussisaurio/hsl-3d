import { serviceOffer, resolveOffer, matchesOffer } from "./domain/service.js";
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
  const offers = new WeakMap();
  let second, live, register, selection;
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
    if (selection !== snapshot.ride) {
      selection = snapshot.ride;
      second = undefined;
      section.replaceChildren(title);
    }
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
      const { line, to, mode } = v;
      let button = Array.from(section.children).find((el) => {
        return matchesOffer(offers.get(el), v, snapshot.online);
      });
      if (!button) {
        const offer = serviceOffer(v, snapshot.online);
        const ride = snapshot.ride;
        button = document.createElement("button");
        offers.set(button, offer);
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
          const current = resolveOffer(offer, latest);
          if (
            current &&
            ride === latest.ride &&
            connections(poles, latest, ids).some((row) => row.v === current)
          )
            latest.board(current);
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
