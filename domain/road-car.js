// Unbranded street fleet in nominal metres, origin on the ground at mid
// length, +Z forward. `top` follows the roofline from the tail to the nose:
// tail edge, window base, rear header, roof peak, front header, cowl, bonnet
// and nose. `belt` is the window sill at both ends, `lamps` the outer front
// and rear clusters as inner reach, outer reach, low edge and high edge.
const design = (name, width, radius, front, rear, belt, roof, pillars, top, lamps, extra) => ({
  name, width, radius, front, rear, belt, roof, pillars, top, lamps, half: top[7][0], ...extra,
});
export const carDesigns = Object.freeze([
  design("hatch", 0.9, 0.322, 1.27, -1.36, [1.0, 0.945], 0.6, [0.02, -0.93, -1.62],
    [[-2.14, 0.965], [-2.06, 1.02], [-1.66, 1.38], [-0.4, 1.47], [0.36, 1.405], [1.12, 1.02], [1.62, 0.945], [2.14, 0.79]],
    [0.47, 1.06, 0.625, 0.73, 0.52, 1.02, 0.76, 0.885]),
  design("city", 0.83, 0.296, 1.13, -1.25, [1.0, 0.955], 0.565, [0, -0.86, -1.42],
    [[-1.81, 0.965], [-1.75, 1.02], [-1.51, 1.4], [-0.3, 1.5], [0.44, 1.42], [1.1, 1.04], [1.45, 0.97], [1.81, 0.83]],
    [0.45, 0.93, 0.64, 0.8, 0.6, 0.93, 0.7, 0.93]),
  design("estate", 0.915, 0.33, 1.43, -1.31, [0.985, 0.925], 0.605, [0.02, -0.98, -1.98],
    [[-2.345, 0.945], [-2.27, 1.0], [-1.93, 1.36], [-0.5, 1.475], [0.36, 1.405], [1.14, 1.0], [1.74, 0.925], [2.345, 0.745]],
    [0.48, 1.09, 0.605, 0.705, 0.44, 1.04, 0.79, 0.895], { rails: true }),
  design("suv", 0.93, 0.362, 1.36, -1.33, [1.13, 1.075], 0.645, [0.02, -0.96, -1.74],
    [[-2.25, 1.09], [-2.18, 1.15], [-1.86, 1.55], [-0.45, 1.675], [0.36, 1.595], [1.08, 1.155], [1.6, 1.085], [2.25, 0.93]],
    [0.5, 1.09, 0.74, 0.845, 0.5, 1.05, 0.9, 1.025], { rails: true, cladding: true }),
  design("van", 0.955, 0.335, 1.55, -1.44, [1.13, 1.08], 0.8, [0.48, 0.4, 0.4],
    [[-2.43, 1.86], [-2.41, 1.89], [-2.33, 1.93], [-0.6, 1.96], [0.94, 1.87], [1.7, 1.15], [2.03, 1.03], [2.43, 0.87]],
    [0.6, 1.08, 0.66, 0.86, 0.79, 1.02, 0.72, 1.18], { cargo: true, cladding: true }),
  design("saloon", 0.915, 0.33, 1.46, -1.36, [0.975, 0.915], 0.6, [0, -0.95, -1.24],
    [[-2.36, 0.97], [-1.79, 1.05], [-1.13, 1.355], [-0.36, 1.45], [0.34, 1.39], [1.15, 0.99], [1.75, 0.915], [2.36, 0.74]],
    [0.49, 1.1, 0.6, 0.7, 0.46, 1.06, 0.75, 0.86]),
]);

export const roadCar = Object.freeze({
  // The solver keeps one collision envelope that covers every design.
  halfEnvelope: 2.45,
  hubLift: 0.001,
  // Sample a symmetric terrain footprint independently of the design.
  supportLength: 2.8,
  supportWidth: 1.6,
});
export const wheelTrack = (car) => car.width - 0.125;

// Shares of the fleet seen on Helsinki streets, in design order. Taxis are
// saloons and estates with a lit roof sign.
const shares = [0.29, 0.39, 0.62, 0.83, 0.91, 1];
export function carKind(shape) {
  const design = shares.findIndex((limit) => shape < limit);
  return design < 0 ? 0 : design;
}
export function isTaxi(shape) {
  const { name } = carDesigns[carKind(shape)];
  return (name === "saloon" || name === "estate") && (shape * 1117) % 1 < (name === "saloon" ? 0.42 : 0.1);
}

// One driver in thirty is at work in a lorry: a delivery on most days, a
// gritter when there is snow. Longer than a car, so the solver has to know.
export const lorry = Object.freeze({ half: 3.75, width: 1.04, share: 0.033, wheel: 0.44, front: 2.3, rear: -2.05 });
export const isLorry = (shape) => (shape * 577) % 1 < lorry.share;
export const envelopeOf = (shape) => (isLorry(shape) ? lorry.half : roadCar.halfEnvelope);
