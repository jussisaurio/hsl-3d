import{g as M,M as w,V as S}from"./core-Dw9skMP8.js";import{_ as h}from"./index-BOexdHbE.js";import{s as a}from"./three-BaNCZ3QB.js";import"./fleet-buffers-DvJ3di5k.js";import"./street-strips-DtaqybPs.js";import"/hsl-3d/assets/data-9699b511ff91c616d4b2f4c7.js";import"./kauppatori-BvHKKPJq.js";import"./surface-pO7-YlmH.js";import"./carriage-materials-DDEOH7pK.js";const D=`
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
}`,d=new w,e=new S,o=new M;function G(t){const r=h.sunSpot.value;r.set(0,0,0,1);const n=a.skyParams.value[1],s=a.dayMix.value;if(n<=0||s<=0||a.sunRay.value[1]<-.06)return;const[i,c,u]=a.sunRay.value;if(t.getWorldDirection(o),o.x*i+o.y*c+o.z*u<.15||(d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),e.set(i,Math.max(c,.004),u,0).applyMatrix4(d),e.w<=0))return;const l=e.x/e.w*.5+.5,p=e.y/e.w*.5+.5,m=t.projectionMatrix.elements[5]/t.projectionMatrix.elements[0],x=Math.hypot((l-Math.min(1,Math.max(0,l)))*m,p-Math.min(1,Math.max(0,p))),v=.85*Math.min(1,n*1.3)*s*Math.max(0,1-x/.7);r.set(l,p,v,m);const f=a.sunLight.value,y=Math.max(...f,.001),g=a.skyGlow.value;h.sunTint.value.set(...g).addScaledVector(o.set(...f),1/y).multiplyScalar(.5)}async function W(t,r,n,s){const i=t.getRenderTarget();t.setRenderTarget(s);const c=t.compileAsync(r,n);t.setRenderTarget(i),await c}export{G as aimShafts,W as link,D as shaftGLSL};
