import { tileKey, tileSize } from "./grid.js";

// A mat4 addresses one survey tile. Files count south from the NW
// corner, while the texture and shader count north from the bottom.
export const pagesAcross = 4;
export const pageCount = pagesAcross ** 2;
export const pageSize = tileSize / pagesAcross;
export const pageDirectory = "/ortho/pages/";
export const detailDistance = 610;
// Each side gets one extra unit for mip and anisotropic filtering.
export const interiorUnits = 64;
export const paddedUnits = interiorUnits + 2;
export function paddedWidth(width) {
  return (width * paddedUnits) / interiorUnits;
}
export function pageColumn(id) {
  return id % pagesAcross;
}
export function pageRow(id) {
  return Math.floor(id / pagesAcross);
}
export function pageId(x, z) {
  return x < 0 || z < 0 || x >= pagesAcross || z >= pagesAcross
    ? -1
    : x + pagesAcross * z;
}
export function tableIndex(id) {
  return pageId(pageColumn(id), pagesAcross - 1 - pageRow(id));
}
export function pagePath(key, id) {
  return pageDirectory + key + "-" + id + ".webp";
}
export function worldPagePath(x, z) {
  const col = Math.floor(x / pagesAcross);
  const row = Math.floor(z / pagesAcross);
  return pagePath(
    tileKey(col, row),
    pageId(x - col * pagesAcross, z - row * pagesAcross),
  );
}
