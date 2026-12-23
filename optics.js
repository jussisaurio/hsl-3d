import {renderAerial, releaseAerial, desktopPad} from "./aerial-cache.js";
import { compactDevice } from "./device.js";
import * as T from "three";
import { daylight, sky } from "./lighting.js";
import { aimShafts, gradeGLSL, shaftGLSL, shaftUniforms } from "./sun-shafts.js";

// The map uses display-referred materials everywhere, including when its
// destination is an offscreen render target. Keep Three's basic props in
// that same colour space on both paths.
export function displayMaterial(options) {
  const mat = new T.MeshBasicMaterial(options);
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <colorspace_fragment>",
      "gl_FragColor=sRGBTransferOETF(gl_FragColor);",
    );
  };
  return mat;
}
const vertexShader = `
varying vec2 st;
void main(){
 st=position.xy*.5+.5;
 gl_Position=vec4(position.xy,0.,1.);
}`;
// Keep the blur and sharpen taps inside the actual rendered viewport.
// The sampler already clamps the lower edges to the first texel.
const sourceUV = `uniform vec2 pixel, sourceScale;
vec2 sourceUV(vec2 uv){
 return min(uv,vec2(1.)-.5*pixel)*sourceScale;
}`;
// Reconstruct view-space positions from the actual camera, including the
// off-axis mobile composition. Use the smaller of the two depth gradients
// to keep the horizon from contaminating normals on the edge of a building.
const gather = `
varying vec2 st;
uniform sampler2D frame,depths;
${sourceUV}
uniform vec2 rayScale,depthScale;
uniform vec3 rayOrigin;
uniform float dayShare;
// The inverse perspective matrix is sparse, even with a shifted
// principal point. Share its centre ray across all 17 depth reads.
vec3 positionAt(vec2 uv,vec3 ray){
 float d=textureLod(depths,sourceUV(uv),0.).r;
 return ray/(depthScale.x*(d*2.-1.)+depthScale.y);
}
vec3 gradient(vec3 p,vec2 origin,vec3 ray,vec2 stepUV){
 vec3 delta=vec3(2.*rayScale*stepUV,0.);
 vec3 l=p-positionAt(origin-stepUV,ray-delta);
 vec3 r=positionAt(origin+stepUV,ray+delta)-p;
 return abs(l.z)<abs(r.z)?l:r;
}
float contact(){
 vec2 uv=(floor(st/pixel)+.5)*pixel;
 vec3 ray=rayOrigin+vec3(rayScale*(uv*2.-1.),0.);
 vec3 p=positionAt(uv,ray);
 if(p.z< -2300.)return 0.;
 vec3 tangent=gradient(p,uv,ray,vec2(pixel.x,0.));
 vec3 bitangent=gradient(p,uv,ray,vec2(0.,pixel.y));
 vec3 N=normalize(cross(tangent,bitangent));
 // At arm's length a metre-wide kernel projects hundreds of pixels,
 // leaving sharp, displaced silhouettes behind hands and headrests.
 float radius=min(10.,max(.085,-p.z*mix(.039,.019,smoothstep(8.,65.,-p.z))));
 float pixels=clamp(radius/(-p.z*pixel.y*.8284),3.,48.);
 // Interleave the sample spiral over adjacent half-resolution texels.
 // The composite gathers all phases and the sequence stays fixed in time.
 vec2 tile=mod(floor(gl_FragCoord.xy),4.);
 float phase=6.2831853*fract(dot(tile,vec2(.25,.5625)));
 vec2 direction=vec2(cos(phase),sin(phase));
 float ao=0.;
 for(int i=0;i<12;i++){
   float t=(float(i)+1.)/12.;
   vec2 offset=round(direction*(1.+pixels*t*t))*pixel;
   vec3 v=positionAt(uv+offset,ray+vec3(2.*rayScale*offset,0.))-p;
   float d2=max(dot(v,v),.0001);
   float weight=1.-smoothstep(.0,radius*radius,d2);
   ao+=max(dot(N,v)*inversesqrt(d2)-.13,0.)*weight;
   direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
 }
 return min(.62,ao*.249);
}
void main(){
 vec3 c=texture2D(frame,sourceUV(st)).rgb;
 float peak=max(c.r,max(c.g,c.b));
 float energy=mix(smoothstep(.34,.91,peak),smoothstep(.72,.975,peak),dayShare);
 gl_FragColor=vec4(c*energy,contact());
}`;
const blur = `
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
 vec4 sum=vec4(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture2D(glow,st+vec2(float(x),float(y))*tap);
 gl_FragColor=sum/9.;
}`;
// The widest blur carries sun shafts in its otherwise unused alpha.
const scatterBlur = blur
  .replace("void main(){", shaftGLSL + "\nvoid main(){")
  .replace("gl_FragColor=sum/9.;", "gl_FragColor=vec4(sum.rgb/9.,shafts(st));");
const finish = `
uniform sampler2D frame,glow,wide;
uniform float dayShare;
${sourceUV}
${gradeGLSL}
varying vec2 st;
void main(){
 vec3 c=texture2D(frame,sourceUV(st)).rgb;
 vec2 dx=vec2(1.,1.)*pixel*1.35;
 vec2 dy=vec2(dx.x,-dx.y);
 vec4 filtered=.25*(texture2D(glow,st+dx)+texture2D(glow,st-dx)+texture2D(glow,st+dy)+texture2D(glow,st-dy));
 vec4 far=texture2D(wide,st);
 vec3 scatter=far.rgb;
 vec3 micro=.25*(texture2D(frame,sourceUV(st+dx)).rgb+texture2D(frame,sourceUV(st-dx)).rgb+texture2D(frame,sourceUV(st+dy)).rgb+texture2D(frame,sourceUV(st-dy)).rgb);
 c+=clamp((c-micro)*.15,-.026,.026);
 c*=vec3(1.)-filtered.a*mix(vec3(.65,.66,.69),vec3(.84,.80,.72),dayShare);
 vec3 spill=mix(.21*filtered.rgb+.68*scatter,.045*filtered.rgb+.117*scatter,dayShare);
 c+=spill*max(1.-c,0.);
 gl_FragColor=vec4(grade(c,far.a,dayShare),1.);
}`;
// Exact texel copy for the portrait viewport and the adaptive fallback.
// The input texture is already display-referred.
const copy = `
uniform sampler2D frame;
void main(){
 gl_FragColor=texelFetch(frame,ivec2(gl_FragCoord.xy),0);
}`;
function createPipeline(samples, portrait = false) {
  const depth = new T.DepthTexture(1, 1, T.UnsignedIntType);
  const full = new T.WebGLRenderTarget(1, 1, {
    depthTexture: portrait ? null : depth,
    resolveDepthBuffer: !portrait,
    samples,
  });
  const half = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const halo = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const wide = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const tri = new T.BufferGeometry();
  tri.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3),
  );
  const uniforms = {
    dayShare: sky.dayMix,
    frame: { value: full.texture },
    depths: { value: depth },
    pixel: { value: new T.Vector2() },
    sourceScale: { value: new T.Vector2(1,1) },
    rayScale: { value: new T.Vector2() },
    rayOrigin: { value: new T.Vector3() },
    depthScale: { value: new T.Vector2() },
    glow: { value: half.texture },
    wide: { value: wide.texture },
    ...shaftUniforms,
  };
  const camera = new T.Camera();
  function pass(fragmentShader, params = uniforms) {
    const screen = new T.Mesh(
      tri,
      new T.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: params,
        depthWrite: false,
        depthTest: false,
      }),
    );
    screen.frustumCulled = false;
    return screen;
  }
  const capture = pass(gather),
    compose = pass(finish),
    resolve = pass(copy);
  const tap1 = { value: new T.Vector2() },
    tap2 = { value: new T.Vector2() };
  const blur1 = pass(blur, { glow: uniforms.glow, tap: tap1 }),
    blur2 = pass(scatterBlur, { ...uniforms, glow: { value: halo.texture }, tap: tap2 });
  return (renderer, scene, view, idle, effects, w, h, reconstruct = false, maxAge, moving = false) => {
    // Keep storage stable across gestures. Direct draws occupy the
    // lower-left viewport. Only moving terrain consumes the guard band.
    const extra = portrait || reconstruct ? 0 : 2 * desktopPad();
    full.setSize(w + extra, h + extra);
    full.viewport.set(0, 0, moving ? full.width : w, moving ? full.height : h);
    renderer.setRenderTarget(full);
    if (!moving) releaseAerial(full);
    let source = full;
    if (idle) source = renderAerial(renderer, scene, view, idle, full, moving, maxAge);
    else renderer.render(scene, view);
    uniforms.frame.value = source.texture;
    uniforms.depths.value = source.depthTexture;
    if (!effects) {
      renderer.setRenderTarget(null);
      renderer.render(resolve, camera);
      return;
    }
    half.setSize(Math.ceil(w / 2), Math.ceil(h / 2));
    halo.setSize(Math.ceil(w / 6), Math.ceil(h / 6));
    wide.setSize(Math.ceil(w / 12), Math.ceil(h / 12));
    uniforms.pixel.value.set(1 / w, 1 / h);
    uniforms.sourceScale.value.set(w / source.width, h / source.height);
    const m = view.projectionMatrixInverse.elements;
    uniforms.rayScale.value.set(m[0], m[5]);
    uniforms.rayOrigin.value.set(m[12], m[13], m[14]);
    uniforms.depthScale.value.set(m[11], m[15]);
    tap1.value.set(2 / w, 2 / h);
    tap2.value.set(8 / w, 8 / h);
    aimShafts(view);
    renderer.setRenderTarget(half);
    renderer.render(capture, camera);
    renderer.setRenderTarget(halo);
    renderer.render(blur1, camera);
    renderer.setRenderTarget(wide);
    renderer.render(blur2, camera);
    if (reconstruct) return uniforms;
    renderer.setRenderTarget(null);
    renderer.render(compose, camera);
  };
}
let pipeline, portraitPipeline, temporal;
const lastEye = new T.Vector3();
const lastRotation = new T.Quaternion();
const nativePan = new URLSearchParams(globalThis.location?.search).has("nativePan");
if (new URLSearchParams(globalThis.location?.search).has("temporal") && !compactDevice())
  import("./temporal.js").then(m => { temporal = m.temporalCity(); }).catch(console.warn);
export function renderPortrait(renderer, scene, camera, w, h) {
  if (!renderer.sceneSamples) return renderer.render(scene, camera);
  portraitPipeline ??= createPipeline(renderer.sceneSamples, true);
  portraitPipeline(renderer, scene, camera, 0, false, w, h);
}

function usesPipeline(renderer, quality) {
  return quality >= 0.8 && !compactDevice() && renderer.capabilities.maxSamples >= 4;
}

// Match the output colour space of renderCity. Three keys shader programs
// by the current render target at compile time, including hidden meshes.
export function cityCompileTarget(renderer, quality) {
  return renderer.sceneSamples || usesPipeline(renderer, quality) ? new T.WebGLRenderTarget(1, 1) : null;
}
// Speculative warmups can fall back to first draw. A caller installing a
// required resource must instead observe rejection and release its staging.
export function compileCity(...args) {
  return linkCity(...args).catch(() => {});
}
export function linkCity(renderer, object, camera, quality, scene) {
  const target = cityCompileTarget(renderer, quality);
  const previous = renderer.getRenderTarget();
  try {
    if (target) renderer.setRenderTarget(target);
    return renderer.compileAsync(object, camera, scene);
  } finally {
    if (target) {
      renderer.setRenderTarget(previous);
      target.dispose();
    }
  }
}

export function renderCity(renderer, scene, camera, quality, idle = 0, pan = 0, settling = 0, settleAge = 100) {
  const effects = usesPipeline(renderer, quality);
  // The input clock stays awake after gestures. Only cache this interval
  // if the eye is stationary. renderAerial also checks the projection,
  // full view matrix and scene version before restoring a previous frame.
  const still = settling && lastEye.equals(camera.position) && lastRotation.equals(camera.quaternion);
  const delta = pan ? lastEye.distanceTo(camera.position) : 0;
  lastEye.copy(camera.position);
  lastRotation.copy(camera.quaternion);
  if (!effects && !renderer.sceneSamples) {
    // Overscan costs more than a native draw on fast swipes.
    if (pan && !nativePan && !daylight.value && camera.position.y >= 500 &&
        !camera.view?.enabled && delta > 0 &&
        delta * renderer.domElement.height * camera.projectionMatrix.elements[5] <
          24 * (camera.position.y - 150))
      renderAerial(renderer, scene, camera, pan, null, true);
    else if (idle) renderAerial(renderer, scene, camera, idle);
    // The dynamic layer keeps drawing on every tick. Nearby scenery
    // has a shorter lifetime to keep foliage and water moving.
    else if (still) renderAerial(renderer, scene, camera, settling, null, false, settleAge);
    else renderer.render(scene, camera);
    return;
  }
  pipeline ??= createPipeline(renderer.sceneSamples || 4);
  const { width, height } = renderer.domElement;
  if (temporal && effects && !idle)
    return temporal(pipeline, renderer, scene, camera, width, height);
  temporal?.reset();
  const moving = pan && !nativePan && camera.position.y >= 500 &&
    !camera.view?.enabled && delta > 0 &&
    delta * height * camera.projectionMatrix.elements[5] < 32 * (camera.position.y - 150);
  if (moving) return pipeline(renderer, scene, camera, pan, effects, width, height, false, 37, true);
  pipeline(renderer, scene, camera, still ? settling : idle, effects, width, height, false, still ? settleAge : undefined);
}
