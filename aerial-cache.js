import * as T from "three";
import { daylight, skyEpoch } from "./lighting.js";
import { withoutHidden } from "./presentation/behind-houses.js";
import { keptDraws } from "./presentation/kept-draws.js";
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
// Changes whenever fixed scenery comes or goes.
export const sceneryVersion = () => version;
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
// The stored copy keeps its alpha, the one on screen uses it up.
function keepAlpha(material, on) {
  material.uniforms.raw.value = on;
  material.blendSrcAlpha = on ? T.OneFactor : T.ZeroFactor;
  material.blendDstAlpha = on ? T.ZeroFactor : T.OneFactor;
}
const cleared = new T.Color();
// Leaves cover some of the four samples of a pixel and add their share to the
// alpha of just those, see fillAlpha in lit-shader.js. Over an empty ground of
// three quarters a covered sample is then full, and the average of the four tells
// how much of the pixel the city covers. With one sample a pixel is covered or not.
export const emptyGround = (renderer) => (renderer.sceneSamples ? 0.75 : 0);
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
        raw: { value: false },
        ground: { value: 0 },
      },
      vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `
    uniform sampler2D image;
    uniform highp sampler2D depths;
    uniform mat4 toOld,toNew;
    uniform vec2 inverseSize;
    uniform float border;
    uniform bool cubic;
    uniform bool fresh,raw;
    uniform float ground;
    // The rim of the map covers part of a pixel. Its alpha tells how much, so
    // take the empty rest out again, or the horizon shows a dashed line.
    vec4 whole(vec4 c){return c.a>0.?vec4(c.rgb/c.a,1.):vec4(0.);}
    // Less than the ground is something that moves, and leaves no alpha.
    vec4 shared(vec4 c){
      if(ground==0.)return c;
      return vec4(c.rgb,c.a<ground-.01?1.:clamp((c.a-ground)/(1.-ground),0.,1.));
    }
    float depthAt(ivec2 p){return texelFetch(depths,p,0).r;}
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
        vec4 c=texelFetch(image,px,0);
        gl_FragDepth=depth;
        gl_FragColor=raw?c:vec4(c.rgb,1.);
        if(raw)return;
        c=shared(c);
        float r=depthAt(px+ivec2(1,0)),l=depthAt(px-ivec2(1,0)),t=depthAt(px+ivec2(0,1)),b=depthAt(px-ivec2(0,1));
        // The depth is that of one sample. In a crown before the sky all five may
        // have one, though the twigs cover a quarter: the alpha knows better.
        if(ground>0.?c.a>.99:max(depth,max(max(l,r),max(t,b)))<1.)return;
        // Against the sky the city covers part of a pixel, and its alpha tells
        // how much. Cover as many samples, the sky fills the others. Where the
        // stored depth is the sky's, continue the plane beside it.
        gl_FragColor=whole(c);
        gl_FragColor.a=c.a;
        if(depth==1.&&c.a>0.){
          ivec2 to=r<l?ivec2(1,0):ivec2(-1,0);
          float near=min(l,r);
          if(min(t,b)<near){near=min(t,b);to=b<=t?ivec2(0,-1):ivec2(0,1);}
          gl_FragDepth=clamp(2.*near-depthAt(px+2*to),near,.9999999);
        }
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
      vec4 c=shared(cubic?resolveCity(uv):textureLod(image,uv,0.));
      // Beside the sky alone the alpha tells how much of a pixel the map
      // covers. Elsewhere it is left over from the edges of trees.
      vec2 s=2.*inverseSize;
      float far=max(z,max(max(textureLod(depths,uv+vec2(s.x,0.),0.).r,textureLod(depths,uv-vec2(s.x,0.),0.).r),
        max(textureLod(depths,uv+vec2(0.,s.y),0.).r,textureLod(depths,uv-vec2(0.,s.y),0.).r)));
      gl_FragColor=far==1.?whole(c):vec4(c.rgb,1.);
    }`,
      depthFunc: T.AlwaysDepth,
      // The alpha picks samples and stays out of the image.
      alphaToCoverage: true,
      blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.ZeroFactor,
      blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor,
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
// Pan and rest both start with this pass. Link it before either. Phones draw
// it straight to the canvas, where `full` is null.
export async function prepareAerial(renderer, scene, camera, full) {
  if (!cache) {
    cache = createCache();
    scene.add(cache.copy);
  }
  if (full !== null) await linkPasses(renderer, [cache.copy], camera, cache.target);
  if (full !== undefined) await linkPasses(renderer, [cache.copy], camera, full);
}
// During desktop motion the multisample target retains the scenery.
// Any other use of that target invalidates the borrowed capture.
export function releaseAerial(full) {
  if (cache?.borrowed && cache.full === full) cache.version = -1;
}
// On desktop, reuse the existing MSAA target as scratch space. Store
// just its resolved pair, avoiding a second multisample allocation.
function capture(renderer, camera, lens, full, borrowed, same = false) {
  const { copy, target } = cache, { uniforms } = copy.material;
  try {
    renderer.setRenderTarget(full || target);
    const alpha = renderer.getClearAlpha();
    renderer.getClearColor(cleared);
    renderer.setClearColor(0, uniforms.ground.value = emptyGround(renderer));
    try { withoutHidden(renderer, lens, () => (cache.kept ??= keptDraws(renderer, terrainLayer, copy.material)).draw(lens, same)); }
    finally { renderer.setClearColor(cleared, alpha); }
    if (full && !borrowed) {
      renderer.setRenderTarget(target);
      uniforms.image.value = full.texture;
      uniforms.depths.value = full.depthTexture;
      copy.visible = true;
      keepAlpha(copy.material, true);
      renderer.render(copy, camera);
    }
  } catch (error) {
    cache.version = -1;
    throw error;
  } finally {
    renderer.setRenderTarget(full);
    copy.visible = false;
    keepAlpha(copy.material, false);
    uniforms.image.value = target.texture;
    uniforms.depths.value = target.depthTexture;
    copy.material.uniformsNeedUpdate = true;
  }
}
export function renderAerial(
  renderer,
  scene,
  camera,
  now,
  full = null,
  pan = false,
  maxAge = 490,
  { width, height, part, renew } = renderer.domElement,
) {
  if (!cache) {
    cache = createCache();
    scene.add(cache.copy);
  }
  const { copy, target, projection, view } = cache;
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
  } else if (same && part && full && !border && now - cache.stamp < maxAge) {
    // presentation/kept-view.js draws one part of it anew.
    renew(part, camera, cache.lens, [full, target], width, height, () => capture(renderer, camera, cache.lens, full, false));
    renderer.setRenderTarget(full);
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
    capture(renderer, camera, lens, full, borrowed, same);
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
