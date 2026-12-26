import { reportSeconds } from "../domain/report-window.js";
import { speedOf } from "../domain/vehicle-instruments.js";
import { labels, colors } from "./transit-modes.js";
import {
  recorderRequest,
  recorderStream,
} from "../application/recorder-request.js";

export function installVehiclePanel(
  session,
  { touchScreen, navigation, history, route, popup },
) {
  const panel = document.querySelector("#info");
  const line = panel.querySelector("#line"),
    heading = panel.querySelector("h2"),
    report = panel.querySelector("p");
  const follow = document.querySelector("#follow"),
    chart = document.querySelector("#telemetry");
  const trigger = chart.querySelector(".speed-history"),
    path = chart.querySelector("#speed-path");
  const label = chart.querySelector(".timing strong"),
    timing = chart.querySelector(".timing small");
  let selection, view, held, tick, second, sampleTime, destination, serviceLine;
  trigger.title = `Inspect the last ${reportSeconds} seconds of motion and listen for live stop and traffic priority events`;
  trigger.querySelector("small").textContent = `Trip recorder · ${reportSeconds} s ↗`;
  trigger.onclick = () => {
    const ticket = recorderRequest(session);
    if (!ticket) return;
    return navigation.open(
      () => import("../recorder.js"),
      ({ recorder }) => {
        const stream = recorderStream(ticket, session, history);
        if (!stream || document.querySelector("#recorder")) return;
        recorder(
          stream,
          second,
          session.online,
          route(session.observed),
          colors[stream.mode],
          (name) =>
            session.online &&
            name === ticket.service.line &&
            !!recorderStream(ticket, session, history),
        );
      },
      (error) => {
        console.error(error);
        popup("Trip recorder unavailable");
      },
    );
  };
  const mode = document.createElement("span"),
    plate = document.createElement("b");
  line.append(mode, plate);
  // The readings are loaded with the first selection.
  let nextStop, telemetry;
  function hide() {
    panel.hidden = true;
    selection = undefined;
    delete line.dataset.id;
  }
  function update(frameTick, feedSecond, activePath, priority) {
    const v = session.pose;
    if (!v) return hide();
    const changed =
      selection !== session.selection ||
      held !== session.held ||
      destination !== v.to ||
      serviceLine !== v.line;
    if (changed || tick !== frameTick || view !== session.view) {
      selection = session.selection;
      held = session.held;
      view = session.view;
      tick = frameTick;
      destination = v.to;
      serviceLine = v.line;
      if (nextStop === undefined) {
        nextStop = null;
        import("./next-stop.js").then((readings) => {
          nextStop = readings.nextStopRow(panel);
          telemetry = readings.telemetry;
          // Paint them now, even over a held report.
          selection = undefined;
        }, () => setTimeout(() => (nextStop = undefined), 5000));
      }
      const name = labels[v.mode] + "  " + v.line;
      if (line.dataset.id !== v.id) line.dataset.id = v.id;
      if (line.textContent !== name) {
        mode.textContent = labels[v.mode] + "  ";
        plate.textContent = v.line;
        panel.style.setProperty("--color", colors[v.mode]);
        line.dataset.mode = v.mode;
      }
      if (heading.textContent !== v.to) heading.textContent = v.to;
      const pace = speedOf(v), speed = (pace == null ? "—" : Math.round(pace * 3.6)) + " km/h";
      if (touchScreen && line.dataset.speed !== speed)
        line.dataset.speed = speed;
      const caption = session.request?.caption;
      const detail = priority
        ? speed + " · " + priority.text
        : speed +
          "   ·   Vehicle " +
          v.id +
          (caption ? " · " + caption : activePath ? " · Estimated route" : "");
      if (report.textContent !== detail) report.textContent = detail;
      const prompt = session.chasing
        ? "Unlock"
        : session.follow
          ? "Stop following"
          : "Follow vehicle";
      nextStop?.(session.observed, feedSecond, activePath);
      if (follow.textContent !== prompt) follow.textContent = prompt;
      if (panel.hidden) panel.hidden = false;
    }
    if (!telemetry) return;
    if (
      changed ||
      (!held && (second !== feedSecond || sampleTime !== v.time))
    ) {
      second = feedSecond;
      sampleTime = v.time;
      const reading = telemetry(session, second, history);
      chart.hidden = !reading.visible;
      trigger.disabled = !reading.path;
      trigger.style.color = colors[v.mode];
      path.setAttribute("d", reading.path);
      path.setAttribute(
        "transform",
        "translate(2 23) scale(1 " + -20 / reading.scale + ")",
      );
      label.textContent = reading.label;
      label.dataset.late = reading.late;
      timing.textContent = reading.detail;
    }
  }
  return { hide, update };
}
