import {
  BusFront,
  TramFront,
  TrainFront,
  TrainFrontTunnel,
  Ship,
} from "lucide";

// Feed order is a wire-format detail. Resolve controls and print artwork by ID.
export const transitModes = {
  bus: {
    pulse: "#66c5ff",
    postcard: "#006ab8",
    regional: "#027ac0",
    label: "Bus",
    stamp: "Bussi · Buss",
    icon: BusFront,
    color: "#39adff",
  },
  tram: {
    pulse: "#34efae",
    postcard: "#007152",
    regional: "#008455",
    label: "Tram",
    stamp: "Raitiovaunu · Spårvagn",
    icon: TramFront,
    color: "#23ed9a",
  },
  train: {
    pulse: "#c7a2ff",
    postcard: "#7346ac",
    regional: "#7342b2",
    label: "Train",
    stamp: "Juna · Tåg",
    icon: TrainFront,
    color: "#ca90ff",
  },
  metro: {
    pulse: "#ff994c",
    regional: "#e75d18",
    label: "Metro",
    stamp: "Metro · Metro",
    icon: TrainFrontTunnel,
    color: "#ff8849",
  },
  ferry: {
    pulse: "#f3d577",
    postcard: "#007b97",
    regional: "#027b93",
    label: "Ferry",
    stamp: "Lautta · Färja",
    icon: Ship,
    color: "#5de5f5",
  },
};

function byMode(key) {
  return Object.fromEntries(
    Object.entries(transitModes).map(([id, style]) => [id, style[key]]),
  );
}

export const colors = byMode("color");
export const labels = byMode("label");
export const pulseColors = byMode("pulse");
