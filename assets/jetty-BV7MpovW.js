import{aa as b,an as u,ac as x,a8 as w,D as M}from"./core-BkOVT5Ga.js";import{d as S,b as A,e as F}from"./kauppatori-C8aQz7XX.js";import{b as z}from"./three-B0yUZc18.js";import{aE as G,aF as h,aG as L,aH as j}from"./index-D1hIROYf.js";import"/hsl-3d/assets/data-29208194f820db8bbc48b08b.js";import"./coach-_CHf2vE4.js";import"./fleet-buffers-D9Jdkqx0.js";import"./vehicle-datum-BI5ijPIe.js";import"./portrait-sheet-8mCUkxw9.js";import"./face-shape-hNAYFYEM.js";function U(){const p=[],f=[];function c(e,t,o,a,n){for(const s of[e,t,o,e,o,a])p.push(...s),f.push(n)}const m=G.map(([e,t])=>{const o=Math.max(0,t-j),a=Math.hypot(e,o);return[e,t,e/a,o/a]});for(let e=1;e<m.length;e++){const t=(n,s,i)=>{const[g,v,d,y]=m[n];return[g+d*s,v+y*s,i]},o=e-1,a=e;c(t(o,0,6.8),t(a,0,6.8),t(a,0,19.18),t(o,0,19.18),0);for(const[n,s]of[[6.8,-1],[19.18,1]]){const i=n+s*.27;c(t(o,0,n),t(a,0,n),t(a,0,i),t(o,0,i),1),c(t(o,0,i),t(a,0,i),t(a,.47,i),t(o,.47,i),e%2===0?2:1),c(t(o,.47,i),t(a,.47,i),t(a,.47,n-s*.08),t(o,.47,n-s*.08),1)}}const l=new b;l.setAttribute("position",new u(p,3)),l.setAttribute("tone",new u(f,1));const r=new x(l,new w({uniforms:{daylight:z,...F},side:M,vertexShader:`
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
    ${S}
    ${A}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
float deep=min(1.,abs(local.z-13.)/6.);
vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`}));return r.position.set(h[0],0,h[1]),r.rotation.y=-L,r.layers.enable(1),r.layers.enable(2),r}export{U as jettyArch};
