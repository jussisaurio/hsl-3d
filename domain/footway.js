// Coordinates are tile-local metres, density is the relative pedestrian
// count and raise is the walking surface offset in metres.
const stride = 6;
export function appendFootway(buffer, x, z, u, v, density, raise) {
  buffer.push(x, z, u, v, density, raise);
}
// The lanes of a tile without doubles, in an order of their own.
export function sortedFootways(buffer) {
  const paths = [];
  forEachFootway(buffer, (x, z, u, v, density, raise) => {
    if (![x, z, u, v, density, raise].every(Number.isFinite) || density < 0 || (x === u && z === v))
      throw Error("Invalid walking lane");
    paths.push({ x, z, u, v, density, raise });
  });
  paths.sort((a, b) => a.x - b.x || a.z - b.z || a.u - b.u || a.v - b.v || a.raise - b.raise || b.density - a.density);
  return paths.filter((p, i) => {
    const q = paths[i - 1];
    return !q || q.x !== p.x || q.z !== p.z || q.u !== p.u || q.v !== p.v || q.raise !== p.raise;
  });
}
// Half the width that people spread over.
export const footwayRoom = (density) => (density > 2 ? 1.27 : 0.425);
export function forEachFootway(buffer, visit) {
  if (buffer.length % stride) throw Error("Incomplete walking lane");
  for (let i = 0; i < buffer.length; i += stride)
    visit(
      buffer[i],
      buffer[i + 1],
      buffer[i + 2],
      buffer[i + 3],
      buffer[i + 4],
      buffer[i + 5],
    );
}
