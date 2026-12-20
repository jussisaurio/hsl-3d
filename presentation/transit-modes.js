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
    regional: "#027ac0",
    label: "Bus",
    stamp: "Bussi · Buss",
    icon: BusFront,
    color: "#39adff",
  },
  tram: {
    regional: "#008455",
    label: "Tram",
    stamp: "Raitiovaunu · Spårvagn",
    icon: TramFront,
    color: "#23ed9a",
  },
  train: {
    regional: "#7342b2",
    label: "Train",
    stamp: "Juna · Tåg",
    icon: TrainFront,
    color: "#ca90ff",
  },
  metro: {
    regional: "#e75d18",
    label: "Metro",
    stamp: "Metro · Metro",
    icon: TrainFrontTunnel,
    color: "#ff8849",
  },
  ferry: {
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
