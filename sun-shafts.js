import { Matrix4, Vector3, Vector4 } from "three";
import { sky } from "./lighting.js";

// March from each texel of the widest blur towards the sun and count open
// sky. At a twelfth of the resolution this is about 1% of the frame's texels.
export const shaftGLSL = `
uniform sampler2D frame,depths;
uniform vec2 sourceScale;
uniform vec4 sunSpot;
float shafts(vec2 uv){
 if(sunSpot.z<=0.)return 0.;
 vec2 path=sunSpot.xy-uv,wide=path*vec2(sunSpot.w,1.);
 float reach=length(wide);
 float fade=exp(-2.1*reach);
 if(fade<.03)return 0.;
 path*=min(1.,.75/max(reach,.0001));
 float jitter=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float open=0.,total=0.;
 for(int i=0;i<16;i++){
  float t=(float(i)+jitter)/16.;
  vec2 q=clamp(uv+path*t,vec2(.002),vec2(.998))*sourceScale;
  float weight=.35+t;
  if(textureLod(depths,q,0.).r>.9999995){
   vec3 c=textureLod(frame,q,0.).rgb;
   open+=weight*smoothstep(.42,.92,dot(c,vec3(.3,.55,.15)));
  }
  total+=weight;
 }
 return sunSpot.z*fade*open/total;
}`;

// Only light sources and glints spill over their edges.
export const glowGLSL = `
vec4 bright(vec4 c){
 float peak=max(c.r,max(c.g,c.b));
 return c*mix(smoothstep(.34,.91,peak),smoothstep(.80,.99,peak),dayShare);
}`;
// Everything after the scene, shared by the native and the reconstructed
// composites: local contrast, contact shade, glow, then one grade. Deepen
// midtones, lift muted colour more than strong colour and leave pale
// highlights neutral. Last, break up 8-bit banding.
export const finishGLSL = `
uniform vec3 sunTint;
uniform float dayShare;
${glowGLSL}
// Four bilinear reads cover the 4x4 texels that share one set of phases.
// Start from a texel corner so every texel has the same weight; otherwise
// the interleaving shows through as a dotted screen.
vec4 nearby(sampler2D glow,vec2 uv,vec2 pixel){
 vec2 a=2.*pixel,b=vec2(a.x,-a.y);
 uv=floor(uv/a+.5)*a;
 return .25*(texture2D(glow,uv+a)+texture2D(glow,uv-a)+texture2D(glow,uv+b)+texture2D(glow,uv-b));
}
vec3 finish(vec3 c,vec4 near,vec4 far){
 c+=clamp((c-near.rgb)*.18,-.03,.03);
 c*=1.-near.a*mix(vec3(.65,.66,.69),vec3(.92,.88,.80),dayShare);
 vec3 spill=mix(.21,.03,dayShare)*bright(near).rgb+mix(.62,.10,dayShare)*far.rgb;
 c+=(spill+sunTint*far.a)*max(1.-c,0.);
 c=clamp(c,0.,1.);
 c=mix(c,c*c*(3.-2.*c),mix(.16,.26,dayShare));
 float light=dot(c,vec3(.3,.59,.11));
 float chroma=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
 float muted=(1.-smoothstep(.0,.55,chroma))*(1.-.8*dayShare*smoothstep(.5,.85,light));
 c=mix(vec3(light),c,1.+mix(.10,.28,dayShare)*muted);
 float noise=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 return c+(noise-.5)/255.;
}`;

const clip = new Matrix4(), point = new Vector4(), forward = new Vector3();
export const shaftUniforms = {
  sunSpot: { value: new Vector4() },
  sunTint: { value: new Vector3() },
};

// Shafts need a low sun near the frame. Elsewhere the march exits at once.
export function aimShafts(view) {
  const spot = shaftUniforms.sunSpot.value;
  spot.set(0, 0, 0, 1);
  const veil = sky.skyParams.value[1], day = sky.dayMix.value;
  if (veil <= 0 || day <= 0 || sky.sunRay.value[1] < -0.06) return;
  const [x, y, z] = sky.sunRay.value;
  view.getWorldDirection(forward);
  if (forward.x * x + forward.y * y + forward.z * z < 0.15) return;
  clip.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse);
  point.set(x, Math.max(y, 0.004), z, 0).applyMatrix4(clip);
  if (point.w <= 0) return;
  const u = (point.x / point.w) * 0.5 + 0.5, v = (point.y / point.w) * 0.5 + 0.5;
  const aspect = view.projectionMatrix.elements[5] / view.projectionMatrix.elements[0];
  const outside = Math.hypot((u - Math.min(1, Math.max(0, u))) * aspect, v - Math.min(1, Math.max(0, v)));
  const strength = 0.85 * Math.min(1, veil * 1.3) * day * Math.max(0, 1 - outside / 0.7);
  spot.set(u, v, strength, aspect);
  const light = sky.sunLight.value, peak = Math.max(...light, 0.001);
  const glow = sky.skyGlow.value;
  shaftUniforms.sunTint.value.set(...glow).addScaledVector(forward.set(...light), 1 / peak).multiplyScalar(0.5);
}
