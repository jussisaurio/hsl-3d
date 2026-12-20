import { homeView } from "./domain/home-view.js";
import { introRide } from "./domain/replay.js";
// Pick a real, moving service near the map centre. Once aboard, only offer
// jumps within sighting distance. This is a camera cut, never a walking link.
export function candidate(fleet, time, x, z, filter, lines, previous) {
  const aboard = lines.size > 0;
  let best,
    score = Infinity;
  for (const v of fleet) {
    if (
      !v.line ||
      v.mode === "metro" ||
      (filter && v.mode !== filter) ||
      !(time >= v.time && time - v.time <= 9)
    )
      continue;
    const keep =
      previous &&
      v.id === previous.id &&
      v.mode === previous.mode &&
      v.line === previous.line &&
      v.to === previous.to;
    if (!keep && !(v.speed > 1.5)) continue;
    const d = Math.hypot(v.x - x, v.z - z);
    if (!(d <= (aboard ? (keep ? 165 : 110) : keep ? 1800 : 1250))) continue;
    if (aboard && lines.has(v.mode + "/" + v.line)) continue;
    if (keep) return v;
    // Trams give a good street-level introduction in the centre.
    const rank = d - (!aboard && v.mode === "tram" ? 260 : 0);
    if (rank < score) {
      best = v;
      score = rank;
    }
  }
  return best;
}

export function lineHops(button, names, board, canReplay, touch = false) {
  const lines = new Set();
  const badge = button.querySelector("b"),
    title = button.querySelector("strong");
  const detail = button.querySelector("small");
  let offer, rider, source, tick, lastFilter, since, quietSince;
  function show(v, label, caption, disabled) {
    if (button.hidden) button.hidden = false;
    if (button.disabled !== disabled) button.disabled = disabled;
    const number = String(v.line);
    if (badge.textContent !== number) badge.textContent = number;
    if (title.textContent !== label) title.textContent = label;
    if (detail.textContent !== caption) detail.textContent = caption;
  }
  function hide() {
    quietSince = undefined;
    offer = null;
    if (!button.hidden) button.hidden = true;
  }
  // A fresh report can replace a replay offer between touch-down and click.
  let pressed;
  button.onpointerdown = () => {
    pressed = offer;
  };
  button.onclick = (event) => {
    if (
      event?.detail &&
      pressed &&
      (pressed.replay !== offer?.replay ||
        pressed.id !== offer?.id ||
        pressed.line !== offer?.line ||
        pressed.to !== offer?.to)
    )
      return;
    if (offer) board(offer);
  };
  let walked, looked;
  function continuing(id, online) {
    return rider != null && id === rider && source === online;
  }
  function boarded(v, online, time, onFoot = false) {
    walked = onFoot;
    looked = false;
    if (source !== online) lines.clear();
    rider = v.id;
    source = online;
    lines.add(v.mode + "/" + v.line);
    since = time;
    tick = undefined;
    hide();
  }
  function update(
    fleet,
    time,
    online,
    x,
    z,
    filter,
    aboard,
    blocked,
    walkingFrom,
  ) {
    if (!aboard && continuing(walkingFrom, online)) return hide();
    if (rider != null && (aboard?.id !== rider || source !== online)) {
      lines.clear();
      rider = undefined;
      tick = undefined;
      hide();
    }
    if (blocked || (aboard && rider == null)) {
      tick = undefined;
      return hide();
    }
    if (tick === time && source === online && lastFilter === filter) return;
    if (
      source !== online ||
      lastFilter !== filter ||
      time < tick ||
      time - tick > 3
    )
      hide();
    tick = time;
    lastFilter = filter;
    source = online;
    const count = lines.size;
    if (count) {
      if (!(time >= aboard.time && time - aboard.time <= 9)) return hide();
      if (time < since) since = time;
      if (time - since < 5) {
        if (count === 1 && looked) return hide();
        const quip =
          count === 1
            ? "Get off at a stop to walk"
            : walked
              ? "A transfer using actual legs."
              : count === 2
                ? "No timetable permits this."
                : count === 3
                  ? "You may now nod at the driver."
                  : count === 4
                    ? "Direct routes are for tourists."
                    : "Destination still optional.";
        return show(
          aboard,
          count === 1
            ? touch
              ? "Swipe to look around"
              : "Drag to look around"
            : count + " lines ridden",
          quip,
          true,
        );
      }
      x = aboard.x;
      z = aboard.z;
    }
    const v = candidate(fleet, time, x, z, filter, lines, offer);
    if (!v) {
      // Only offer the recorded introduction on the unfiltered home view.
      // Let the live fleet populate first, including after a reconnect.
      if (
        count ||
        !online ||
        filter ||
        x !== homeView.x ||
        z !== homeView.z ||
        !canReplay?.()
      )
        return hide();
      offer = null;
      quietSince ??= time;
      if (time - quietSince < 5) {
        button.hidden = true;
        return;
      }
      offer = { replay: true, line: introRide.line };
      return show(offer, "Replay " + introRide.mode + " " + introRide.line, introRide.stop, false);
    }
    quietSince = undefined;
    // Poses are mutated in place by the feed. Keep the advertised identity.
    offer = { id: v.id, line: v.line, mode: v.mode, to: v.to };
    const mode = names[v.mode].toLowerCase();
    show(
      v,
      (count ? "Jump to " : "Ride this ") + mode,
      (count
        ? "≈" +
          Math.max(10, Math.round(Math.hypot(x - v.x, z - v.z) / 10) * 10) +
          " m · "
        : "") + (v.to || "Helsinki"),
      false,
    );
  }
  return {
    update,
    continuing,
    lookedAround() {
      if (!looked && lines.size === 1 && button.disabled) {
        looked = true;
        hide();
      }
    },
    boarded,
    get suggested() {
      return offer?.id;
    },
  };
}
