import { withoutHidden } from "./presentation/behind-houses.js";
import {prepareAerial, renderAerial, releaseAerial, desktopPad, terrainLayer} from "./aerial-cache.js";
import { compactDevice, phoneFloor, smoothTouch } from "./device.js";
import * as T from "three";
import { daylight, sky } from "./lighting.js";
import { cut, setDetail } from "./lit-shader.js";
import { sizedTargets } from "./presentation/sized-targets.js";
import { linkPasses, programReady } from "./presentation/program-ready.js";
import { hazeGLSL } from "./sky-uniforms.js";
import { wetStreet } from "./wet-street.js";
import { afterCity } from "./light-field.js";
import { finishGLSL, glowGLSL, shaftUniforms, airUniforms, clearAir, lampAir, veilGLSL, veilUniforms } from "./finish.js";
import { foggy, placed, showery } from "./weather-air.js";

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
// off-axis mobile composition. The half-size image keeps the plain colour
// beside the occlusion, so the composite can take its glow and its local
// contrast from the same four reads.
const rays = `
varying vec2 st;
uniform sampler2D frame,depths;
${sourceUV}
uniform vec2 rayScale,depthScale;
uniform vec3 rayOrigin,sunAt;
uniform mat4 eyeToWorld;
uniform vec4 dusk;
uniform vec2 damp;
uniform float dayShare,turn,cabin;
${hazeGLSL}
// The inverse perspective matrix is sparse, even with a shifted
// principal point. Share its centre ray across all nine depth reads.
float depthAt(vec2 uv){return textureLod(depths,sourceUV(uv),0.).r;}
vec3 positionAt(float d,vec3 ray){
 return ray/(depthScale.x*(d*2.-1.)+depthScale.y);
}`;
const gather = rays + veilGLSL + `
float contact(){
 ${cut("ao") ? "return 0.;" : ""}
 vec2 uv=(floor(st/pixel)+.5)*pixel;
 vec3 ray=rayOrigin+vec3(rayScale*(uv*2.-1.),0.);
 float d=depthAt(uv);
 if(d>=1.)return 0.;
 vec3 p=positionAt(d,ray);
 // The fittings of a cabin wear their shade in the baked light. Here every
 // lamp strip and handrail would get a fuzzy dark rim of its own.
 float room=1.-cabin*(1.-smoothstep(5.,9.,-p.z));
 if(p.z< -2300.||room<=0.)return 0.;
 // At arm's length a metre-wide kernel projects hundreds of pixels,
 // leaving sharp, displaced silhouettes behind hands and headrests.
 float radius=min(14.,max(.085,-p.z*mix(.075,.036,smoothstep(8.,65.,-p.z))));
 float pixels=clamp(radius/(-p.z*pixel.y*.8284),3.,46.);
 // Interleave angle and distance over adjacent half-resolution texels.
 // The composite gathers all phases. Where drawings are collected, the turn
 // changes the sequence each time, and they add up to a smooth shade.
 vec2 tile=mod(floor(gl_FragCoord.xy),4.);
 float phase=3.1415927*fract(dot(tile,vec2(.25,.5625))+turn*.7548777);
 float jitter=.35+.65*fract(dot(tile,vec2(.5625,.25))+turn*.5698403);
 vec2 direction=vec2(cos(phase),sin(phase));
 float ao=0.;
 for(int i=0;i<4;i++){
   float t=(float(i)+jitter)*.25;
   vec2 offset=round(direction*(1.+pixels*t*t))*pixel;
   vec3 delta=vec3(2.*rayScale*offset,0.);
   // Two opposite points of any plane lie on one line through its centre,
   // however steeply it is seen, and their directions cancel. What is left
   // over measures how far the surface folds, without needing a normal.
   vec3 a=positionAt(depthAt(uv+offset),ray+delta)-p;
   vec3 b=positionAt(depthAt(uv-offset),ray-delta)-p;
   vec2 reach=max(vec2(dot(a,a),dot(b,b)),1e-6);
   vec3 fold=a*inversesqrt(reach.x)+b*inversesqrt(reach.y);
   float weight=1.-smoothstep(0.,1.5*radius*radius,max(reach.x,reach.y));
   if(dot(fold,p)<0.)ao+=max(length(fold)-.13,0.)*weight;
   direction=vec2(direction.x-direction.y,direction.x+direction.y)*.7071;
 }
 // The air in front hides shade as it hides the wall that wears it.
 float haze=hazeShare(-mat3(eyeToWorld)*p,eyeToWorld[3].y,dayShare>.5,dusk.y,sunAt,damp.y);
 return room*min(.7,ao*.36)*(1.-haze)*smoothstep(-2300.,-1700.,p.z);
}
void main(){
 vec4 fog=vec4(0.,0.,0.,1.);
 if(veiled)fog=veilAt(st,positionAt(min(depthAt(st),.99999994),rayOrigin+vec3(rayScale*(st*2.-1.),0.)));
 // Fog hides the lamps behind it, and their glow with them.
 gl_FragColor=vec4(through(texture2D(frame,sourceUV(st)).rgb,fog),contact()*fog.a);
}`;
const blur = `
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
 vec4 sum=vec4(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=PICK(texture2D(glow,st+vec2(float(x),float(y))*tap));
 gl_FragColor=sum/9.;
}`;
const brightBlur = blur
  .replace("void main(){", "uniform float dayShare;" + glowGLSL + "void main(){")
  .replace("PICK", "bright");
// The widest blur carries sun shafts in its otherwise unused alpha.
const scatterBlur = (glsl = "", rays = "0.") => blur
  .replace("PICK", "")
  .replace("void main(){", glsl + "\nvoid main(){")
  .replace("gl_FragColor=sum/9.;", `gl_FragColor=vec4(sum.rgb/9.,${rays});`);
const finish = `
uniform sampler2D frame,glow,wide;
${sourceUV}
${finishGLSL}
varying vec2 st;
uniform sampler2D depths;
uniform vec2 rayScale,depthScale;
uniform vec3 rayOrigin;
void main(){
 vec2 at=sourceUV(st);
 vec3 ray=rayOrigin+vec3(rayScale*(st*2.-1.),0.);
 ray/=depthScale.x*(min(textureLod(depths,at,0.).r,.99999994)*2.-1.)+depthScale.y;
 float away=length(ray);
 gl_FragColor=vec4(finish(through(texture2D(frame,at).rgb,veilAt(st,ray)),nearby(glow,st,pixel),farGlow(wide,st,away),airAt(st,away)+lampsInAir(st,away)),1.);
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
  const flat = (width = 1, height = 1) => new T.WebGLRenderTarget(width, height, { depthBuffer: false });
  const targetsFor = sizedTargets(flat, [2, 6, 12, 4, 4]);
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
    eyeToWorld: { value: new T.Matrix4() }, // linkPasses draws before there is a view
    sunAt: sky.sunRay, dusk: sky.skyParams, damp: sky.weatherAir,
    turn: { value: 0 },
    cabin: { value: 0 },
    glow: { value: null },
    wide: { value: null },
    ...shaftUniforms,
    ...airUniforms,
    ...lampAir,
    ...veilUniforms,
  };
  const camera = new T.Camera();
  function pass(fragmentShader, params = uniforms, glslVersion = null) {
    const screen = new T.Mesh(
      tri,
      new T.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: params,
        glslVersion,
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
  const bright = { value: null };
  const scatter = { ...uniforms, glow: bright, tap: tap2 };
  const blur1 = pass(brightBlur, { ...uniforms, tap: tap1 }),
    blur2 = pass(scatterBlur(), scatter);
  let aim, beams, aimAir, march, settle, drawVeil;
  draw.link = async (renderer, effects) => {
    const target = flat();
    await Promise.all([
      linkPasses(renderer, effects ? [compose] : [resolve], camera, null),
      effects && linkPasses(renderer, [capture, blur1, blur2], camera, target),
    ]);
    target.dispose();
  };
  // The last pass of a phone that has no time for effects.
  draw.linkPlain = (renderer) => linkPasses(renderer, [resolve], camera, null);
  return draw;
  function draw(renderer, scene, view, idle, effects, w, h, reconstruct = false, maxAge, moving = false) {
    // Keep storage stable across gestures. Direct draws occupy the
    // lower-left viewport. Only moving terrain consumes the guard band.
    // A phone has none, it draws a moving map afresh.
    const extra = portrait || smoothTouch ? 0 : 2 * desktopPad();
    const room = reconstruct || { width: w, height: h };
    full.setSize(room.width + extra, room.height + extra);
    full.viewport.set(0, 0, moving ? full.width : w, moving ? full.height : h);
    // Only the passes, a cached view and wet ground ask for the depth.
    full.resolveDepthBuffer = !portrait && !!(effects || idle || wetStreet.mirror);
    renderer.setRenderTarget(full);
    if (!moving) releaseAerial(full);
    let source = full;
    uniforms.turn.value = reconstruct?.turn ?? 0;
    if (reconstruct) setDetail(w / renderer.domElement.width * room.detail, w / room.width);
    if (idle) source = renderAerial(renderer, scene, view, idle, full, moving, maxAge, { ...reconstruct, width: w, height: h });
    else withoutHidden(renderer, view, () => renderer.render(scene, view));
    setDetail(1);
    if (!portrait) wetStreet.mirror?.(renderer, view, source, w, h);
    if (effects && source.depthTexture) afterCity.bounce?.(renderer, view, source, w, h);
    uniforms.frame.value = source.texture;
    uniforms.depths.value = source.depthTexture;
    if (!effects) {
      renderer.setRenderTarget(null);
      renderer.render(resolve, camera);
      return;
    }
    const [half, halo, wide, raw, mist] = targetsFor(w, h);
    uniforms.glow.value = half.texture;
    bright.value = halo.texture;
    uniforms.wide.value = wide.texture;
    uniforms.pixel.value.set(1 / w, 1 / h);
    uniforms.sourceScale.value.set(w / source.width, h / source.height);
    const m = view.projectionMatrixInverse.elements;
    uniforms.rayScale.value.set(m[0], m[5]);
    uniforms.rayOrigin.value.set(m[12], m[13], m[14]);
    uniforms.depthScale.value.set(m[11], m[15]);
    uniforms.eyeToWorld.value = view.matrixWorld;
    uniforms.cabin.value = view.userData.cabin ? 1 : 0;
    tap1.value.set(2 / w, 2 / h);
    tap2.value.set(8 / w, 8 / h);
    if (aim) aim(view);
    else if (sky.skyParams.value[1] > 0 && !cut("rays")) {
      aim = () => {};
      import("./sun-shafts.js").then(async (m) => {
        beams = pass(scatterBlur(m.shaftGLSL, "shafts(st)"), scatter);
        await linkPasses(renderer, [beams], camera, wide);
        aim = m.aimShafts;
      }).catch(console.warn);
    }
    if (aimAir === undefined && !cut("air")) {
      aimAir = null;
      import("./air.js").then(async ({ airPass, settleGLSL, aimAir: next }) => {
        march = pass(rays + airPass.glsl, { ...uniforms, ...airPass.uniforms });
        settle = pass(settleGLSL, { air: { value: null } });
        await linkPasses(renderer, [march, settle], camera, raw);
        aimAir = next;
      }).catch(console.warn);
    }
    const fogs = foggy() || showery();
    if (fogs && drawVeil === undefined) {
      drawVeil = null;
      import("./fog-air.js").then((m) => m.fogAir(renderer, { pass, rays, uniforms, camera }))
        .then((ready) => { drawVeil = ready; }).catch(console.warn);
    }
    veilUniforms.veiled.value = !!(fogs && drawVeil);
    if (veilUniforms.veiled.value) drawVeil(view, w, h, !!reconstruct);
    // The march through the fog has sun and lamps of its own.
    if (veilUniforms.veiled.value && foggy()) clearAir();
    else if (aimAir?.(view)) {
      renderer.setRenderTarget(raw);
      renderer.render(march, camera);
      settle.material.uniforms.air.value = raw.texture;
      renderer.setRenderTarget(mist);
      renderer.render(settle, camera);
      airUniforms.air.value = mist.texture;
    } else clearAir();
    renderer.setRenderTarget(half);
    renderer.render(capture, camera);
    renderer.setRenderTarget(halo);
    renderer.render(blur1, camera);
    renderer.setRenderTarget(wide);
    renderer.render(shaftUniforms.sunSpot.value.z ? beams : blur2, camera);
    if (reconstruct) return uniforms;
    renderer.setRenderTarget(null);
    renderer.render(compose, camera);
  }
}
// The drawing has fewer pixels than the canvas, which has those of the screen.
export function sceneSize(renderer) {
  const { width, height } = renderer.domElement, share = renderer.sceneShare || 1;
  return { width: Math.round(width * share), height: Math.round(height * share) };
}
let pipeline, portraitPipeline, temporal, drawMarked, linking = false, plain = false;
const lastEye = new T.Vector3();
const lastRotation = new T.Quaternion();
const nativePan = cut("pan");
// Moving views draw three quarters of the pixels each way. A view that
// holds still is native, where the terrain cache makes it cheap.
let held = 0;
// A phone has few pixels to save, and no room for a second set of images.
let reducing = !cut("upscale") && !smoothTouch;
function prepareUpscale(renderer) {
  reducing = false;
  return import("./temporal.js").then(async (m) => {
    drawMarked = m.drawMarked;
    temporal = await m.temporalCity().prepare(renderer);
  }).catch(console.warn);
}
// Draws once more as a view does that is the average of many drawings.
export const otherWays = (material, draw) => drawMarked?.(material, draw);
// Whether a view at rest is the average of many drawings.
export const cityCollected = () => !!temporal;
// Whether the last drawing took all its scenery from the cache.
export const cityKept = () => !!temporal?.kept;
// Until this is there, a sweep over the city is drawn like any other view.
let layer;
export async function loadMovingLayer() {
  return layer = await import("./presentation/moving-layer.js");
}
// The passes of a moving and of a resting map.
export function prepareMotion(renderer, scene, camera) {
  if (!usesPipeline(renderer)) return Promise.resolve();
  const full = new T.WebGLRenderTarget(1, 1, { samples: renderer.sceneSamples || 4 });
  return Promise.all([reducing && prepareUpscale(renderer), prepareAerial(renderer, scene, camera, full)])
    .finally(() => full.dispose());
}
export function renderPortrait(renderer, scene, camera, w, h) {
  if (!renderer.sceneSamples) return renderer.render(scene, camera);
  portraitPipeline ??= createPipeline(renderer.sceneSamples, true);
  portraitPipeline(renderer, scene, camera, 0, false, w, h);
}

// Quality only ever takes pixels away. A slow card that lost these passes had
// to shade every pixel of a moving view.
function usesPipeline(renderer) {
  return (!compactDevice() || smoothTouch) && renderer.capabilities.maxSamples >= 4;
}

// Match the output colour space of renderCity. Three keys shader programs
// by the current render target at compile time, including hidden meshes.
export function cityCompileTarget(renderer) {
  return renderer.sceneSamples || usesPipeline(renderer) ? new T.WebGLRenderTarget(1, 1) : null;
}
// Speculative warmups can fall back to first draw. A caller installing a
// required resource must instead observe rejection and release its staging.
export function compileCity(...args) {
  return linkCity(...args).catch(() => {});
}
export function linkCity(renderer, object, camera, quality, scene) {
  const target = cityCompileTarget(renderer);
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
// Resolves once the meshes can be drawn without waiting for a program.
export async function linkReady(renderer, meshes, camera, quality, scene) {
  if (!meshes.length) return;
  compileCity(renderer, { traverse: (visit) => meshes.forEach(visit), traverseVisible() {} }, camera, quality, scene);
  const programs = new Set(meshes.map(({ material }) => renderer.properties.get(material).currentProgram));
  await Promise.all([...programs].map((program) => program && programReady(renderer, program)));
}

export function renderCity(renderer, scene, camera, quality, idle = 0, pan = 0, settling = 0, settleAge = 100) {
  const effects = placed.drawn = renderer.keepEffects ?? (usesPipeline(renderer) && !(smoothTouch && quality < phoneFloor && (plain || !pipeline)));
  renderer.hasEffects = effects; // ?report=parts keeps them as they are
  // The input clock stays awake after gestures. Only cache this interval
  // if the eye is stationary. renderAerial also checks the projection,
  // full view matrix and scene version before restoring a previous frame.
  const fixed = lastEye.equals(camera.position) && lastRotation.equals(camera.quaternion);
  const still = settling && fixed;
  held = fixed ? held + 1 : 0;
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
    else if (idle) renderAerial(renderer, scene, camera, idle, null, false, settleAge);
    // The dynamic layer keeps drawing on every tick. Nearby scenery
    // has a shorter lifetime to keep foliage and water moving.
    else if (still) renderAerial(renderer, scene, camera, settling, null, false, settleAge);
    else renderer.render(scene, camera);
    return;
  }
  if (!pipeline) {
    pipeline = createPipeline(renderer.sceneSamples || 4);
    linking = true;
    // The other last pass comes behind it. Until it is there the effects stay on: without
    // it the picture was black for a second when a phone first gave them up.
    pipeline.link(renderer, effects).finally(() => { linking = false; })
      .then(() => effects && smoothTouch && pipeline.linkPlain(renderer)).finally(() => { plain = true; });
  }
  // Nothing is on screen yet, so a frame without its last pass can wait.
  if (linking) return;
  const { width, height } = sceneSize(renderer);
  // Lines that must cover a pixel need to know how large it is just now.
  renderer.drawnShare = renderer.sceneShare;
  const moving = pan && !nativePan && !smoothTouch && camera.position.y >= 500 &&
    !camera.view?.enabled && delta > 0 &&
    delta * height * camera.projectionMatrix.elements[5] < 32 * (camera.position.y - 150) &&
    layer?.movingLayerReady(renderer, scene, terrainLayer);
  if (reducing && effects) prepareUpscale(renderer);
  if (temporal && effects)
    return temporal(pipeline, renderer, scene, camera,
      { width, height, held, pan: moving ? pan : 0, idle: still ? settling : idle, maxAge: still || idle ? settleAge : undefined });
  temporal?.reset();
  if (moving) return pipeline(renderer, scene, camera, pan, effects, width, height, false, 37, true);
  pipeline(renderer, scene, camera, still ? settling : idle, effects, width, height, false, still || idle ? settleAge : undefined);
}
