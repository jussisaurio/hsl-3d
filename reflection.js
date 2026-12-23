import { compactDevice } from "./device.js";
import * as T from "three";
import { daylight, skyEpoch } from "./lighting.js";
import { lookForWater, waterSeen } from "./water-view.js";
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
  checkLinks = true;
}
// Banks and mirrored trees have materials of their own that no other pass
// compiles. Link them beside the frame loop, and capture only once every one
// can be drawn without waiting for the driver.
const linked = new WeakSet();
let checkLinks = true, linking = false;
function linkPending(renderer, scene) {
  if (linking) return true;
  if (!checkLinks) return false;
  checkLinks = false;
  if (!renderer.extensions.has("KHR_parallel_shader_compile")) return false;
  const meshes = [];
  scene.traverse((o) => {
    if (!o.isMesh || o.layers.mask & 1 || !o.layers.test(mirror.layers) || linked.has(o.material)) return;
    linked.add(o.material);
    meshes.push(o);
  });
  if (!meshes.length) return false;
  linking = true;
  const previous = renderer.getRenderTarget();
  renderer.setRenderTarget(buffer);
  const link = renderer.compileAsync(
    { traverse: (visit) => meshes.forEach(visit), traverseVisible() {} }, mirror, scene);
  renderer.setRenderTarget(previous);
  link.then(async () => {
    // Asking for the uniforms still takes a few milliseconds a program.
    for (const { material } of meshes) {
      await new Promise(requestAnimationFrame);
      renderer.properties.get(material).currentProgram?.getUniforms();
    }
  }).catch(() => {}).finally(() => { linking = false; });
  return true;
}
// Below this share of the picture nobody looks at the water.
const least = 0.02, shoreRow = 170;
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
    visible = camera.position.y < 820 &&
      lookForWater(camera, Math.min(1500, 300 + 6 * range)).share >= least;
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
  buffer ??= new T.WebGLRenderTarget(compact ? 224 : 480, compact ? 160 : 288, {
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
    // As the city, or the driver builds every shader in view once more.
    samples: renderer.sceneSamples || 0,
  });
  // An older capture stays in use while a new material links.
  if (linkPending(renderer, scene)) return;
  strength.value = 1 - T.MathUtils.smoothstep(range, 640, 1000);
  if (compact && !changed && now - stamp < 180) return;
  if (
    !changed &&
    // Three captures follow new scenery while its textures settle.
    now - stamp < (refresh ? 80 : 550) &&
    // The shader reprojects the last capture, so a slow camera needs a new
    // one only every fifth frame and a fast one every third.
    (now - stamp < (turned > 0.9999 && old.distanceToSquared(camera.position) < 0.0001 * range * range ? 80 : 48) ||
      (turned > 0.99996 && old.distanceToSquared(camera.position) < 0.02))
  )
    return;
  if (refresh) refresh = compact ? 0 : refresh - 1;
  stamp = now;
  lit = daylight.value;
  sky = skyEpoch();
  old.copy(camera.position);
  lastRotation.copy(camera.quaternion);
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
  // The first row of buildings behind the furthest water hides the rest.
  const near = camera.near, far = waterSeen.reach + shoreRow;
  mirror.projectionMatrix.elements[10] = (far + near) / (near - far);
  mirror.projectionMatrix.elements[14] = (2 * far * near) / (near - far);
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
