// Each row is a slice of work between two survey uploads. The compact
// renderer can pre-link individual meshes when there are enough uploads.
// Keep construction of the concourse separate from the street façades.
const linked = [
  { start: true, bind: true },
  { landmark: "grill", rails: true, supplements: true },
  { landmark: "palace", buildings: true },
  { concourse: true },
  { landmark: "lattice", trees: true },
  { landmark: "frontage", street: true },
  { walkers: true },
  { lawn: true },
];
const ordinary = [
  { start: true },
  { landmark: "grill", rails: true },
  { landmark: "palace", walkers: true },
  { landmark: "frontage", lawn: true },
  { landmark: "lattice" },
  { concourse: true },
];

export function compactStages(canLink, sheets) {
  return canLink && sheets >= linked.length ? linked : ordinary;
}

const later = [
  { walkers: true },
  { market: true },
  { lawn: true },
  { trees: true },
];
const opening = [
  { start: true },
  { concourse: true },
  { rails: true, compile: true, bind: true },
  ...later,
];
const direct = [
  { start: true, concourse: true, compile: true },
  {},
  { rails: true },
  ...later,
];

export function desktopStages(first, sheets) {
  return first && sheets >= opening.length ? opening : direct;
}
