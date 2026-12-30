import{B as b,F as u,ah as x,af as S,D as w}from"./core-ChOuTcgi.js";import{e as M,b as A,f as F}from"./kauppatori-BeM12QNk.js";import{b as z}from"./three-D3PJCD5W.js";import{aQ as L,aR as h,aS as B,aT as G}from"./index-BX1K-Aku.js";import"/hsl-3d/assets/data-888a60f51aac539737b38131.js";import"./card-only-RD6dG7wJ.js";import"./broad-list-uRrbIZsR.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";function Q(){const p=[],f=[];function l(a,t,o,e,n){for(const s of[a,t,o,a,o,e])p.push(...s),f.push(n)}const m=L.map(([a,t])=>{const o=Math.max(0,t-G),e=Math.hypot(a,o);return[a,t,a/e,o/e]});for(let a=1;a<m.length;a++){const t=(n,s,i)=>{const[g,d,v,y]=m[n];return[g+v*s,d+y*s,i]},o=a-1,e=a;l(t(o,0,6.8),t(e,0,6.8),t(e,0,19.18),t(o,0,19.18),0);for(const[n,s]of[[6.8,-1],[19.18,1]]){const i=n+s*.27;l(t(o,0,n),t(e,0,n),t(e,0,i),t(o,0,i),1),l(t(o,0,i),t(e,0,i),t(e,.47,i),t(o,.47,i),a%2===0?2:1),l(t(o,.47,i),t(e,.47,i),t(e,.47,n-s*.08),t(o,.47,n-s*.08),1)}}const c=new b;c.setAttribute("position",new u(p,3)),c.setAttribute("tone",new u(f,1));const r=new x(c,new S({uniforms:{daylight:z,...F},side:w,vertexShader:`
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
    ${A}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
float deep=min(1.,abs(local.z-13.)/6.);
vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
c*=daylight?skyTone*(.37+.63*deep)+sunTone*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`}));return r.position.set(h[0],0,h[1]),r.rotation.y=-B,r.layers.enable(1),r.layers.enable(2),r}export{Q as jettyArch};
