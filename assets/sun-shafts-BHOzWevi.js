import{g,M as S,V as w}from"./core-BPiLL4g0.js";import{a7 as h}from"./index-CtiuT4j-.js";import{c as t}from"./three-fG_WfEpr.js";import"./fleet-buffers-CZXWsKwI.js";import"./coach-BDmE-_2G.js";import"./vehicle-datum-DwD3vuke.js";import"./kauppatori-DUzJvG5s.js";import"/hsl-3d/assets/data-29b2a1faba85ec468e446858.js";import"./portrait-sheet-BSyoFvK7.js";import"./face-shape-hNAYFYEM.js";const b=`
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
}`,x=new S,a=new w,o=new g;function C(e){const s=h.sunSpot.value;s.set(0,0,0,1);const n=t.skyParams.value[1],c=t.dayMix.value;if(n<=0||c<=0||t.sunRay.value[1]<-.06)return;const[p,l,m]=t.sunRay.value;if(e.getWorldDirection(o),o.x*p+o.y*l+o.z*m<.15||(x.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.set(p,Math.max(l,.004),m,0).applyMatrix4(x),a.w<=0))return;const r=a.x/a.w*.5+.5,i=a.y/a.w*.5+.5,u=e.projectionMatrix.elements[5]/e.projectionMatrix.elements[0],d=Math.hypot((r-Math.min(1,Math.max(0,r)))*u,i-Math.min(1,Math.max(0,i))),v=.85*Math.min(1,n*1.3)*c*Math.max(0,1-d/.7);s.set(r,i,v,u);const f=t.sunLight.value,M=Math.max(...f,.001),y=t.skyGlow.value;h.sunTint.value.set(...y).addScaledVector(o.set(...f),1/M).multiplyScalar(.5)}export{C as aimShafts,b as shaftGLSL};
