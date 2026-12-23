import * as T from "three";
import { daylight, sky, skyEpoch } from "./lighting.js";
import { linkPasses } from "./presentation/program-ready.js";

// Terrain and fixed city scenery share the cache. Transit, traffic, HUD
// and sky are rendered normally and tested against the saved depth.
class TerrainLayer extends T.Group {
  updateMatrixWorld(force) {
    // The hidden phase restores a previously rendered image. None of the
    // children contribute to that pass, including newly attached details.
    if (this.visible) super.updateMatrixWorld(force);
  }
}
export const terrainLayer = new TerrainLayer();
let version = 0;
export function invalidateAerial() {
  version++;
}
terrainLayer.addEventListener("childadded", invalidateAerial);
terrainLayer.addEventListener("childremoved", invalidateAerial);

// Pad the single-sample terrain image on all sides. Idle and moving
// views share one allocation, with a one-to-one pixel grid at its centre.
const pad = 24;
// Reserve up to 16 projected pixels by day, 32 by night, plus
// two pixel centres for filtering. Lighting changes invalidate the cache.
export function desktopPad() {
  return daylight.value ? 18 : 34;
}

// A ray's vertical drop per unit of camera depth is bounded by the
// three camera basis vectors and the frustum slopes. Project the whole
// translation since capture, including perspective expansion at the edges.
const delta = new T.Vector3();
function withinBorder(camera, eye, width, height, margin) {
  const m = camera.matrixWorld.elements, p = camera.projectionMatrix.elements;
  const tx = 1 / p[0], ty = 1 / p[5];
  const drop = Math.abs(m[9]) + Math.abs(m[1]) * tx + Math.abs(m[5]) * ty;
  delta.subVectors(camera.position, eye);
  const x = Math.abs(delta.x * m[0] + delta.y * m[1] + delta.z * m[2]);
  const y = Math.abs(delta.x * m[4] + delta.y * m[5] + delta.z * m[6]);
  const z = Math.abs(delta.x * m[8] + delta.y * m[9] + delta.z * m[10]);
  const depth = (camera.position.y - 150) / drop - z;
  // Reserve two pixels for filtering and small orientation differences.
  return Math.max(width * (x / tx + z), height * (y / ty + z)) <
    2 * (margin - 2) * depth;
}
// Only tile roots use this path. Vehicles, the market, stops and other
// animated children of terrainLayer still traverse on every draw.
// Tile transforms are final when mounted. Roof LODs, night windows and
// facade pages attach their complete subtrees directly to the tile later.
function fixedWorld() {}
function attachDetail({ child }) {
  child.updateMatrixWorld(true);
  invalidateAerial();
}
export function lockTile(root) {
  root.updateMatrixWorld(true);
  root.updateMatrixWorld = fixedWorld;
  root.addEventListener("childadded", attachDetail);
  root.addEventListener("childremoved", invalidateAerial);
}

let cache;
const cleared = new T.Color(), rim = new T.Color(), warm = new T.Color(), side = new T.Vector3();
// horizonColor() of the atmosphere along the middle of the view.
function haze(camera) {
  camera.getWorldDirection(side).setY(0).normalize();
  if (!daylight.value) {
    const city = (0.5 - 0.5 * side.z) ** 2;
    return rim.setRGB(0.092 + 0.113 * city, 0.142 + 0.04 * city, 0.242 - 0.056 * city);
  }
  const [x, z] = sky.sunSide.value;
  const facing = Math.max(0, side.x * x + side.z * z), lobe = facing * facing;
  const glow = lobe * lobe + (lobe - lobe * lobe) * sky.skyParams.value[1];
  return rim.fromArray(sky.skyAway.value).lerp(warm.fromArray(sky.skyGlow.value), glow);
}
function createCache() {
  const target = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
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
        inverseSize: { value: new T.Vector2() },
        border: { value: 0 },
        cubic: { value: false },
        toOld: { value: new T.Matrix4() },
        toNew: { value: new T.Matrix4() },
        fresh: { value: true },
      },
      vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `
    uniform sampler2D image;
    uniform highp sampler2D depths;
    uniform mat4 toOld,toNew;
    uniform vec2 inverseSize;
    uniform float border;
    uniform bool cubic;
    uniform bool fresh;
    vec4 resolveCity(vec2 uv) {
      // Five bilinear samples approximate a separable Catmull-Rom kernel.
      // Normalize the retained weights to preserve constant colours.
      vec2 p=uv/inverseSize-.5;
      vec2 f=fract(p), a=floor(p)+.5;
      vec2 l=-.5*f*(1.-f)*(1.-f), r=-.5*f*f*(1.-f);
      vec2 mid=1.-l-r;
      vec2 m=(a+(f*f*(3.-2.*f)-l)/mid)*inverseSize;
      vec4 c=textureLod(image,m,0.)*mid.x*mid.y;
      c+=textureLod(image,vec2((a.x-1.)*inverseSize.x,m.y),0.)*l.x*mid.y;
      c+=textureLod(image,vec2((a.x+2.)*inverseSize.x,m.y),0.)*r.x*mid.y;
      c+=textureLod(image,vec2(m.x,(a.y-1.)*inverseSize.y),0.)*l.y*mid.x;
      c+=textureLod(image,vec2(m.x,(a.y+2.)*inverseSize.y),0.)*r.y*mid.x;
      return c/(1.-(l.x+r.x)*(l.y+r.y));
    }
    void main(){
      vec2 at=gl_FragCoord.xy+vec2(border);
      ivec2 px=ivec2(at);
      float depth=texelFetch(depths,px,0).r;
      if(fresh){
        gl_FragDepth=depth;
        gl_FragColor=texelFetch(image,px,0);
        return;
      }
      // Guess the old UV using the previous depth at this pixel, project
      // back to the new view and correct once for depth discontinuities.
      vec2 dest=at*inverseSize*2.-1.;
      vec4 q=toOld*vec4(dest,depth*2.-1.,1.);
      vec2 uv=q.xy/q.w*.5+.5;
      float z=textureLod(depths,uv,0.).r;
      vec4 back=toNew*vec4(uv*2.-1.,z*2.-1.,1.);
      uv+=(dest-back.xy/back.w)*.5;
      z=textureLod(depths,uv,0.).r;
      back=toNew*vec4(uv*2.-1.,z*2.-1.,1.);
      gl_FragDepth=z==1.?1.:back.z/back.w*.5+.5;
      gl_FragColor=cubic?resolveCity(uv):textureLod(image,uv,0.);
    }`,
      depthFunc: T.AlwaysDepth,
    }),
  );
  copy.renderOrder = -Infinity;
  copy.frustumCulled = false;
  copy.visible = false;
  copy.userData.vital = true;
  return {
    copy,
    target,
    projection: new T.Matrix4(),
    view: new T.Matrix4(),
    stamp: -Infinity,
    lens: new T.PerspectiveCamera(),
    eye: new T.Vector3(),
    orientation: new T.Quaternion(),
    previous: new T.Matrix4(),
    current: new T.Matrix4(),
    remaining: 0,
  };
}
// Pan and rest both start with this pass. Link it before either.
export async function prepareAerial(renderer, scene, camera, full) {
  if (!cache) {
    cache = createCache();
    scene.add(cache.copy);
  }
  await linkPasses(renderer, [cache.copy], camera, cache.target);
  if (full) await linkPasses(renderer, [cache.copy], camera, full);
}
// During desktop motion the multisample target retains the scenery.
// Any other use of that target invalidates the borrowed capture.
export function releaseAerial(full) {
  if (cache?.borrowed && cache.full === full) cache.version = -1;
}
export function renderAerial(
  renderer,
  scene,
  camera,
  now,
  full = null,
  pan = false,
  maxAge = 490,
) {
  if (!cache) {
    cache = createCache();
    scene.add(cache.copy);
  }
  const { copy, target, projection, view } = cache;
  const { width, height } = renderer.domElement;
  const uniforms = copy.material.uniforms;
  // The desktop pipeline reserves a border in its MSAA buffer. The
  // dynamic layer stays at canvas resolution across mode switches.
  const borrowed = !!full && pan;
  // Single-sample daylight always draws motion natively. Keep its idle
  // target pixel-aligned and reserve overscan only for night gestures.
  const border = full ? (pan ? desktopPad() : 0) : daylight.value ? 0 : pad;
  const w = width + 2 * border,
    h = height + 2 * border;
  const tw = full ? width : w, th = full ? height : h;
  const valid =
    cache.full === full &&
    cache.day === daylight.value &&
    cache.sky === skyEpoch() &&
    cache.version === version &&
    cache.border === border && target.width === tw &&
    target.height === th &&
    projection.equals(camera.projectionMatrix) &&
    now >= cache.stamp;
  const same = valid && view.equals(camera.matrixWorldInverse);
  const lens = !border ? camera : cache.lens;
  if (border && !same) {
    lens.copy(camera, false);
    // The copy shader maps the central rectangle back to the viewport.
    const p = lens.projectionMatrix.elements;
    p[0] *= width / w;
    p[5] *= height / h;
    p[8] *= width / w;
    p[9] *= height / h;
    lens.projectionMatrixInverse.copy(lens.projectionMatrix).invert();
    cache.current.multiplyMatrices(
      lens.projectionMatrix,
      lens.matrixWorldInverse,
    );
  }
  // Allow at most two short moves within the same overscan margin. Keep
  // sampling the original depth and colour, never a reconstructed frame.
  const eligible = pan && camera.position.y >= 500 && !camera.view?.enabled && (!!full || !daylight.value);
  const reuse =
    eligible &&
    valid &&
    !same &&
    cache.remaining > 0 &&
    now - cache.stamp < 37 &&
    Math.abs(cache.orientation.dot(camera.quaternion)) > 0.99999999 &&
    cache.eye.distanceTo(camera.position) *
      height *
      camera.projectionMatrix.elements[5] <
      (full ? 2 * (border - 2) : 40) * (camera.position.y - 150) &&
    withinBorder(camera, cache.eye, width, height, border);
  uniforms.fresh.value = !reuse;
  uniforms.border.value = border;
  uniforms.cubic.value = borrowed && daylight.value;
  if (reuse) {
    cache.remaining--;
    uniforms.toOld.value.multiplyMatrices(
      cache.previous,
      cache.current.invert(),
    );
    uniforms.toNew.value.copy(uniforms.toOld.value).invert();
  } else if (!same || now - cache.stamp >= maxAge) {
    cache.borrowed = borrowed;
    cache.border = border;
    target.setSize(tw, th);
    uniforms.inverseSize.value.set(1 / w, 1 / h);
    cache.remaining = eligible ? 2 : 0;
    cache.eye.copy(camera.position);
    cache.orientation.copy(camera.quaternion);
    cache.previous.multiplyMatrices(
      lens.projectionMatrix,
      lens.matrixWorldInverse,
    );
    cache.full = full;
    cache.day = daylight.value;
    cache.sky = skyEpoch();
    cache.stamp = now;
    cache.version = version;
    projection.copy(camera.projectionMatrix);
    view.copy(camera.matrixWorldInverse);
    // On desktop, reuse the existing MSAA target as scratch space. Store
    // just its resolved pair, avoiding a second multisample allocation.
    try {
      renderer.setRenderTarget(full || target);
      // The rim of the map covers part of a pixel. Resolve the rest to haze
      // instead of black, or the horizon shows a dashed line.
      renderer.getClearColor(cleared);
      renderer.setClearColor(haze(lens), renderer.getClearAlpha());
      try { renderer.render(terrainLayer, lens); }
      finally { renderer.setClearColor(cleared, renderer.getClearAlpha()); }
      if (full && !borrowed) {
        renderer.setRenderTarget(target);
        uniforms.image.value = full.texture;
        uniforms.depths.value = full.depthTexture;
        copy.visible = true;
        renderer.render(copy, camera);
      }
    } catch (error) {
      cache.version = -1;
      throw error;
    } finally {
      renderer.setRenderTarget(full);
      copy.visible = false;
      uniforms.image.value = target.texture;
      uniforms.depths.value = target.depthTexture;
      copy.material.uniformsNeedUpdate = true;
    }
  }
  if (borrowed) {
    renderer.setRenderTarget(target);
    uniforms.image.value = full.texture;
    uniforms.depths.value = full.depthTexture;
    copy.material.uniformsNeedUpdate = true;
  }
  terrainLayer.visible = false;
  copy.visible = true;
  try {
    renderer.render(scene, camera);
    return borrowed ? target : full;
  } finally {
    terrainLayer.visible = true;
    copy.visible = false;
  }
}
