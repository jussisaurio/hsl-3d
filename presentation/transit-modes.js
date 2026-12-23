import {
  BusFront,
  TramFront,
  TrainFront,
  TrainFrontTunnel,
  Ship,
} from "lucide";

// Numerals on plates and boards use the DIN of road and transit signs.
export const signType =
  '"DIN Alternate",Bahnschrift,"Roboto Condensed","Arial Narrow",sans-serif';
export const textType = '"Avenir Next","Segoe UI Variable Text",system-ui,sans-serif';

// Feed order is a wire-format detail. Resolve controls and print artwork by ID.
export const transitModes = {
  bus: {
    pulse: "#66c5ff",
    postcard: "#006ab8",
    regional: "#027ac0",
    label: "Bus",
    stamp: "Bussi · Buss",
    icon: BusFront,
    color: "#5cb8ff",
    plate: "#006bb6",
  },
  tram: {
    pulse: "#34efae",
    postcard: "#007152",
    regional: "#008455",
    label: "Tram",
    stamp: "Raitiovaunu · Spårvagn",
    icon: TramFront,
    color: "#2fdc95",
    plate: "#007a57",
  },
  train: {
    pulse: "#c7a2ff",
    postcard: "#7346ac",
    regional: "#7342b2",
    label: "Train",
    stamp: "Juna · Tåg",
    icon: TrainFront,
    color: "#c79bff",
    plate: "#7a47b8",
  },
  metro: {
    pulse: "#ff994c",
    regional: "#e75d18",
    label: "Metro",
    stamp: "Metro · Metro",
    icon: TrainFrontTunnel,
    color: "#ff9259",
    plate: "#c24a0c",
  },
  ferry: {
    pulse: "#f3d577",
    postcard: "#007b97",
    regional: "#027b93",
    label: "Ferry",
    stamp: "Lautta · Färja",
    icon: Ship,
    color: "#5cd9ec",
    plate: "#00758f",
  },
};

function byMode(key) {
  return Object.fromEntries(
    Object.entries(transitModes).map(([id, style]) => [id, style[key]]),
  );
}

export const colors = byMode("color");
// Dark enough for white numerals, like the line plate on a vehicle.
export const plates = byMode("plate");
export const labels = byMode("label");
export const pulseColors = byMode("pulse");
