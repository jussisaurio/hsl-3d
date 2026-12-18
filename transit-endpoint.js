export const endpoint = import.meta.env.DEV
  ? "/api/journey"
  : (import.meta.env.VITE_JOURNEY_ENDPOINT ??
    (location.origin === "https://jussisaurio.github.io"
      ? "https://hsl-3d-journey.hsl3d.workers.dev/api/journey"
      : ""));
