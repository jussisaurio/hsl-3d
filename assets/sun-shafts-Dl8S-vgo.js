import{V as g,M as S,f as w}from"./core-ChOuTcgi.js";import{aa as h}from"./index-CU_be_7Q.js";import{s as t}from"./three-CenCGWqz.js";import"./broad-list-C_Dn5mp3.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"./kauppatori-BIgLzN2o.js";import"/hsl-3d/assets/data-e36ff4fb6891b9f718b3b305.js";import"./carriage-materials-pilaA_pG.js";const W=`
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
}`,x=new S,a=new w,o=new g;function b(e){const i=h.sunSpot.value;i.set(0,0,0,1);const n=t.skyParams.value[1],c=t.dayMix.value;if(n<=0||c<=0||t.sunRay.value[1]<-.06)return;const[p,l,u]=t.sunRay.value;if(e.getWorldDirection(o),o.x*p+o.y*l+o.z*u<.15||(x.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.set(p,Math.max(l,.004),u,0).applyMatrix4(x),a.w<=0))return;const r=a.x/a.w*.5+.5,s=a.y/a.w*.5+.5,m=e.projectionMatrix.elements[5]/e.projectionMatrix.elements[0],d=Math.hypot((r-Math.min(1,Math.max(0,r)))*m,s-Math.min(1,Math.max(0,s))),v=.85*Math.min(1,n*1.3)*c*Math.max(0,1-d/.7);i.set(r,s,v,m);const f=t.sunLight.value,M=Math.max(...f,.001),y=t.skyGlow.value;h.sunTint.value.set(...y).addScaledVector(o.set(...f),1/M).multiplyScalar(.5)}export{b as aimShafts,W as shaftGLSL};
