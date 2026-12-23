import { coachFinish, vehicleFinish } from "./vehicle-finishes.js";
import { headFinish } from "./head-parts.js";

// Stable Sm5 mesh tags. The coach shader has its own material namespace.
// Density is texels per metre in the occupied saloon. Uncharted surfaces
// can still cast shadows or contribute a diffuse bounce.
const materials = {
  glass: { id: vehicleFinish.glazing, transparent: true },
  lining: { id: 31, density: 32, albedo: 0.65 },
  floor: { id: 32, density: 32 },
  upholstery: { id: 33, density: 52 },
  headrest: { id: 34, density: 52, albedo: 0.08 },
  metal: { id: 35 },
  lamp: { id: 36 },
  grille: { id: 37, density: 32, albedo: 0.65 },
  rack: { id: 39, density: 32, slotted: true },
  bellows: { id: 40, density: 32 },
  passenger: { id: 41, moving: true },
  destination: { id: 42 },
  monitor: { id: 43 },
  threshold: { id: 44, density: 32 },
  partition: { id: 45, density: 32 },
  // The driver's desk only exists for the driver's camera. Bake without it.
  desk: { id: 46, moving: true },
  gauge: { id: 47, moving: true },
  toggle: { id: 48, moving: true },
  // Running gear, couplers and seals never light the saloon.
  gear: { id: vehicleFinish.rubber, moving: true },
  wheel: { id: coachFinish.wheel, moving: true },
  // Left behind by riders. Light things that the bake should not shade.
  paper: { id: 49, moving: true },
  luggage: { id: 50, moving: true },
};
export const carriageFinish = Object.freeze(
  Object.fromEntries(
    Object.entries(materials).map(([name, { id }]) => [name, id]),
  ),
);
const surfaces = new Map(Object.values(materials).map((m) => [m.id, m]));
const heads = new Set(Object.values(headFinish));
const exterior = {};
export const rackSlots = Object.freeze({
  edge: 1.46,
  frequency: 22,
  halfGap: 0.33,
});
export const chartFinishes = Object.freeze(
  Object.values(materials)
    .filter((m) => m.density)
    .map((m) => m.id),
);
export function chartDensity(id, inSaloon) {
  const density = surfaces.get(id)?.density;
  return density && (inSaloon ? density : 10);
}
export function traceSurface(tag) {
  const id = Math.floor(tag);
  const surface = surfaces.get(id) ?? exterior;
  if (surface.moving || surface.transparent || heads.has(id)) return;
  return surface;
}
export const defaultAlbedo = 0.19;
