import{aa as b,an as u,ac as x,a8 as w,D as A}from"./core-DWkOksyo.js";import{d as M,b as S,e as z}from"./kauppatori-gpjJDfpT.js";import{b as F}from"./three-D0BUVBJE.js";import{aA as L,aB as h,aC as B,aD as D}from"./index-BFTbFaij.js";import"/hsl-3d/assets/data-ec0e1d2f4fece604ac3e084c.js";import"./coach-_CHf2vE4.js";import"./fleet-buffers-BQ71bzTE.js";import"./vehicle-datum-BI5ijPIe.js";import"./portrait-sheet-BpZjR3DO.js";import"./face-shape-hNAYFYEM.js";function k(){const p=[],f=[];function c(e,t,o,a,n){for(const s of[e,t,o,e,o,a])p.push(...s),f.push(n)}const m=L.map(([e,t])=>{const o=Math.max(0,t-D),a=Math.hypot(e,o);return[e,t,e/a,o/a]});for(let e=1;e<m.length;e++){const t=(n,s,i)=>{const[g,v,d,y]=m[n];return[g+d*s,v+y*s,i]},o=e-1,a=e;c(t(o,0,6.8),t(a,0,6.8),t(a,0,19.18),t(o,0,19.18),0);for(const[n,s]of[[6.8,-1],[19.18,1]]){const i=n+s*.27;c(t(o,0,n),t(a,0,n),t(a,0,i),t(o,0,i),1),c(t(o,0,i),t(a,0,i),t(a,.47,i),t(o,.47,i),e%2===0?2:1),c(t(o,.47,i),t(a,.47,i),t(a,.47,n-s*.08),t(o,.47,n-s*.08),1)}}const l=new b;l.setAttribute("position",new u(p,3)),l.setAttribute("tone",new u(f,1));const r=new x(l,new w({uniforms:{daylight:F,...z},side:A,vertexShader:`
attribute float tone;
flat varying float finish;
varying vec3 p,local;
void main(){
p=(modelMatrix*vec4(position,1.)).xyz;
local=position; finish=tone;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
flat varying float finish;
varying vec3 p,local;
    ${M}
    ${S}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
float deep=min(1.,abs(local.z-13.)/6.);
vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`}));return r.position.set(h[0],0,h[1]),r.rotation.y=-B,r.layers.enable(1),r.layers.enable(2),r}export{k as jettyArch};
