import { createWeather } from "./weather-controller.mjs";
import "./atmosphere.css";

// The controller with its status on the Side trips button. A ?snow or ?rain
// link starts it without opening the Weather room.
export function weatherWithBadge(options) {
  const badge = document.createElement("small");
  badge.className = "wx-badge";
  document.querySelector("#trips").append(badge);
  return createWeather(options, {
    status({ mode, online, station, grid }, pending, error) {
      const text =
        mode === "off"
          ? ""
          : error
            ? "Weather error"
            : mode === "shower"
              ? "Shower preview"
            : mode === "fog"
              ? "Fog preview"
            : mode === "rain"
              ? "Rain preview"
              : mode === "snow" || mode === "frost"
                ? "Snow preview"
                : !online
                  ? "FMI paused"
                  : station && grid
                    ? "FMI live"
                    : pending
                      ? "FMI…"
                      : station || grid
                        ? "FMI partial"
                        : "FMI offline";
      if (badge.textContent !== text) badge.textContent = text;
    },
  });
}
