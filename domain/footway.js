// Coordinates are tile-local metres, density is the relative pedestrian
// count and raise is the walking surface offset in metres.
const stride = 6;
export function appendFootway(buffer, x, z, u, v, density, raise) {
  buffer.push(x, z, u, v, density, raise);
}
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
