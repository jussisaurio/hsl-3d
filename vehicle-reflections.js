import { compactDevice } from "./device.js";
import * as T from "three";
import { daylight, skyEpoch } from "./lighting.js";
import { surfaceAt } from "./terrain.js";

// One neighbourhood probe serves the near fleet. Draw just one horizontal
// face per update. Layer 1 excludes the fleet, sky and reflective water.
export const vehicleEnvironment = {
  streetscape: { value: null },
  probeEye: { value: new T.Vector3() },
  probeWeight: { value: 0 },
};
const faces = [0, 4, 1, 5];
const clear = new T.Color();
let probe,
  buffer,
  sheet,
  next = 0,
  last = -Infinity,
  lastDay,
  lastSky,
  faceTime = -Infinity;
function copyTo(renderer, face) {
  const gl = renderer.getContext(), { state, properties } = renderer, { width } = buffer;
  state.bindFramebuffer(gl.READ_FRAMEBUFFER, properties.get(sheet).__webglFramebuffer);
  state.bindFramebuffer(gl.DRAW_FRAMEBUFFER, properties.get(buffer).__webglFramebuffer[face]);
  gl.blitFramebuffer(0, 0, width, width, 0, 0, width, width, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  state.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
}
export function updateVehicleEnvironment(
  renderer,
  scene,
  x,
  z,
  dist,
  quality,
  now,
  active,
  windscreen = false,
) {
  const { probeEye, probeWeight, streetscape } = vehicleEnvironment;
  const compact =
    compactDevice();
  if (
    !active ||
    dist > 165 ||
    (compact ? !windscreen || quality < 0.72 : quality < 0.8)
  ) {
    probeWeight.value = 0;
    next = 0;
    return;
  }
  // Reserve the small cube for looking through the windscreen. Leave a
  // frame free between faces at 60 Hz and stop on adaptive downshift.
  if (compact && now - faceTime < 25) return;
  const eye = probeEye.value;
  const travel = Math.hypot(x - eye.x, z - eye.z);
  if (lastDay !== daylight.value || travel > 26) {
    next = 0;
    probeWeight.value = 0;
  }
  if (
    next === 0 &&
    probeWeight.value > 0 &&
    // Layer 1 excludes moving traffic. While parked, keep the same nearby
    // buildings and refresh once a second for streamed detail and signals.
    lastSky === skyEpoch() &&
    now - last < (travel < 0.25 ? 1000 : 420) &&
    travel < 1.5
  )
    return;
  if (!probe) {
    buffer = new T.WebGLCubeRenderTarget(compact ? 96 : 256, {
      generateMipmaps: false,
      minFilter: T.LinearFilter,
    });
    probe = new T.CubeCamera(0.35, compact ? 105 : 185, buffer);
    probe.layers.set(1);
    probe.coordinateSystem = renderer.coordinateSystem;
    probe.updateCoordinateSystem();
    streetscape.value = buffer.texture;
    // A cube cannot have the samples of the city, and without them the driver
    // builds every shader in view once more. Draw on a sheet that has them.
    if (renderer.sceneSamples) {
      const { width } = buffer;
      sheet = new T.WebGLRenderTarget(width, width, { samples: renderer.sceneSamples });
      renderer.initRenderTarget(buffer);
    }
  }
  if (next === 0) {
    lastDay = daylight.value;
    lastSky = skyEpoch();
    last = now;
    eye.set(x, surfaceAt(x, z) + 2.35, z);
    probe.position.copy(eye);
    probe.updateMatrixWorld();
  }
  faceTime = now;
  const face = faces[next % 4];
  const old = renderer.getRenderTarget(),
    bg = scene.background,
    alpha = renderer.getClearAlpha();
  renderer.getClearColor(clear);
  try {
    scene.background = null;
    renderer.setClearColor(0, 0);
    if (sheet) renderer.setRenderTarget(sheet);
    else renderer.setRenderTarget(buffer, face);
    renderer.render(scene, probe.children[face]);
    if (sheet) copyTo(renderer, face);
  } finally {
    renderer.setRenderTarget(old);
    renderer.setClearColor(clear, alpha);
    scene.background = bg;
  }
  next = (next + 1) % 4;
  if (!next) probeWeight.value = 1;
}
