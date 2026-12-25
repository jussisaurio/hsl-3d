import { compactDevice } from "./device.js";
import { sky, skyEpoch } from "./lighting.js";
import * as T from "three";

// Bake in ship coordinates. Travel, wave motion and camera movement do not
// invalidate the shadow map. Each fleet owns its camera and cached caster.
export function createDeckLight() {
  const camera = new T.OrthographicCamera();
  const bounds = new T.Sphere();
  const caster = new T.MeshBasicMaterial({
    side: T.DoubleSide,
    colorWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: 1.1,
    polygonOffsetUnits: 3,
  });
  let map, mesh, heading;
  const uniforms = {
    deckDepth: { value: null },
    deckProjection: { value: new T.Matrix4() },
    shipCenter: { value: new T.Vector3() },
  };
  function shade(renderer, geometry, object) {
    const center = uniforms.shipCenter.value;
    center.copy(object.position);
    const yaw = object.rotation.y;
    if (mesh?.geometry === geometry && Math.abs(heading - yaw) < 0.009) return;
    if (!map) {
      const size = compactDevice() ? 512 : 1024;
      const depthTexture = new T.DepthTexture(size, size, T.UnsignedIntType);
      depthTexture.compareFunction = T.LessEqualCompare;
      depthTexture.minFilter = depthTexture.magFilter = T.LinearFilter;
      map = new T.WebGLRenderTarget(size, size, {
        format: T.RedFormat,
        depthTexture,
      });
      uniforms.deckDepth.value = depthTexture;
    }
    if (mesh?.geometry !== geometry) {
      // The instancing bounds may include other ships. Fit only this hull.
      new T.Box3()
        .setFromBufferAttribute(geometry.attributes.position)
        .getBoundingSphere(bounds);
      const radius = bounds.radius + 0.25;
      camera.left = camera.bottom = -radius;
      camera.right = camera.top = radius;
      camera.near = 0.1;
      camera.far = 4 * radius;
      camera.updateProjectionMatrix();
      mesh = new T.Mesh(geometry, caster);
    }
    heading = undefined;
    camera.position
      .set(...sky.sunRay.value)
      .applyAxisAngle(camera.up, -yaw)
      .normalize()
      .multiplyScalar(camera.right * 2)
      .add(bounds.center);
    camera.lookAt(bounds.center);
    camera.updateMatrixWorld();
    uniforms.deckProjection.value.multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    );
    const prev = renderer.getRenderTarget(), gl = renderer.getContext(), gone = gl.missing;
    try {
      renderer.setRenderTarget(map);
      renderer.render(mesh, camera);
      // On WebGPU the first ones go without the hull until its pipeline is there.
      if (gl.missing === gone) heading = yaw;
    } finally {
      renderer.setRenderTarget(prev);
    }
  }
  return { uniforms, shade };
}
