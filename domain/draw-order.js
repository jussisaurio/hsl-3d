// The order of everything that is seen through, first to last. Three draws all that is
// solid before it. Among things of one order it goes by the distance of their origins and
// then by which was made first, and most origins here are the same: with one number for two
// things, whichever had loaded first would lie below. So each has its own, and whatever
// blends takes it from here. tests/draw-order.test.js looks for those that do not.
export const drawOrder = Object.freeze({
  // Behind the city.
  aurora: -12, stars: -10,
  // Let into the walls, before all that may stand in front of them.
  doors: -3, windows: -2,
  // Light and shade on the ground. Whatever is lit there darkens again in a shadow.
  christmasGround: -1.2, christmasWarmth: -1.1, marketSign: -1, bookshopGlass: -0.9,
  treeShade: 0.01, marketLamps: 0.02, shopLight: 0.03, shipWash: 0.04, stopShade: 0.05,
  vehicleShade: 0.06, carShade: 0.07, crowdShade: 0.08, snowBanks: 0.09,
  // These write depth, so what lies behind them cannot come later.
  wires: 0.1, gulls: 0.11, balconies: 0.12,
  // Glass that shows what is behind it.
  stopGlass: 0.13, entryGlass: 0.14, hallGlass: 0.15, metroGlass: 0.16, tunnelGlass: 0.165, stationRoof: 0.17, stationGlass: 0.175,
  // Light in the air.
  lampPaths: 0.18, lampGlow: 0.19, bulbs: 0.2, beacon: 0.21,
  // The panes of a vehicle one sits in.
  cabinGlass: 3,
  // Lines on the map.
  routeEdge: 40, routeLine: 41,
  // Into the shadow map only.
  crownShade: 50,
});
