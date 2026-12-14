import * as T from "three";

// Surveyed wall endpoints in N2000 metres. Local right follows the wall
// northwards. Profile depths and opening dimensions are photographic estimates.
const rose = [0.586, 0.451, 0.401, 15],
  dark = [0.39, 0.303, 0.264, 15],
  lip = [0.64, 0.52, 0.45, 15],
  copper = [0.245, 0.409, 0.365, 10],
  shadow = [0.101, 0.086, 0.079],
  bronze = [0.19, 0.176, 0.144],
  glass = [0.211, 0.3, 0.332, 2];
export function eastWing(box, part) {
  function wall(x, z, X, Z, top, base = 1.54) {
    const angle = Math.atan2(Z - z, x - X),
      s = Math.sin(angle),
      c = Math.cos(angle),
      width = Math.hypot(X - x, Z - z);
    const panel = (u, y, out, w, h, d, color) =>
      box(
        (x + X) / 2 + c * u + s * out,
        y,
        (z + Z) / 2 - s * u + c * out,
        w,
        h,
        d,
        color,
        angle,
      );
    panel(0, (top + base) / 2, -0.064, width + 0.032, top - base, 0.29, rose);
    if (base < 3) {
      panel(0, 3.04, 0.061, width + 0.08, 2.1, 0.19, dark);
      panel(0, 4.145, 0.096, width + 0.1, 0.11, 0.21, lip);
    }
    if (top < 30) panel(0, top, 0.09, width + 0.12, 0.21, 0.23, copper);
    return panel;
  }
  function bay(p, x, y, w, h, rows, cols = 3, rail = bronze) {
    p(x, y, 0.155, w + 0.24, h + 0.21, 0.16, shadow);
    p(x, y, 0.241, w, h, 0.03, glass);
    for (let i = 0; i <= cols; i++)
      p(x + w * (i / cols - 0.5), y, 0.292, 0.052, h + 0.07, 0.096, rail);
    for (let i = 0; i <= rows; i++)
      p(x, y + h * (i / rows - 0.5), 0.289, w, 0.049, 0.065, rail);
    p(x, y - h / 2 - 0.117, 0.246, w + 0.44, 0.15, 0.41, lip);
  }
  const end = wall(196.52, 369.36, 196.96, 377.48, 13.91);
  for (const u of [-2.32, 0, 2.32]) {
    bay(end, u, 11.44, 1.31, 2.37, 3);
    end(u, 7.19, 0.114, 1.55, 3.18, 0.09, dark);
    end(u, 7.24, 0.17, 1.37, 2.96, 0.07, rose);
    end(u, 5.51, 0.182, 1.78, 0.18, 0.37, lip);
    for (const dir of [-1, 1])
      end(u + dir * 0.87, 9.3, 0.157, 0.16, 7.8, 0.29, lip);
  }
  wall(196.96, 377.48, 196.48, 378.02, 13.93);
  wall(196.48, 378.02, 195.5, 378.09, 14);
  wall(195.11, 368.77, 196.19, 368.75, 14);
  wall(196.19, 368.75, 196.52, 369.36, 13.93);
  const upper = wall(194.96, 366.06, 195.68, 381.58, 18.1);
  upper(0, 17.74, 0.139, 15.54, 0.18, 0.32, lip);
  for (const u of [-6.65, 6.65]) upper(u, 10.88, 0.18, 0.19, 13.37, 0.31, dark);

  const tower = wall(194.03, 357.16, 194.51, 366.06, 34.45);
  for (const dir of [-1, 1]) {
    tower(dir * 3.04, 19.36, 0.129, 2.82, 30.52, 0.244, rose);
    for (const u of [1.49, 1.655, 4.37])
      tower(dir * u, 19.38, 0.233, 0.124, 30.51, 0.239, lip);
    tower(dir * 0.39, 18.8, 0.14, 0.133, 23.54, 0.248, dark);
  }
  tower(0, 18.92, 0.109, 0.56, 22.68, 0.083, shadow);
  for (let i = 0; i < 10; i++)
    tower(0, 8.82 + i * 2.15, 0.161, 0.37, 2.052, 0.045, [0.167, 0.215, 0.239]);
  for (let i = -2; i <= 2; i++)
    tower(i * 0.392, 33.64, 0.143, 0.123, 1.55, 0.14, shadow);
  // One common projection across the relief, jambs and canopy. The lower
  // part of the oak leaf is hidden by a parapet in the original photograph.
  const photo = [1, 1, 1, 16];
  // The mapped plinth projects 45 cm beyond the upper tower.
  tower(0, 3.18, 0.374, 9.36, 3.29, 0.34, dark);
  tower(0, 4.832, 0.365, 9.39, 0.155, 0.486, lip);
  tower(0, 5.08, 0.345, 3.068, 4.26, 0.526, rose);
  const door = (x, y, out, ...args) => tower(x, y, out + 0.515, ...args);
  // Carry both jambs through the sloping pavement, including the
  // exposed strip outside the narrower stair flight.
  tower(0, 2.71, 0.596, 3.19, 0.91, 0.458, dark);
  door(0, 5.09, 0.122, 3.07, 4.23, 0.075, photo);
  for (const sign of [-1, 1]) {
    door(sign * 1.17, 5.09, 0.193, 0.735, 4.23, 0.135, photo);
    door(sign * 0.784, 4.48, 0.196, 0.119, 2.69, 0.097, photo);
    door(sign * 0.638, 4.41, 0.174, 0.071, 2.46, 0.061, photo);
  }
  door(0, 5.249, 0.435, 2.065, 0.294, 0.708, photo);
  door(0, 5.469, 0.378, 1.717, 0.149, 0.593, photo);

  for (let i = 0; i < 4; i++)
    door(0, 2.62 + 0.15 * i, 0.49, 2.192, 0.15, 2.34 - 0.39 * i, dark);
  door(0, 3.226, 0.289, 0.926, 0.135, 0.064, bronze);
  door(0, 3.144, 0.307, 1.695, 0.056, 0.195, dark);
  // Hand-shaped depth field for the two winged wheels and the globe.
  const carving = new T.PlaneGeometry(2.05, 1.155, 48, 28);
  const v = carving.attributes.position;
  for (let i = 0; i < v.count; i++) {
    const x = Math.abs(v.getX(i)),
      y = v.getY(i);
    const globe = Math.sqrt(Math.max(0, 0.387 ** 2 - x * x - (y - 0.094) ** 2));
    const radius = Math.hypot(
      (x - 0.362 + 0.32 * y) / 0.21,
      (y - 0.058) / 0.435,
    );
    const wheel =
      0.25 * Math.sqrt(Math.max(0, 1 - radius * radius)) +
      0.102 * Math.exp(-((radius - 0.83) ** 2) * 96);
    const feather =
      Math.max(0, 1 - ((y + 0.178) / 0.28) ** 2) *
      Math.min(1, x * 1.85) *
      (0.37 - 0.28 * x);
    v.setZ(i, 0.016 + Math.max(globe, wheel, feather));
  }
  carving.computeVertexNormals();
  part(
    carving.toNonIndexed(),
    195.024,
    6.629,
    361.569,
    photo,
    Math.PI / 2 + 0.05388,
  );
  const link = wall(190.71, 339.52, 191.61, 357.06, 15.02);
  for (let i = -2; i <= 2; i++) {
    const u = i * 3.46;
    bay(link, u, 8.62, 2.48, 8.37, 6);
    link(u, 13.924, 0.119, 2.75, 1.758, 0.102, dark);
    link(u, 13.91, 0.182, 2.53, 1.534, 0.058, rose);
    for (const dir of [-1, 1])
      link(u + dir * 1.524, 9.54, 0.212, 0.31, 10.74, 0.63, rose);
  }
  wall(193.41, 339.29, 190.71, 339.52, 21.1);
  // Shallow standing seam roof and two small vents on the square side.
  // Local X points toward the gutter. The adjacent slope rises westwards.
  function sheet(x, y, z, w, len, tilt, shade) {
    box(x, y, z, w, 0.135, len, [...shade, 17], 0.052, tilt);
  }
  sheet(188.04, 15.26, 348.88, 6.21, 17.1, -0.053, [0.283, 0.285, 0.289]);
  sheet(183.395, 16.757, 353.56, 4.478, 26.06, -0.617, [0.582, 0.614, 0.633]);
  sheet(179.958, 18.336, 354.656, 3.34, 27.92, -0.164, [0.586, 0.62, 0.652]);
  link(0, 15.17, -0.251, 17.18, 0.233, 0.146, bronze);
  for (const u of [-5.47, -2.945]) {
    link(u, 15.247, -1.369, 0.534, 0.28, 0.523, bronze);
    link(u, 15.423, -1.369, 0.637, 0.09, 0.617, [0.435, 0.454, 0.458]);
  }
  const hall = wall(192.46, 321.23, 193.41, 339.29, 21.03);
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const u = dir * (3.125 + i * 1.943);
      for (const y of [6.506, 11.52, 16.523])
        bay(hall, u, y, 1.183, 2.54, 3, 2, [0.625, 0.588, 0.505]);
      hall(u, 18.615, 0.147, 1.53, 1.29, 0.156, dark);
      hall(u, 18.625, 0.208, 1.39, 1.073, 0.143, rose);
      hall(u, 19.34, 0.192, 1.625, 0.158, 0.365, lip);
      for (const sign of [-1, 1])
        hall(u + sign * 0.825, 11.67, 0.154, 0.123, 15.635, 0.297, rose);
    }
    for (let i = 0; i < 4; i++)
      hall(
        dir * (1.683 + 0.14 * i),
        9.98,
        0.49 - 0.089 * i,
        0.177,
        14.4,
        0.84 - 0.117 * i,
        lip,
      );
  }
  bay(hall, 0, 10.083, 3.21, 12.23, 10, 5);
  hall(0, 7.94, 0.76, 4.56, 0.36, 1.91, copper);
  for (let i = -1; i <= 1; i++) bay(hall, i * 1.04, 5.75, 0.91, 3.12, 2, 1);
}
