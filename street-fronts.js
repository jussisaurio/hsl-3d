import * as T from "three";
import { stationTile } from "./domain/grid.js";
import { shopPage } from "./domain/survey-sites.js";
import * as shop from "./domain/bookshop.js";
import { invalidateSun } from "./sunlight.js";

// The rooms behind the panes are only drawn close by.
let rooms, asked, panes;
const loadRooms = () => (asked ??= import("./rooms.js").then((module) => { rooms = module; })
  .catch((error) => console.warn("Window rooms unavailable", error)));
// The program is prepared in idle moments. Empty until the module arrives.
export function windowTemplate() {
  if (!rooms) loadRooms();
  return (panes ??= rooms?.windowTemplate());
}

// Modelled shopfronts replace the generated elevation on their own wall.
// Origin and outward normal of each wall, in metres.
const market = { page: "17-74619-37942", x: 527.785, z: 1047.684, nx: 0.998155, nz: -0.060721, width: 65.9 };
const bookshop = { page: shopPage, x: shop.X, z: shop.Z, nx: shop.nx, nz: shop.nz, width: shop.width };
const sites = [market, bookshop];
const along = ({ x, z, nx, nz }, px, pz) => (px - x) * nz - (pz - z) * nx;
const off = ({ x, z, nx, nz }, px, pz) => (px - x) * nx + (pz - z) * nz;

export function hasFront(x, z) {
  return sites.some((site) => {
    const u = Math.abs(along(site, x, z));
    return Math.abs(off(site, x, z)) < 0.6 && u < site.width + 0.5 &&
      (along(site, x, z) >= -0.5 || site === market);
  });
}

// The bookshop's lower floors are glass. Lift the wall behind them.
export function openFronts(key, { vertices, wall }) {
  if (key !== stationTile) return;
  for (let i = 0; i < wall.length; i++) {
    const o = i * 3;
    if (wall[i] < 0 || Math.abs(vertices[o + 1] - shop.foot) > 0.6) continue;
    const u = along(bookshop, vertices[o], vertices[o + 2]);
    if (Math.abs(off(bookshop, vertices[o], vertices[o + 2])) < 0.3 && u > -0.3 && u < shop.width + 0.3)
      vertices[o + 1] = shop.soffit;
  }
}

export function updateFronts(entry, eye) {
  if (entry.key !== stationTile || !entry.city?.length || !eye) return;
  const uniforms = entry.city[0].material.uniforms;
  const fronts = (entry.fronts ??= new Map());
  for (const site of sites) {
    const range = Math.hypot(eye.x - site.x, eye.y - 8, eye.z - site.z) - site.width / 2;
    let front = fronts.get(site);
    if (!front && range < 230) {
      front = new T.Group();
      front.name = site.page;
      // The window loader reads its lighting inputs from here.
      front.material = { uniforms };
      front.userData.keep = hasFront;
      entry.group.add(front);
      fronts.set(site, front);
      if (site === market) loadRooms();
      if (site === bookshop)
        import("./kirjatalo.js").then(({ installBookshop }) => {
          if (fronts.get(site) !== front) return;
          front.userData.release = installBookshop(front, uniforms.grain);
          invalidateSun();
        }).catch((error) => console.warn("Bookshop unavailable", error));
    }
    if (!front) continue;
    if (site === market) rooms?.updateWindows(front, Math.max(0, range), eye);
    if (range > 300) release(fronts, site);
  }
}
function release(fronts, site) {
  const front = fronts.get(site);
  if (!front) return;
  fronts.delete(site);
  if (site === market) rooms?.updateWindows(front, Infinity);
  front.userData.release?.();
  front.removeFromParent();
  invalidateSun();
}
export function disposeFronts(entry) {
  for (const site of sites) if (entry.fronts) release(entry.fronts, site);
  entry.fronts = null;
}
