import * as T from "three";
import { daylight } from "./lighting.js";

// Accumulate in display space, matching the rest of the city pipeline.
// History alpha carries log eye depth so distant buildings keep precision.
const resolve = `
uniform sampler2D currentImage,previousImage,glow,wide;
uniform bool daylight;
uniform highp sampler2D currentDepth;
uniform mat4 previousClip;
uniform vec2 size, linearize;
uniform bool valid, stationary;
varying vec2 uvScreen;
void main(){
  vec2 p=uvScreen;
  vec2 f=fract(p*size-.5);
  vec2 sharpened=p+.38*f*(1.-f)*(2.*f-1.)/size;
  vec3 c=texture2D(currentImage,sharpened).rgb;
  vec2 dx=vec2(1.35)/size,dy=vec2(dx.x,-dx.y);
  vec3 a=texture2D(currentImage,p+dx).rgb;
  vec3 b=texture2D(currentImage,p-dx).rgb;
  vec3 d=texture2D(currentImage,p+dy).rgb;
  vec3 e=texture2D(currentImage,p-dy).rgb;
  vec3 lo=min(c,min(min(a,b),min(d,e)));
  vec3 hi=max(c,max(max(a,b),max(d,e)));
  vec3 mean=(a+b+d+e)*.25;
  vec3 color=c+clamp(.21*(c-mean),-.04,.04);
  vec4 filtered=.25*(texture2D(glow,p+dx)+texture2D(glow,p-dx)+texture2D(glow,p+dy)+texture2D(glow,p-dy));
  vec3 scatter=texture2D(wide,p).rgb;
  color*=vec3(1.)-filtered.a*(daylight?vec3(.84,.80,.72):vec3(.65,.66,.69));
  vec3 spill=daylight?.045*filtered.rgb+.117*scatter:.21*filtered.rgb+.68*scatter;
  color+=spill*max(1.-color,0.);
  if(stationary){gl_FragColor=vec4(color,1.);return;}
  ivec2 cell=clamp(ivec2(p*size),ivec2(0),ivec2(size)-1);
  float depth=texelFetch(currentDepth,cell,0).r;
  float z=1./(linearize.x*(2.*depth-1.)+linearize.y);
  if(valid && depth<1.){
    vec4 old=previousClip*vec4(uvScreen*2.-1.,depth*2.-1.,1.);
    vec2 q=old.xy/old.w*.5+.5;
    vec2 drift=(uvScreen-q)*size;
    float speed2=dot(drift,drift);
    if(old.w>0. && speed2<144. && speed2>.002 && all(lessThan(abs(q-.5),vec2(.5)))){
      vec4 history=textureLod(previousImage,q,0.);
      float err=abs(history.a*20.-3.-log2(old.w*z));
      vec3 bounded=clamp(history.rgb,lo+color-c,hi+color-c);
      vec3 delta=abs(history.rgb-color);
      float change=max(delta.x,max(delta.y,delta.z));
      float moving=smoothstep(.002,.25,speed2)*(1.-smoothstep(16.,144.,speed2));
      // Prefer a previous sample only when it was closer to an actual
      // shading point. A pair of bilinear estimates otherwise softens
      // narrow details such as overhead wires with every frame.
      vec2 oldPhase=fract(q*size-.5);
      vec2 benefit=f*(1.-f)-oldPhase*(1.-oldPhase);
      float reliability=smoothstep(.01,.21,benefit.x+benefit.y);
      float keep=.68*reliability*moving*(1.-smoothstep(.041,.092,err))*(1.-smoothstep(.016,.09,change));
      color=mix(color,bounded,keep);
    }
  }
  gl_FragColor=vec4(color,(log2(z)+3.)*.05);
}`;
const present = `
uniform sampler2D screenImage;
void main(){gl_FragColor=vec4(texelFetch(screenImage,ivec2(gl_FragCoord.xy),0).rgb,1.);}
`;

export function temporalCity(scale = 0.75) {
  const triangle = new T.BufferGeometry();
  triangle.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3),
  );
  const camera = new T.Camera();
  const target = () => new T.WebGLRenderTarget(1, 1, { depthBuffer: false });

  let src = target(),
    dst = target();
  const previous = new T.Matrix4(),
    current = new T.Matrix4();
  const lastEye = new T.Vector3(),
    lastRotation = new T.Quaternion();
  let stamp = -Infinity,
    day,
    canvas,
    hasImage = false;
  const u = {
    daylight,
    glow: { value: null },
    wide: { value: null },
    currentImage: { value: null },
    currentDepth: { value: null },
    previousImage: { value: null },
    screenImage: { value: null },
    linearize: { value: new T.Vector2() },
    size: { value: new T.Vector2() },
    previousClip: { value: new T.Matrix4() },
    valid: { value: false },
    stationary: { value: false },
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
    copy = pass(present);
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
      src.width === w &&
      src.height === h &&
      day === daylight.value &&
      lastEye.distanceToSquared(view.position) < 2500 &&
      Math.abs(lastRotation.dot(view.quaternion)) > 0.985;
    src.setSize(w, h);
    dst.setSize(w, h);
    const inverse = view.projectionMatrixInverse;
    current.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse);
    // With no subpixel motion there is no new camera sample to combine.
    // Present directly and seed fresh history on the next moving frame.
    const stationary = continuous && previous.equals(current);
    const valid = continuous && hasImage && !stationary;
    u.valid.value = valid;
    u.stationary.value = stationary;
    u.previousClip.value
      .copy(previous)
      .multiply(view.matrixWorld)
      .multiply(inverse);
    u.linearize.value.set(inverse.elements[11], inverse.elements[15]);
    u.size.value.set(width, height);
    // Mark history invalid until both the resolve and presentation succeed.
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
      u.wide.value = inputs.wide.value;
      u.previousImage.value = src.texture;
      u.screenImage.value = dst.texture;
      renderer.setRenderTarget(stationary ? null : dst);
      renderer.render(combine, camera);
    } finally {
      renderer.setRenderTarget(null);
    }
    if (!stationary) {
      renderer.render(copy, camera);
      const tmp = src;
      src = dst;
      dst = tmp;
    }
    hasImage = !stationary;
    lastEye.copy(view.position);
    lastRotation.copy(view.quaternion);
    previous.copy(current);
    day = daylight.value;
    stamp = now;
  }
  render.reset = reset;
  return render;
}
