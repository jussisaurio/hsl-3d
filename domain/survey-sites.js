import stationFront from "./station-front.json" with { type: "json" };
import { kiosk } from "./survey-landmarks.js";
import { stationTile, keyAt } from "./grid.js";

// IDs in public/city/detail. A coarse sheet can cover several of these
// sites, so each correction has both a source page and a parent tile.
export const westHall = { page: "17-74616-37937", tile: stationTile };
export const grill = { page: "17-74617-37938", tile: keyAt(kiosk.x,kiosk.z) };
export const shopPage = "17-74617-37940";
export const balconyPage = "9326-4741-15-18652-9482";

// Awnings cover part of a surveyed wall. Bounds are scene metres and
// triangle IDs use the original, unindexed municipal mesh.
const fronts = new Map([
  [stationFront.page, { stationFront }],
  ["17-74619-37942", { market: true, sliding: true }],
  [
    "9326-4742-15-18652-9484",
    { awning: { triangle: 1246, maxX: -722, color: [0.68, 0.22, 0.17] } },
  ],
  [
    balconyPage,
    { awning: { triangle: 646, maxZ: -658, color: [0.74, 0.35, 0.23] } },
  ],
  [
    "9326-4741-15-18652-9483",
    { awning: { triangle: 597, minZ: -597, color: [0.25, 0.285, 0.28] } },
  ],
]);

export function frontageFor(page) {
  return fronts.get(page);
}

export function awningColor(awning, triangle, x, z) {
  if (
    awning &&
    awning.triangle === triangle &&
    x < (awning.maxX ?? Infinity) &&
    z < (awning.maxZ ?? Infinity) &&
    z > (awning.minZ ?? -Infinity)
  )
    return awning.color;
}

export function stationBays(front) {
  const pitch = front.pitchPx / front.pixelsPerMetre;
  const first = (front.firstLeftPx + front.widthPx / 2) / front.pixelsPerMetre;
  return front.bays.map((name, i) => ({
    u: first + i * pitch,
    pitch,
    head: front.profiles[name].doorHeadMetres,
    pier: i > 0,
  }));
}
