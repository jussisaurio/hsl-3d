import{V as g,M as S,f as w}from"./core-ChOuTcgi.js";import{ac as h}from"./index-C5yoStiM.js";import{s as t}from"./three-Bvh_oYfR.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"./kauppatori-B_cxbPGx.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const b=`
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
}`,x=new S,a=new w,o=new g;function C(e){const i=h.sunSpot.value;i.set(0,0,0,1);const n=t.skyParams.value[1],c=t.dayMix.value;if(n<=0||c<=0||t.sunRay.value[1]<-.06)return;const[p,l,m]=t.sunRay.value;if(e.getWorldDirection(o),o.x*p+o.y*l+o.z*m<.15||(x.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.set(p,Math.max(l,.004),m,0).applyMatrix4(x),a.w<=0))return;const r=a.x/a.w*.5+.5,s=a.y/a.w*.5+.5,u=e.projectionMatrix.elements[5]/e.projectionMatrix.elements[0],d=Math.hypot((r-Math.min(1,Math.max(0,r)))*u,s-Math.min(1,Math.max(0,s))),v=.85*Math.min(1,n*1.3)*c*Math.max(0,1-d/.7);i.set(r,s,v,u);const f=t.sunLight.value,M=Math.max(...f,.001),y=t.skyGlow.value;h.sunTint.value.set(...y).addScaledVector(o.set(...f),1/M).multiplyScalar(.5)}export{C as aimShafts,b as shaftGLSL};
