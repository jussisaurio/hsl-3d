import { compactDevice } from "./device.js";
import * as T from "three";
import { daylight } from "./lighting.js";

// The static city only needs a new depth pass as tiles arrive or the focus
// crosses a light-space grid boundary. Reserve layer 1 for solid casters.
const light = new T.OrthographicCamera(-1, 1, 1, -1, 0.5, 2400);
const direction = new T.Vector3(0.72, 1, 0.54).normalize();
light.position.copy(direction);
light.lookAt(0, 0, 0);
light.layers.set(1);
const depth = new T.MeshBasicMaterial({
  side: T.DoubleSide,
  colorWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: 1.6,
  polygonOffsetUnits: 4,
});
export const sunUniforms = {
  sunDepth: { value: null },
  sunMatrix: { value: new T.Matrix4() },
  sunParams: { value: new T.Vector3(0, 0, 0) },
};
export const sunlightGLSL = `
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunMatrix;
uniform vec3 sunParams;
float exposureAt(vec3 p,vec3 normal,float outside){
 if(sunParams.z<=0.)return outside;
 vec3 q=(sunMatrix*vec4(p+normal*sunParams.y,1.)).xyz*.5+.5;
 float edge=max(abs(q.x-.5),abs(q.y-.5));
 if(edge>.497)return outside;
 q.z-=.000023;
 vec2 d=vec2(.57,.24)*sunParams.x;
 vec2 r=vec2(-d.y,d.x);
 float sun=.25*(texture(sunDepth,q+vec3(d,0.))+texture(sunDepth,q-vec3(d,0.))+
 texture(sunDepth,q+vec3(r,0.))+texture(sunDepth,q-vec3(r,0.)));
 return mix(outside,sun,(1.-smoothstep(.35,.495,edge))*sunParams.z);
}
`;
let cache,
  dirty = true,
  lastX,
  lastY,
  lastWidth;
const center = new T.Vector3();
const inverse = light.quaternion.clone().invert();
export function invalidateSun() {
  dirty = true;
}
export function updateSun(renderer, scene, x, z, range, moving = false) {
  const params = sunUniforms.sunParams.value;
  params.z = daylight.value ? 1 - T.MathUtils.smoothstep(range, 850, 1550) : 0;
  if (!params.z) return;
  // A snapped world-space depth map remains valid through a zoom. The
  // shader fades to baked shadows outside its coverage.
  if (moving && cache && lastWidth) return;
  if (!cache) {
    const size =
      compactDevice()
        ? 1024
        : 2048;
    const depthTexture = new T.DepthTexture(size, size, T.UnsignedIntType);
    depthTexture.compareFunction = T.LessEqualCompare;
    depthTexture.magFilter = depthTexture.minFilter = T.LinearFilter;
    cache = new T.WebGLRenderTarget(size, size, {
      format: T.RedFormat,
      depthTexture,
    });
    params.x = 1 / size;
  }
  // Reuse the same depth allocation at street level. Hysteresis keeps
  // small zoom gestures from continually rebuilding the shadow map.
  const close = range < 86 || (lastWidth === 160 && range < 116);
  const wide = range > 440 || (lastWidth === 1024 && range >= 300);
  const width = close ? 160 : wide ? 1024 : 448;
  const snap = width / 8;
  center.set(x, 18, z).applyQuaternion(inverse);
  const a = Math.round(center.x / snap) * snap,
    b = Math.round(center.y / snap) * snap;
  if (!dirty && lastX === a && lastY === b && lastWidth === width) return;
  dirty = false;
  lastX = a;
  lastY = b;
  lastWidth = width;
  // Moving by whole depth texels prevents shimmer while panning.
  center.set(a, b, center.z).applyQuaternion(light.quaternion);
  light.position.copy(center).addScaledVector(direction, 1200);
  light.left = light.bottom = -width / 2;
  light.right = light.top = width / 2;
  light.updateProjectionMatrix();
  light.updateMatrixWorld();
  params.y = (width / cache.width) * 1.35;
  sunUniforms.sunMatrix.value.multiplyMatrices(
    light.projectionMatrix,
    light.matrixWorldInverse,
  );
  const prev = renderer.getRenderTarget(),
    material = scene.overrideMaterial,
    background = scene.background;
  try {
    scene.background = null;
    scene.overrideMaterial = depth;
    renderer.setRenderTarget(cache);
    renderer.render(scene, light);
  } finally {
    renderer.setRenderTarget(prev);
    scene.overrideMaterial = material;
    scene.background = background;
  }
  sunUniforms.sunDepth.value = cache.depthTexture;
}
