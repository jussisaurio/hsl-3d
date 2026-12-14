import * as T from "three";
import { daylight } from "./lighting.js";

// Only terrain tile subtrees belong here. Transit, traffic, HUD, landmarks,
// lights and sky are rendered normally and tested against the saved depth.
class TerrainLayer extends T.Group {
  updateMatrixWorld(force) {
    // The hidden phase restores a previously rendered image. None of the
    // children contribute to that pass, including newly attached details.
    if (this.visible) super.updateMatrixWorld(force);
  }
}
export const terrainLayer = new TerrainLayer();
let version = 0;
function invalidateAerial() {
  version++;
}
terrainLayer.addEventListener("childadded", invalidateAerial);
terrainLayer.addEventListener("childremoved", invalidateAerial);

let cache;
function createCache() {
  const target = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  });
  const tri = new T.BufferGeometry();
  tri.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3),
  );
  const copy = new T.Mesh(
    tri,
    new T.ShaderMaterial({
      uniforms: {
        image: { value: target.texture },
        depths: { value: target.depthTexture },
      },
      vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `
    uniform sampler2D image;
    uniform highp sampler2D depths;
    void main(){
      ivec2 at=ivec2(gl_FragCoord.xy);
      gl_FragDepth=texelFetch(depths,at,0).r;
      gl_FragColor=texelFetch(image,at,0);
    }`,
      depthFunc: T.AlwaysDepth,
    }),
  );
  copy.renderOrder = -Infinity;
  copy.frustumCulled = false;
  copy.visible = false;
  return {
    copy,
    target,
    projection: new T.Matrix4(),
    view: new T.Matrix4(),
    stamp: -Infinity,
  };
}
export function renderAerial(renderer, scene, camera, now, full = null) {
  if (!cache) {
    cache = createCache();
    scene.add(cache.copy);
  }
  const { copy, target, projection, view } = cache;
  const { width, height } = renderer.domElement;
  if (
    cache.full !== full ||
    cache.day !== daylight.value ||
    cache.version !== version ||
    target.width !== width ||
    target.height !== height ||
    !projection.equals(camera.projectionMatrix) ||
    !view.equals(camera.matrixWorldInverse) ||
    now - cache.stamp >= 490
  ) {
    target.setSize(width, height);
    cache.full = full;
    cache.day = daylight.value;
    cache.stamp = now;
    cache.version = version;
    projection.copy(camera.projectionMatrix);
    view.copy(camera.matrixWorldInverse);
    // On desktop, reuse the existing MSAA target as scratch space. Store
    // just its resolved pair, avoiding a second multisample allocation.
    const uniforms = copy.material.uniforms;
    try {
      renderer.setRenderTarget(full || target);
      renderer.render(terrainLayer, camera);
      if (full) {
        renderer.setRenderTarget(target);
        uniforms.image.value = full.texture;
        uniforms.depths.value = full.depthTexture;
        copy.visible = true;
        renderer.render(copy, camera);
      }
    } finally {
      renderer.setRenderTarget(full);
      copy.visible = false;
      uniforms.image.value = target.texture;
      uniforms.depths.value = target.depthTexture;
      copy.material.uniformsNeedUpdate = true;
    }
  }
  terrainLayer.visible = false;
  copy.visible = true;
  try {
    renderer.render(scene, camera);
  } finally {
    terrainLayer.visible = true;
    copy.visible = false;
  }
}
