import { X, Z, nx, nz, width, foot, roof, soffit } from "./domain/bookshop.js";
export { shopPage } from "./domain/survey-sites.js";

// Match the full surveyed elevation before moving any corner. Both horizontal
// boundaries must cover the full width without gaps or overlaps.
export function openArcade(data) {
  const lower = [],
    bottom = [],
    top = [];
  let roofU;
  triangles: for (let i = 0; i + 14 < data.length; i += 15) {
    const floor = [],
      upper = [];
    let topU;
    for (let j = i; j < i + 15; j += 5) {
      const dx = data[j] - X,
        dz = data[j + 2] - Z;
      const u = dx * nz - dz * nx;
      if (Math.abs(dx * nx + dz * nz) > 0.01 || u < -0.01 || u > width + 0.01)
        continue triangles;
      if (Math.abs(data[j + 1] - foot) <= 0.003) floor.push([u, j]);
      else if (Math.abs(data[j + 1] - roof) <= 0.003) {
        upper.push([u, j]);
        topU = data[j + 3];
      } else continue triangles;
    }
    if (!floor.length || topU === undefined) continue;
    if (roofU !== undefined && Math.abs(roofU - topU) > 1e-5) return false;
    roofU = topU;
    for (const [, j] of floor) lower.push(j);
    const edge = floor.length === 2 ? floor : upper;
    const a = edge[0][0],
      b = edge[1][0];
    const spans = edge === floor ? bottom : top;
    spans.push([Math.min(a, b), Math.max(a, b)]);
  }
  for (const spans of [bottom, top]) {
    let end = 0;
    for (const [left, right] of spans.sort((a, b) => a[0] - b[0])) {
      if (Math.abs(left - end) > 0.01) return false;
      end = right;
    }
    if (Math.abs(end - width) > 0.01) return false;
  }
  for (const i of lower) {
    data[i + 3] +=
      ((roofU - data[i + 3]) * (soffit - data[i + 1])) / (roof - data[i + 1]);
    data[i + 1] = soffit;
  }
  return true;
}
