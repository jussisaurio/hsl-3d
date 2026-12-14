export const shopPage = "17-74617-37940";
export const nx = 0.04933181,
  nz = 0.99878245,
  X = 234.87806,
  Z = 727.2268;
export const point = (x, z) => [X + nz * x + nx * z, Z - nx * x + nz * z];
// The wall spans vertices 84–101 in the city's atlas. Keep the upper
// storeys and their UVs on the same triangles so native crops still fit.
export function openArcade(data) {
  const edge = 10.63;
  for (let i = 84 * 5; i < 102 * 5; i += 5) {
    const [x, y, z] = data.subarray(i, i + 3);
    if (
      Math.abs((x - X) * nx + (z - Z) * nz) > 0.01 ||
      Math.min(Math.abs(y - 31.193), Math.abs(y - 5.11)) > 0.003
    )
      return false;
  }
  for (let i = 84 * 5; i < 102 * 5; i += 5) {
    if (data[i + 1] > edge) continue;
    data[i + 3] +=
      ((0.36437428 - data[i + 3]) * (edge - data[i + 1])) /
      (31.193 - data[i + 1]);
    data[i + 1] = edge;
  }
  return true;
}
