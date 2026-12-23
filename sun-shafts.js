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

// One grade for the native and reconstructed composites. Deepen midtones,
// lift muted colour more than strong colour, then break up 8-bit banding.
export const gradeGLSL = `
uniform vec3 sunTint;
vec3 grade(vec3 c,float shaft,float dayShare){
 c+=sunTint*shaft*max(1.-c,0.);
 c=clamp(c,0.,1.);
 c=mix(c,c*c*(3.-2.*c),mix(.16,.30,dayShare));
 float light=dot(c,vec3(.3,.59,.11));
 float chroma=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
 c=mix(vec3(light),c,1.+mix(.10,.26,dayShare)*(1.-smoothstep(.0,.55,chroma)));
 c+=vec3(.012,.004,-.012)*dayShare*smoothstep(.25,.85,light)*(1.-light);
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
