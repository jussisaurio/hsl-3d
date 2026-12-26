import { bindOffer } from "./presentation/offer-button.js";
import { homeView } from "./domain/home-view.js";
import { introRide } from "./domain/replay.js";
import { hopCandidate, lineKey, recentRide } from "./domain/ride-candidates.js";
import { matchesOffer, serviceOffer } from "./domain/service.js";

function sameChoice(previous, current) {
  if (previous?.replay) return !!current?.replay;
  return (
    !!current?.service &&
    matchesOffer(previous, current.service, current.online)
  );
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
  bindOffer(button, () => offer, (pressed) => {
    if (sameChoice(pressed, offer)) board(offer);
  });
  // The pressed button follows its own request while the cabin is prepared.
  let coming = false;
  function waiting(v, name) {
    if (button.hidden || offer?.service?.id !== v.id) return;
    show(v, name + " is on its way", v.to || "Helsinki", true);
    button.setAttribute("aria-busy", "true");
    coming = true;
    return () => {
      coming = false;
      button.removeAttribute("aria-busy");
      tick = undefined;
    };
  }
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
    lines.add(lineKey(v));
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
    if (coming) return;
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
      if (!recentRide(aboard, time)) return hide();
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
    const v = hopCandidate(fleet, time, x, z, filter, lines, offer?.service);
    if (!v) {
      // Only offer the recorded introduction on the unfiltered home view.
      // Let the live fleet populate first, including after a reconnect.
      if (
        count ||
        !online ||
        filter ||
        x !== homeView.x ||
        z !== homeView.z ||
        !canReplay
      )
        return hide();
      offer = null;
      quietSince ??= time;
      if (time - quietSince < 5) {
        button.hidden = true;
        return;
      }
      // Asking unpacks the recording, so not before it is quiet.
      if (!canReplay()) {
        button.hidden = true;
        return;
      }
      offer = { replay: true, line: introRide.line };
      return show(
        offer,
        "Replay " + introRide.mode + " " + introRide.line,
        introRide.stop,
        false,
      );
    }
    quietSince = undefined;
    // Poses are mutated in place by the feed. Keep the advertised identity.
    offer = serviceOffer(v, online);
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
    waiting,
    continuing,
    lookedAround() {
      if (!looked && lines.size === 1 && button.disabled) {
        looked = true;
        hide();
      }
    },
    boarded,
    get suggested() {
      return offer?.service?.id;
    },
    get suggestedMode() {
      return offer?.service?.mode;
    },
  };
}
