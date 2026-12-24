import * as T from "three";
import { daylight, sky, skyEpoch } from "./lighting.js";
import { airUniforms, finishGLSL, shaftUniforms } from "./finish.js";
import { linkPasses } from "./presentation/program-ready.js";

// Keep one source-resolution sample before lighting and sharpening.
// The next frame never feeds an earlier reconstruction back into itself.
// History alpha carries log eye depth so distant buildings keep precision.
const resolve = `
uniform sampler2D currentImage,previousImage,glow,wide;
uniform highp sampler2D currentDepth;
uniform mat4 previousClip;
uniform vec2 size, linearize, sourceScale;
uniform bool valid;
uniform vec2 rayScale;
uniform vec3 rayOrigin;
${finishGLSL}
varying vec2 uvScreen;
// The scene occupies the lower-left corner of a target that keeps the
// native size. Stay half a texel inside it.
vec3 scene(vec2 uv){return texture2D(currentImage,min(uv,1.-.5/size)*sourceScale).rgb;}
void main(){
  vec2 p=uvScreen;
  // Five bilinear taps. Weight the outer neighbours along each axis
  // by the sample phase so we sharpen less on aligned texels.
  vec2 pixel=p*size-.5;
  vec2 f=fract(pixel), origin=floor(pixel)+.5;
  vec2 phase=f*(1.-f);
  vec2 l=.5*phase*(1.-f),r=.5*phase*f;
  vec2 center=p+.45*phase*(2.*f-1.)/size;
  vec3 c=scene(center);
  vec3 a=scene(vec2((origin.x-1.)/size.x,center.y));
  vec3 b=scene(vec2((origin.x+2.)/size.x,center.y));
  vec3 d=scene(vec2(center.x,(origin.y-1.)/size.y));
  vec3 e=scene(vec2(center.x,(origin.y+2.)/size.y));
  vec3 lo=min(c,min(min(a,b),min(d,e)));
  vec3 hi=max(c,max(max(a,b),max(d,e)));
  vec3 detail=(c-a)*l.x+(c-b)*r.x+(c-d)*l.y+(c-e)*r.y;
  vec3 color=c+clamp(detail+.23*(c-(a+b+d+e)*.25),-.08,.08);
  if(valid){
    ivec2 cell=clamp(ivec2(p*size),ivec2(0),ivec2(size)-1);
    float depth=texelFetch(currentDepth,cell,0).r;
    float z=1./(linearize.x*(2.*depth-1.)+linearize.y);
    if(depth<1.){
      vec4 old=previousClip*vec4(uvScreen*2.-1.,depth*2.-1.,1.);
      vec2 q=old.xy/old.w*.5+.5;
      vec2 drift=(uvScreen-q)*size;
      float speed2=dot(drift,drift);
      if(old.w>0. && speed2<144. && speed2>.002 && all(lessThan(abs(q-.5),vec2(.5)))){
        vec4 history=textureLod(previousImage,q,0.);
        float err=abs(history.a*20.-3.-log2(old.w*z));
        vec3 bounded=clamp(history.rgb,lo,hi);
        vec3 delta=abs(history.rgb-c);
        float change=max(delta.x,max(delta.y,delta.z));
        float moving=smoothstep(.002,.25,speed2)*(1.-smoothstep(16.,144.,speed2));
        // Prefer a previous sample only when it was closer to an actual
        // shading point. A pair of bilinear estimates otherwise softens
        // narrow details such as overhead wires with every frame.
        vec2 oldPhase=fract(q*size-.5);
        vec2 benefit=phase-oldPhase*(1.-oldPhase);
        float reliability=smoothstep(-.05,.17,benefit.x+benefit.y);
        float keep=.80*reliability*moving*(1.-smoothstep(.041,.092,err))*(1.-smoothstep(.035,.18,change));
        // Preserve some local contrast even when history wins. Never
        // sharpen the historical sample or write it back to history.
        color+=keep*(bounded-mix(c,color,.45));
      }
    }
  }
  float ends=texelFetch(currentDepth,clamp(ivec2(p*size),ivec2(0),ivec2(size)-1),0).r;
  float away=length((rayOrigin+vec3(rayScale*(p*2.-1.),0.))/(linearize.x*(min(ends,.99999994)*2.-1.)+linearize.y));
  gl_FragColor=vec4(finish(color,nearby(glow,p,1./size),farGlow(wide,p,away),airAt(p,away)),1.);
}`;
const capture = `
uniform sampler2D currentImage;
uniform highp sampler2D currentDepth;
uniform vec2 linearize;
void main(){
  ivec2 cell=ivec2(gl_FragCoord.xy);
  float depth=texelFetch(currentDepth,cell,0).r;
  float inverseZ=linearize.x*(2.*depth-1.)+linearize.y;
  vec3 c=texelFetch(currentImage,cell,0).rgb;
  gl_FragColor=vec4(c,(3.-log2(max(inverseZ,0.00001)))*.05);
}`;

export function temporalCity(scale = 0.75) {
  const triangle = new T.BufferGeometry();
  triangle.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3),
  );
  const camera = new T.Camera();
  const history = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const previous = new T.Matrix4(),
    current = new T.Matrix4();
  const lastEye = new T.Vector3(),
    lastRotation = new T.Quaternion();
  let stamp = -Infinity,
    displayWidth,
    displayHeight,
    day,
    lastSky,
    canvas,
    hasImage = false;
  const u = {
    dayShare: sky.dayMix,
    ...shaftUniforms,
    ...airUniforms,
    rayScale: { value: new T.Vector2() },
    rayOrigin: { value: new T.Vector3() },
    glow: { value: null },
    wide: { value: null },
    currentImage: { value: null },
    currentDepth: { value: null },
    previousImage: { value: null },
    linearize: { value: new T.Vector2() },
    size: { value: new T.Vector2() },
    sourceScale: { value: new T.Vector2(1, 1) },
    previousClip: { value: new T.Matrix4() },
    valid: { value: false },
  };
  function pass(fragmentShader) {
    const material = new T.ShaderMaterial({
      uniforms: u,
      depthTest: false,
      depthWrite: false,
      fragmentShader,
      vertexShader: `varying vec2 uvScreen;
void main(){uvScreen=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`,
    });
    const mesh = new T.Mesh(triangle, material);
    mesh.frustumCulled = false;
    return mesh;
  }
  const combine = pass(resolve),
    store = pass(capture);
  function reset() {
    stamp = -Infinity;
  }
  function render(pipeline, renderer, scene, view, w, h) {
    const now = performance.now();
    if (canvas !== renderer.domElement) {
      canvas = renderer.domElement;
      canvas.addEventListener("webglcontextrestored", reset);
      reset();
    }
    const width = Math.max(1, Math.round(w * scale)),
      height = Math.max(1, Math.round(h * scale));
    const continuous =
      now - stamp < 150 &&
      displayWidth === w &&
      displayHeight === h &&
      day === daylight.value && lastSky === skyEpoch() &&
      lastEye.distanceToSquared(view.position) < 2500 &&
      Math.abs(lastRotation.dot(view.quaternion)) > 0.985;
    displayWidth = w;
    displayHeight = h;
    history.setSize(width, height);
    const inverse = view.projectionMatrixInverse;
    current.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse);
    // With no subpixel motion there is no new camera sample to combine.
    // Present directly and seed fresh history on the next moving frame.
    const stationary = continuous && previous.equals(current);
    const valid = continuous && hasImage && !stationary;
    u.valid.value = valid;

    u.previousClip.value
      .copy(previous)
      .multiply(view.matrixWorld)
      .multiply(inverse);
    u.linearize.value.set(inverse.elements[11], inverse.elements[15]);
    u.size.value.set(width, height);
    // Mark history invalid until both presentation and history capture succeed.
    stamp = -Infinity;
    try {
      const inputs = pipeline(
        renderer,
        scene,
        view,
        0,
        true,
        width,
        height,
        true,
      );
      u.currentImage.value = inputs.frame.value;
      u.currentDepth.value = inputs.depths.value;
      u.glow.value = inputs.glow.value;
      u.rayScale.value.copy(inputs.rayScale.value);
      u.rayOrigin.value.copy(inputs.rayOrigin.value);
      u.sourceScale.value.copy(inputs.sourceScale.value);
      u.wide.value = inputs.wide.value;
      u.previousImage.value = history.texture;
      renderer.setRenderTarget(null);
      renderer.render(combine, camera);
      if (!stationary) {
        renderer.setRenderTarget(history);
        renderer.render(store, camera);
      }
    } finally {
      renderer.setRenderTarget(null);
    }
    hasImage = !stationary;
    lastEye.copy(view.position);
    lastRotation.copy(view.quaternion);
    previous.copy(current);
    day = daylight.value;
    lastSky = skyEpoch();
    stamp = now;
  }
  render.reset = reset;
  // Link both programs before the first moving frame needs them.
  render.prepare = (renderer) =>
    Promise.all([linkPasses(renderer, [combine], camera, null), linkPasses(renderer, [store], camera, history)])
      .then(() => render);
  return render;
}
