import { berths, matchesAIS } from "./port-calls.js";
import { portTime } from "./port-panel.js";

const minute = 60000;
const names = {
  EK6: "Katajanokka",
  EO2: "Olympia Terminal",
  LJ7: "West Terminal 2 east",
  LJ8: "West Terminal 2 west",
};

// Visits belong together only within one published row. Never splice the
// arrival on one crossing to the return of a later sailing by the same ship.
export function visits(calls, now, quay, track) {
  const result = [];
  const seen = new Set();
  for (const call of calls) {
    if (quay ? call.quay !== quay : !track || !matchesAIS(call, track, now))
      continue;
    const arrival = call.ata ?? call.eta;
    const departure = call.atd ?? (call.etd >= arrival ? call.etd : null);
    if (arrival > now + 360 * minute || call.ata > now || call.atd > now)
      continue;
    if (call.status === "Departed" && !call.atd) continue;
    if (
      call.atd
        ? call.atd < now - 90 * minute
        : departure
          ? departure < now - 15 * minute
          : arrival < now - (call.ata ? 90 : 15) * minute
    )
      continue;
    const key = JSON.stringify([
      call.mmsi ?? call.imo ?? call.name,
      call.eta,
      call.berth,
    ]);
    if (seen.has(key)) continue;
    seen.add(key);
    // Recent departures take precedence over a later sailing for a ship
    // just leaving Helsinki. Quay browsing favours the next arrival.
    const priority = call.atd
      ? quay
        ? 2
        : 1
      : call.ata || call.status === "Arrived"
        ? 0
        : quay
          ? 1
          : 2;
    result.push({ call, arrival, departure, priority, key });
  }
  return result.sort(
    (a, b) =>
      a.priority - b.priority ||
      (a.call.atd && b.call.atd
        ? b.call.atd - a.call.atd
        : a.arrival - b.arrival),
  );
}

export function quayVisit(root, ports, redraw, showQuay, showShip) {
  root.innerHTML = `
 <div class="quay-tabs" role="group" aria-label="Inspect ship or berth">
 <button>Ship</button>${berths.map((q) => "<button>" + q.code + "</button>").join("")}
 </div>
 <div class="quay-card">
 <strong></strong><div class="quay-route"></div>
 <div class="quay-times"><span></span><span></span></div>
 <div class="quay-note"></div>
 <div class="quay-actions"><button>View berth</button><button>Show ship</button><button>Next visit</button></div>
 </div>
 <small>Port calls now · Up to 6 h ahead. Berths are approximate. Assignments do not confirm occupancy.</small>`;
  const el = (q) => root.querySelector(q);
  const tabs = [...root.querySelectorAll(".quay-tabs button")];
  const [place, ship, next] = root.querySelectorAll(".quay-actions button");
  const times = el(".quay-times");
  let quay,
    key,
    all = [],
    choice,
    match;
  const set = (node, text) => {
    if (node.textContent !== text) node.textContent = text;
  };
  function pick(q) {
    quay = q;
    key = null;
  }
  tabs.forEach((b, i) => {
    b.onclick = () => {
      pick(berths[i - 1]);
      redraw();
    };
  });
  next.onclick = () => {
    if (!all.length) return;
    key = all[(all.indexOf(choice) + 1) % all.length]?.key;
    redraw();
  };
  place.onclick = () => {
    redraw();
    const q = quay ?? choice?.call.quay;
    if (q) showQuay(q);
  };
  ship.onclick = () => {
    redraw();
    if (match?.visible) showShip(match);
  };
  function update(track, contacts) {
    const now = Date.now(),
      board = ports.current(now);
    const pin = quay ?? null;
    tabs.forEach((b, i) =>
      b.setAttribute("aria-pressed", String((berths[i - 1] ?? null) === pin)),
    );
    all = board ? visits(board.calls, now, quay, track) : [];
    choice = all.find((v) => v.key === key) ?? all[0];
    if (choice?.key !== key) key = null;
    const call = choice?.call,
      q = quay ?? call?.quay;
    match = call && contacts.find((t) => matchesAIS(call, t, now));
    place.hidden = !q;
    ship.hidden = !quay || !match?.visible;
    next.hidden = all.length < 2;
    if (!next.hidden)
      set(next, "Next · " + (all.indexOf(choice) + 1) + "/" + all.length);
    set(
      el("strong"),
      [call?.name, call?.berth ?? quay?.code].filter(Boolean).join(" · ") ||
        "Port visit",
    );
    set(
      el(".quay-route"),
      call
        ? [call.from, names[q?.code] || call.port || "Helsinki", call.to]
            .filter(Boolean)
            .join(" → ")
        : quay
          ? names[quay.code]
          : "",
    );
    times.hidden = !call;
    let note = !board
      ? "Waiting for recent port data…"
      : quay
        ? "No visits in this window."
        : "No matching port visit for this AIS contact.";
    if (call) {
      const { arrival, departure } = choice;
      set(
        times.children[0],
        (call.ata
          ? "Arrived"
          : call.status === "Arrived"
            ? "Arrived · time unknown"
            : "Est. arrival") +
          "\n" +
          (call.ata || call.status !== "Arrived"
            ? portTime(arrival, now)
            : "—"),
      );
      set(
        times.children[1],
        (call.atd ? "Departed" : "Est. departure") +
          "\n" +
          (departure ? portTime(departure, now) : "—"),
      );
      times.children[0].classList.toggle("reported", !!call.ata);
      times.children[1].classList.toggle("reported", !!call.atd);
      const elapsed =
        call.ata && Math.floor(((call.atd ?? now) - call.ata) / minute);
      const info = call.ata
        ? call.atd
          ? elapsed + " min in port"
          : elapsed + " min since arrival"
        : null;
      const metres =
        match && q
          ? Math.round(Math.hypot(match.gpsX - q.x, match.gpsZ - q.z) / 10) * 10
          : null;
      note = [
        info,
        Number.isFinite(metres)
          ? "Latest AIS ~" + metres + " m from berth centre"
          : null,
        "Checked " + portTime(board.checked, now),
      ]
        .filter(Boolean)
        .join(" · ");
    }
    set(el(".quay-note"), note);
    return q;
  }
  return { update, reset: () => pick(), focus: () => quay, model: () => match };
}
