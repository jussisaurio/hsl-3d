// The same closed vocabulary at both ends. No event properties.
export const metricNames = new Set([
  "board",
  "alight",
  "side_trips",
  "loads",
  "touch",
  "walk",
  "fly",
  "search",
  "watch",
  "planner",
  "route",
  "no_route",
  "route_error",
  "ride",
  "bus",
  "tram",
  "train",
  "ferry",
  "photo",
  "album",
  "derby",
  "spotting",
  "lost",
  "quiz",
  "inspect",
  "print",
  "music",
  "radio",
  "skyline_under_2s",
  "skyline_2_to_5s",
  "skyline_over_5s",
  "active_under_30",
  "active_30_to_49",
  "active_50_plus",
  "live",
  "context_lost",
  "script_error",
]);

// Repeated interactions retain their order. Diagnostics are once per load.
export const events = new Set(
  [...metricNames].filter(
    (name) =>
      !/^(loads|touch|live|active_|skyline_|context_lost|script_error)/.test(
        name,
      ),
  ),
);
