// The local positions and horizontal normals still turn with each placement.
// Everything else can be converted once, from the finished Float32 templates,
// using the very same typed array conversions as the visible attributes.
export function packKitModels(templates) {
  let vertices = 0, indices = 0;
  for (const { count, corners } of templates.values()) {
    vertices += count;
    indices += corners.length;
  }
  const moving = new Float32Array(5 * vertices), up = new Int8Array(vertices);
  const pigment = new Uint8Array(4 * vertices), uv = new Uint16Array(2 * vertices);
  const triangles = new Uint16Array(indices), models = new Map();
  let first = 0, offset = 0;
  for (const [key, { points, count, corners }] of templates) {
    const end = first + count;
    for (let i = first, k = 0; i < end; i++, k += 12) {
      moving[5 * i] = points[k];
      moving[5 * i + 1] = points[k + 1];
      moving[5 * i + 2] = points[k + 2];
      moving[5 * i + 3] = points[k + 3];
      moving[5 * i + 4] = points[k + 5];
      up[i] = 126 * points[k + 4];
      pigment[4 * i] = Math.min(255, 255 * points[k + 6]);
      pigment[4 * i + 1] = Math.min(255, 255 * points[k + 7]);
      pigment[4 * i + 2] = Math.min(255, 255 * points[k + 8]);
      pigment[4 * i + 3] = points[k + 9];
      uv[2 * i] = 65535 * points[k + 10];
      uv[2 * i + 1] = 65535 * points[k + 11];
    }
    triangles.set(corners, offset);
    models.set(key, {
      first, count,
      pigment: pigment.subarray(4 * first, 4 * end),
      uv: uv.subarray(2 * first, 2 * end),
      corners: triangles.subarray(offset, offset + corners.length),
    });
    first = end;
    offset += corners.length;
  }
  return { models, moving, up, transfer: [moving.buffer, up.buffer, pigment.buffer, uv.buffer, triangles.buffer] };
}

export function kitWriter(moving, up, position, facing, pigment, uv, index) {
  return function add({ first, count, corners, pigment: colour, uv: coords }, x, y, z, yaw, tag, vertices, offset) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    pigment.set(colour, 4 * vertices);
    uv.set(coords, 2 * vertices);
    for (let i = 0, k = 5 * first; i < count; i++, k += 5) {
      const v = vertices + i, a = moving[k], b = moving[k + 2], nx = moving[k + 3], nz = moving[k + 4];
      position[3 * v] = x + a * c - b * s;
      position[3 * v + 1] = y + moving[k + 1];
      position[3 * v + 2] = z + a * s + b * c;
      facing[4 * v] = 126 * (nx * c - nz * s);
      facing[4 * v + 1] = up[first + i];
      facing[4 * v + 2] = 126 * (nx * s + nz * c);
      facing[4 * v + 3] = tag;
    }
    for (let i = 0; i < corners.length; i++) index[offset + i] = vertices + corners[i];
  };
}
