import { compactDevice } from "./device.js";
import { sunAxis } from "./lighting.js";
import * as T from "three";

// Bake in ship coordinates. Travel, wave motion and camera movement do not
// invalidate the shadow map. Reproject only after a change of heading.
const camera = new T.OrthographicCamera(-19, 19, 19, -19, 0.1, 70);
const caster = new T.MeshBasicMaterial({
  side: T.DoubleSide,
  colorWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: 1.1,
  polygonOffsetUnits: 3,
});
let map, mesh, heading;
export const deckLight = {
  deckDepth: { value: null },
  deckProjection: { value: new T.Matrix4() },
  shipCenter: { value: new T.Vector3() },
};
export function shadeDeck(renderer, geometry, object) {
  const center = deckLight.shipCenter.value;
  center.copy(object.position);
  const yaw = object.rotation.y;
  if (map && Math.abs(heading - yaw) < 0.009) return;
  if (!map) {
    const size = compactDevice() ? 512 : 1024;
    const depthTexture = new T.DepthTexture(size, size, T.UnsignedIntType);
    depthTexture.compareFunction = T.LessEqualCompare;
    depthTexture.minFilter = depthTexture.magFilter = T.LinearFilter;
    map = new T.WebGLRenderTarget(size, size, {
      format: T.RedFormat,
      depthTexture,
    });
    mesh = new T.Mesh(geometry, caster);
    deckLight.deckDepth.value = depthTexture;
  }
  heading = yaw;
  camera.position
    .set(...sunAxis)
    .applyAxisAngle(camera.up, -yaw)
    .multiplyScalar(23);
  camera.position.y += 5;
  camera.lookAt(0, 5, 0);
  camera.updateMatrixWorld();
  deckLight.deckProjection.value.multiplyMatrices(
    camera.projectionMatrix,
    camera.matrixWorldInverse,
  );
  const prev = renderer.getRenderTarget();
  try {
    renderer.setRenderTarget(map);
    renderer.render(mesh, camera);
  } finally {
    renderer.setRenderTarget(prev);
  }
}
