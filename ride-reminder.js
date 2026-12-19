// Use the occurrence in this ordered pattern, not the name. The airport
// loop visits several stations twice, sometimes on the same pair of rails.
export function reminderStatus(target, position, point) {
  if (!position) return "Signal lost";
  const { stops, marks, distance, next } = position;
  const { index } = target;
  if (stops !== target.stops) return "Route changed";
  const remaining = marks[index] - distance;
  const name = stops[index][2];
  if (
    Math.abs(remaining) < 120 &&
    (point?.stop === name ||
      (point?.stop === "Helsinki Central" && name === "Helsinki")) &&
    (index === next || index === next - 1)
  )
    return "Here";
  if (remaining < -80 || next > index + 1) return "Passed";
  if (remaining <= 3 || index < next) return "Nearby";
  if (index <= next && remaining <= 180) return "Approaching";
  return index <= next ? "Next stop" : index - next + 1 + " stops";
}

export function reminderPanel(panel, refresh) {
  const select = document.createElement("select");
  select.setAttribute("aria-label", "Set a stop reminder");
  panel.querySelector("summary").after(select);
  const banner = document.createElement("div");
  banner.id = "ride-reminder";
  banner.hidden = true;
  banner.innerHTML =
    '<div role="status" aria-atomic="true"><small></small><b></b></div><button aria-label="Cancel stop reminder" title="Cancel stop reminder">×</button>';
  panel.before(banner);
  const label = banner.querySelector("small"),
    name = banner.querySelector("b");
  const bell = document.createElement("button");
  bell.id = "request-stop";
  bell.hidden = true;
  bell.textContent = "STOP";
  panel.before(bell);
  const chime = () =>
    document.querySelector("#ambience")?.dispatchEvent(new Event("stop-chime"));
  const exit = document.getElementById("alight");
  let target, available, start, timer, upcoming, arrived;
  bell.onclick = () => {
    const seen = upcoming;
    if (!seen || target) return;
    // A report may have advanced the pattern since the last paint.
    refresh();
    if (
      !upcoming ||
      upcoming.stops !== seen.stops ||
      upcoming.index !== seen.index
    )
      return;
    target = { ...seen, requested: true, rang: true };
    name.textContent = seen.stops[seen.index][2];
    banner.hidden = false;
    banner.classList.add("requested");
    panel.open = false;
    chime();
    refresh();
    panel.querySelector("summary").focus({ preventScroll: true });
  };
  function cancel() {
    clearTimeout(timer);
    timer = undefined;
    target = undefined;
    banner.hidden = true;
    banner.classList.remove("requested");
    select.value = "";
  }
  banner.querySelector("button").onclick = () => {
    cancel();
    refresh();
  };
  select.onchange = () => {
    if (!select.value) {
      cancel();
      refresh();
      return;
    }
    const index = Number(select.value);
    cancel();
    target = { stops: available, index };
    name.textContent = available[index][2];
    banner.hidden = false;
    panel.open = false;
    panel.querySelector("summary").focus({ preventScroll: true });
    refresh();
  };
  return function update(position, point, reset, mode) {
    if (reset) cancel();
    if (arrived && (reset || point?.stop !== arrived)) {
      arrived = undefined;
      exit.classList.remove("requested");
    }
    if (target) {
      const status = reminderStatus(target, position, point);
      if (target.requested && status === "Here") {
        arrived = point.stop;
        exit.classList.add("requested");
        cancel();
      } else if (status === "Route changed") cancel();
      else {
        const urgent =
          status === "Here" || status === "Approaching" || status === "Nearby";
        const caption = target.requested
          ? status === "Passed"
            ? "Stop passed"
            : status === "Signal lost"
              ? status
              : "Pysähtyy · Simulated"
          : status;
        if (caption !== label.textContent) {
          label.textContent = caption;
        }
        banner.classList.toggle("urgent", urgent && !target.requested);
        if (urgent && !target.rang) {
          target.rang = true;
          chime();
        }
        if (status === "Passed")
          timer ??= setTimeout(() => {
            timer = undefined;
            cancel();
          }, 8000);
        else if (timer) {
          clearTimeout(timer);
          timer = undefined;
        }
      }
    }
    const passenger =
      document.querySelector("#passenger")?.getAttribute("aria-pressed") ===
      "true";
    const eligible =
      passenger &&
      (mode === "bus" || mode === "tram") &&
      !target &&
      position &&
      position.next < position.stops.length;
    if (eligible) {
      if (
        upcoming?.stops !== position.stops ||
        upcoming.index !== position.next
      ) {
        upcoming = { stops: position.stops, index: position.next };
        bell.title =
          "Request next stop · " +
          position.stops[position.next][2] +
          " · Simulation only";
        bell.setAttribute("aria-label", bell.title);
      }
    } else upcoming = null;
    if (bell.hidden === !!eligible) bell.hidden = !eligible;
    if (!panel.open || !position) return;
    const { stops, next } = position;
    if (available !== stops || start !== next) {
      start = next;
      available = stops;
      const options = [new Option("Set a stop reminder…", "")];
      for (let i = next; i < stops.length; i++)
        options.push(new Option(i - next + 1 + " · " + stops[i][2], String(i)));
      select.replaceChildren(...options);
    }
    const value = target && target.index >= next ? String(target.index) : "";
    if (select.value !== value) select.value = value;
  };
}
