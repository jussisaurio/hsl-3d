import { Frustum, Matrix4 } from "three";

const projection = new Matrix4(), inverse = new Matrix4(),
  cameraClip = new Matrix4(), clip = new Matrix4();
// A tile's translation changes the plane constants, never the normals.
// The transformed view is borrowed until the next call, as are the planes.
const shifted = new Frustum(), transformed = new Frustum();
const axis = [0, 0, 1, 1, 2, 2], sign = [-1, 1, 1, -1, -1, 1];
const offset = new Float64Array(4), scale = new Float64Array(6);
let ready = false, lastX, lastY, lastZ;

function corners(p) {
  p.xCorner = p.normal.x > 0 ? 3 : 0;
  p.yCorner = p.normal.y > 0 ? 4 : 1;
  p.zCorner = p.normal.z > 0 ? 5 : 2;
}
// Compare values: both camera and mesh matrices can change in place.
export function prepareView(camera, world) {
  const c = cameraClip.elements, m = world.elements;
  if (!ready || !projection.equals(camera.projectionMatrix) ||
      !inverse.equals(camera.matrixWorldInverse)) {
    projection.copy(camera.projectionMatrix);
    inverse.copy(camera.matrixWorldInverse);
    cameraClip.multiplyMatrices(projection, inverse);
    ready = true;
    lastX = NaN;
    // Same plane order and normalization as Frustum.setFromProjectionMatrix.
    for (let j = 0; j < 6; j++) {
      const i = axis[j], s = sign[j], plane = shifted.planes[j];
      const n = plane.normal.set(c[3] + s * c[i], c[7] + s * c[i + 4], c[11] + s * c[i + 8]);
      scale[j] = 1 / n.length();
      n.multiplyScalar(scale[j]);
      corners(plane);
    }
  }
  if (m[0] !== 1 || m[5] !== 1 || m[10] !== 1 || m[15] !== 1 ||
      m[1] || m[2] || m[3] || m[4] || m[6] || m[7] || m[8] || m[9] || m[11]) {
    transformed.setFromProjectionMatrix(clip.multiplyMatrices(cameraClip, world));
    for (const plane of transformed.planes) corners(plane);
    return transformed;
  }
  const x = m[12], y = m[13], z = m[14];
  if (x !== lastX || y !== lastY || z !== lastZ) {
    lastX = x; lastY = y; lastZ = z;
    // Evaluate the last column before subtracting planes, keeping the
    // rounding of the full matrix product even at a distant clip plane.
    for (let i = 0; i < 4; i++) offset[i] = c[i] * x + c[i + 4] * y + c[i + 8] * z + c[i + 12];
    for (let j = 0; j < 6; j++)
      shifted.planes[j].constant = (offset[3] + sign[j] * offset[axis[j]]) * scale[j];
  }
  return shifted;
}
