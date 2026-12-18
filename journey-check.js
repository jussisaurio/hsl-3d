import { apiPost } from "./api-client.js";
import {
  departureCheck,
  changeLabel,
  transferLabel,
} from "./journey-timing.js";

// Refresh only on explicit request. Keep the route and arrival estimates
// intact while comparing a boarding time with the original plan.
export function boardingCheck({
  leg,
  change,
  links,
  row,
  endpoint,
  button,
  format,
  refresh,
  upgrade,
  replan,
}) {
  const stop = leg.from.stop?.gtfsId?.match(/^HSL:([1-9]\d{6})$/)?.[1];
  if (
    !stop ||
    !leg.trip?.gtfsId ||
    !Number.isFinite(Date.parse(leg.start.scheduledTime))
  )
    return;
  const control = button("Check departure", check);
  const result = document.createElement("output");
  result.setAttribute("role", "status");
  result.className = "journey-check";
  links.append(control);
  const alternatives = button("Find alternatives", replan);
  alternatives.hidden = true;
  row.append(result, alternatives);
  const margin = row.querySelector(".journey-margin");
  let pending, reading;
  function paint(message, warn = false) {
    alternatives.hidden = !(
      reading?.state === "cancelled" ||
      (reading?.state === "estimated" &&
        change &&
        change.margin + reading.delta < 0)
    );
    if (margin)
      margin.hidden =
        reading?.state === "cancelled" || reading?.state === "estimated";
    result.textContent = message;
    result.classList.toggle("warn", warn);
  }
  async function check() {
    if (pending) return;
    const controller = (pending = new AbortController());
    control.disabled = true;
    reading = null;
    paint("Checking stop board…");
    refresh();
    try {
      const board = await apiPost(
        endpoint.replace(/journey$/, "departures"),
        Number(stop),
        controller.signal,
      );
      if (controller.signal.aborted) return;
      const data = departureCheck(leg, board, Date.now());
      if (data.state === "unavailable") {
        paint("No fresh board available. Try again shortly.", true);
        return;
      }
      reading = data;
      const source = "\nStop board · " + format(data.time);
      if (data.state === "cancelled")
        paint("Departure cancelled" + source, true);
      else if (data.state === "absent")
        paint(
          "Outside the current board or no longer listed. Cancellation unknown" +
            source,
        );
      else if (data.state === "scheduled")
        paint(
          "Scheduled " +
            format(data.departure) +
            " · No live estimate" +
            source,
        );
      else {
        let text =
          "Estimated " +
          format(data.departure) +
          " · " +
          changeLabel(data.delta);
        if (change)
          text +=
            "\n" +
            transferLabel({ ...change, margin: change.margin + data.delta }) +
            " if you arrive as planned.";
        paint(text + source, !!change && change.margin + data.delta < 120000);
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error.minimum) upgrade(error.minimum);
      else
        paint(
          error.message === "429"
            ? "Too many requests. Try again shortly."
            : "Board unavailable. Try again shortly.",
          true,
        );
    } finally {
      if (!controller.signal.aborted) {
        pending = null;
        control.disabled = false;
        refresh();
        // Keep a reply visible on short screens, without pulling someone
        // back to a leg they scrolled past while the request was in flight.
        const panel = row.closest("dialog");
        if (panel?.open && row.closest("details").open && !document.hidden) {
          const bounds = panel.getBoundingClientRect();
          const target = control.getBoundingClientRect();
          if (target.bottom > bounds.top && target.top < bounds.bottom)
            (alternatives.hidden ? result : alternatives).scrollIntoView({
              block: "nearest",
            });
        }
      }
    }
  }
  return {
    pause() {
      if (!pending) return;
      pending.abort();
      pending = null;
      control.disabled = false;
      paint("");
    },
    tick(now) {
      if (!reading) return Infinity;
      const expires = reading.time + 90000;
      if (now >= expires || reading.time > now + 10000) {
        reading = null;
        paint("Board reading expired. Check again.");
        return Infinity;
      }
      return expires;
    },
    line: leg.route?.shortName || leg.mode,
    get missed() {
      return (
        reading?.state === "estimated" &&
        change &&
        change.margin + reading.delta < 0
      );
    },
    get current() {
      return reading;
    },
  };
}
