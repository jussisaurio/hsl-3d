import { bindOffer } from "./presentation/offer-button.js";
import { StopReminder } from "./application/stop-reminder.js";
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
  const reminder = new StopReminder();
  let available, upcoming;
  function confirm() {
    panel.open = false;
    refresh();
    panel.querySelector("summary").focus({ preventScroll: true });
  }
  bindOffer(bell, () => upcoming, (seen) => {
    refresh();
    if (reminder.request(seen)) confirm();
  });
  function cancel() {
    reminder.cancel();
    refresh();
  }
  banner.querySelector("button").onclick = cancel;
  select.onchange = () => {
    if (!select.value) return cancel();
    const seen = available,
      index = Number(select.value);
    refresh();
    if (reminder.choose(seen, index)) confirm();
  };
  return function update(ride, passenger, time, position, point) {
    const {
      choices,
      bell: offer,
      target,
      status,
      urgent,
      arrived,
      chime: ring,
    } = reminder.update(
      ride,
      passenger,
      time,
      position,
      point,
      performance.now(),
    );
    if (ring) chime();
    exit.classList.toggle("requested", !!arrived);
    if (banner.hidden === !!target) banner.hidden = !target;
    banner.classList.toggle("requested", !!target?.requested);
    banner.classList.toggle("urgent", urgent && !!target && !target.requested);
    if (target) {
      const stop = target.stops[target.index][2];
      if (name.textContent !== stop) name.textContent = stop;
      const caption = target.requested
        ? status === "Passed"
          ? "Stop passed"
          : status === "Signal lost"
            ? status
            : "Pysähtyy · Simulated"
        : status;
      if (label.textContent !== caption) label.textContent = caption;
    }
    if (offer && offer !== upcoming) {
      bell.title =
        "Request next stop · " +
        offer.stops[offer.next][2] +
        " · Simulation only";
      bell.setAttribute("aria-label", bell.title);
    }
    upcoming = offer;
    if (bell.hidden === !!offer) bell.hidden = !offer;
    // The stop the rider rang for, until the vehicle gets there.
    const rung = target?.requested && !arrived ? target.index : undefined;
    if (!panel.open || !choices) return rung;
    const { stops, next } = choices;
    if (available !== choices) {
      available = choices;
      const options = [new Option("Set a stop reminder…", "")];
      for (let i = next; i < stops.length; i++)
        options.push(new Option(i - next + 1 + " · " + stops[i][2], String(i)));
      select.replaceChildren(...options);
    }
    const value = target && target.index >= next ? String(target.index) : "";
    if (select.value !== value) select.value = value;
    return rung;
  };
}
