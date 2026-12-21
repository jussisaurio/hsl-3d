import { apiPost } from "../api-client.js";
import { createJourneyCheck } from "../application/journey-check.js";
import {
  boardingVisit,
  changeLabel,
  tightTransfer,
  transferLabel,
} from "../domain/journey.js";
import { stopId } from "../domain/stop-id.js";

const messages = {
  expired: "Board reading expired. Check again.",
  failed: "Board unavailable. Try again shortly.",
  limited: "Too many requests. Try again shortly.",
  unavailable: "No fresh board available. Try again shortly.",
  older: "Older report ignored.",
};

function describe(data, transfer, format) {
  const source = "\nStop board · " + format(data.time);
  if (data.state === "cancelled") return "Departure cancelled" + source;
  if (data.state === "absent")
    return (
      "Outside the current board or no longer listed. Cancellation unknown" +
      source
    );
  if (data.state === "scheduled")
    return (
      "Scheduled " + format(data.departure) + " · No live estimate" + source
    );
  const estimate =
    "Estimated " + format(data.departure) + " · " + changeLabel(data.delta);
  const margin = transfer
    ? "\n" + transferLabel(transfer) + " if you arrive as planned."
    : "";
  return estimate + margin + source;
}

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
  const stop = stopId(leg.from.stop?.gtfsId);
  if (!stop || !boardingVisit(leg)?.tripId) return;
  const control = button("Check departure", check);
  const result = document.createElement("output");
  result.setAttribute("role", "status");
  result.className = "journey-check";
  links.append(control);
  const alternatives = button("Find alternatives", replan);
  alternatives.hidden = true;
  row.append(result, alternatives);
  const margin = row.querySelector(".journey-margin");
  const observation = createJourneyCheck({
    leg,
    change,
    upgrade,
    request: (signal) => apiPost(endpoint, "departures", stop, signal),
    paint({ reading, pending, status, transfer }) {
      control.disabled = pending;
      const cancelled = reading?.state === "cancelled";
      alternatives.hidden = !(cancelled || transfer?.margin < 0);
      if (margin) margin.hidden = cancelled || !!transfer;
      const detail = pending ? "Checking stop board…" : messages[status];
      const text = reading && describe(reading, transfer, format);
      result.textContent = [text, detail].filter(Boolean).join("\n");
      result.classList.toggle(
        "warn",
        cancelled ||
          transfer?.margin < tightTransfer ||
          (!!status && status !== "expired"),
      );
    },
  });
  async function check() {
    if (!row.isConnected || !(await observation.check())) return;
    refresh();
    // Only scroll a visible control. A response must not pull the user
    // back to a leg they have already scrolled past.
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
  return observation;
}
