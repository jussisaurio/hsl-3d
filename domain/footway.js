// Coordinates are tile-local metres, density is the relative pedestrian
// count and raise is the walking surface offset in metres. A level of 1 is on a
// bridge, -1 below one, 0 where there is only one level.
const stride = 7;
export function appendFootway(buffer, x, z, u, v, density, raise, level = 0) {
  buffer.push(x, z, u, v, density, raise, level);
}
// The lanes of a tile without doubles, in an order of their own.
export function sortedFootways(buffer) {
  const paths = [];
  forEachFootway(buffer, (x, z, u, v, density, raise, level) => {
    if (![x, z, u, v, density, raise, level].every(Number.isFinite) || density < 0 || (x === u && z === v))
      throw Error("Invalid walking lane");
    paths.push({ x, z, u, v, density, raise, level });
  });
  paths.sort((a, b) => a.x - b.x || a.z - b.z || a.u - b.u || a.v - b.v || a.raise - b.raise || b.density - a.density);
  return paths.filter((p, i) => {
    const q = paths[i - 1];
    return !q || q.x !== p.x || q.z !== p.z || q.u !== p.u || q.v !== p.v || q.raise !== p.raise;
  });
}
// The same as a buffer. The worker of a tile hands its lanes over like this, because to sort
// what is in order already takes the page a fraction of the time.
export function packFootways(buffer) {
  const packed = [];
  for (const { x, z, u, v, density, raise, level } of sortedFootways(buffer)) appendFootway(packed, x, z, u, v, density, raise, level);
  return new Float32Array(packed);
}
// Half the width that people spread over.
export const footwayRoom = (density) => (density > 2 ? 1.27 : 0.425);
export function wholeFootways(buffer) {
  if (buffer.length % stride) throw Error("Incomplete walking lane");
}
export function forEachFootway(buffer, visit) {
  wholeFootways(buffer);
  for (let i = 0; i < buffer.length; i += stride)
    visit(
      buffer[i],
      buffer[i + 1],
      buffer[i + 2],
      buffer[i + 3],
      buffer[i + 4],
      buffer[i + 5],
      buffer[i + 6],
    );
}
