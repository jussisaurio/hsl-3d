import { compactDevice } from "./device.js";
import * as T from "three";
import { daylight, skyEpoch } from "./lighting.js";
import { heightAt } from "./terrain.js";
import { drawWater } from "./mirror-cull.js";

// Cache the harbour as seen from below sea level. Projecting each sample
// through the last capture matrix keeps the shoreline stable between updates.
export const reflectionUniforms = {
  shoreImage: { value: null },
  shoreProject: { value: new T.Matrix4() },
  shoreStrength: { value: 0 },
};
const mirror = new T.PerspectiveCamera();
mirror.layers.set(1);
mirror.layers.enable(2); // Ships and window light, excluding land vehicle batches.
const focus = new T.Vector3(),
  above = new T.Vector3(),
  old = new T.Vector3();
const clear = new T.Color();
const lastRotation = new T.Quaternion(),
  sampledRotation = new T.Quaternion();
const sampledPosition = new T.Vector3();
let lensX, lensY;
let buffer,
  stamp = -Infinity,
  checked = -Infinity,
  lit,
  sky,
  visible = false,
  refresh = 0;
export function invalidateReflection() {
  refresh = 3;
}
function seesSea(camera, range) {
  if (camera.position.y > 820) return false;
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 5; j++) {
      const ray = focus
        .set((i - 2) * 0.44, (j - 2) * 0.44, 0)
        .unproject(camera)
        .sub(camera.position)
        .normalize();
      if (ray.y >= -0.01) continue;
      const d = -camera.position.y / ray.y;
      if (d > range * 2.7 + 60) continue;
      ray.multiplyScalar(d).add(camera.position);
      // The terrain grid slopes into harbour basins, where the water
      // still reads half a metre high. The quays stand above that.
      if (heightAt(ray.x, ray.z) < 0.7) return true;
    }
  return false;
}
export function updateReflection(
  renderer,
  scene,
  camera,
  range,
  quality,
  now,
  onFerry = false,
) {
  const strength = reflectionUniforms.shoreStrength;
  // A low-resolution, reprojected reflection is reserved for ferry
  // tracking on compact devices. Drop it before reducing scene resolution.
  const compact =
    compactDevice();
  if (range > 1000 || (compact ? !onFerry || quality < 0.75 : quality < 0.8)) {
    strength.value = 0;
    return;
  }
  const e = camera.projectionMatrix.elements;
  const resized = lensX !== e[0] || lensY !== e[5];
  if (
    now - checked > 160 ||
    sampledPosition.distanceToSquared(camera.position) > 2600 ||
    Math.abs(sampledRotation.dot(camera.quaternion)) < 0.998 ||
    resized
  ) {
    sampledPosition.copy(camera.position);
    sampledRotation.copy(camera.quaternion);
    lensX = e[0];
    lensY = e[5];
    visible = seesSea(camera, range);
    checked = now;
  }
  if (!visible) {
    strength.value = 0;
    return;
  }
  const turned = Math.abs(lastRotation.dot(camera.quaternion));
  // Capture immediately after a cut. Small rotations can reuse the 10%
  // overscan until the next moving-frame update, even at a fixed eye point.
  const changed =
    !strength.value || lit !== daylight.value || resized || turned < 0.996 ||
    // Follow a moving sun closely enough to hide the steps.
    (sky !== skyEpoch() && now - stamp > 90);
  strength.value = 1 - T.MathUtils.smoothstep(range, 640, 1000);
  if (compact && !changed && now - stamp < 180) return;
  if (
    !changed &&
    !refresh &&
    now - stamp < 550 &&
    (now - stamp < 50 ||
      (turned > 0.99996 && old.distanceToSquared(camera.position) < 0.02))
  )
    return;
  if (refresh) refresh = compact ? 0 : refresh - 1;
  stamp = now;
  lit = daylight.value;
  sky = skyEpoch();
  old.copy(camera.position);
  lastRotation.copy(camera.quaternion);
  buffer ??= new T.WebGLRenderTarget(compact ? 224 : 640, compact ? 160 : 384, {
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  mirror.position.copy(camera.position);
  mirror.position.y *= -1;
  mirror.up.copy(above.set(0, 1, 0).applyQuaternion(camera.quaternion));
  mirror.up.y *= -1;
  focus.set(0, 0, -1).applyQuaternion(camera.quaternion);
  focus.y *= -1;
  mirror.lookAt(focus.add(mirror.position));
  mirror.projectionMatrix.copy(camera.projectionMatrix);
  mirror.projectionMatrix.elements[0] *= 0.9;
  mirror.projectionMatrix.elements[5] *= 0.9;
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
  mirror.updateMatrixWorld();
  reflectionUniforms.shoreProject.value.multiplyMatrices(
    mirror.projectionMatrix,
    mirror.matrixWorldInverse,
  );
  const bg = scene.background,
    prev = renderer.getRenderTarget(),
    alpha = renderer.getClearAlpha();
  renderer.getClearColor(clear);
  try {
    scene.background = null;
    renderer.setClearColor(0, 0);
    renderer.setRenderTarget(buffer);
    drawWater(() => renderer.render(scene, mirror));
  } finally {
    renderer.setRenderTarget(prev);
    renderer.setClearColor(clear, alpha);
    scene.background = bg;
  }
  reflectionUniforms.shoreImage.value = buffer.texture;
}
