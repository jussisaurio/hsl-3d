import{aa as b,an as h,ac as x,a8 as M,D as w}from"./core-DPoXBQoV.js";import{f as A,e as S,k as z}from"./kauppatori-CMJ4VIjd.js";import{b as F}from"./three-BqYlIVtz.js";import{ao as u,ap as L}from"./index-B_fALibY.js";import"/hsl-3d/assets/data-b6466c9fd338a94e397331bb.js";import"./coach-BhTswhSt.js";import"./fleet-buffers-Bp7ReJyp.js";import"./vehicle-datum-C_jyikIH.js";import"./road-car-BxvHQ4fO.js";import"./carriage-materials-DtlQlsNx.js";function I(){const f=[],m=[];function c(o,t,e,a,n){for(const s of[o,t,e,o,e,a])f.push(...s),m.push(n)}const l=[[-2.45,1.58,-1,0]];for(let o=0;o<=32;o++){const t=Math.PI*(1-o/32);l.push([2.45*Math.cos(t),6.04+2.45*Math.sin(t),Math.cos(t),Math.sin(t)])}l.push([2.45,1.58,1,0]);for(let o=1;o<l.length;o++){const t=(n,s,i)=>{const[v,d,g,y]=l[n];return[v+g*s,d+y*s,i]},e=o-1,a=o;c(t(e,0,6.8),t(a,0,6.8),t(a,0,19.18),t(e,0,19.18),0);for(const[n,s]of[[6.8,-1],[19.18,1]]){const i=n+s*.27;c(t(e,0,n),t(a,0,n),t(a,0,i),t(e,0,i),1),c(t(e,0,i),t(a,0,i),t(a,.47,i),t(e,.47,i),o%2===0?2:1),c(t(e,.47,i),t(a,.47,i),t(a,.47,n-s*.08),t(e,.47,n-s*.08),1)}}const p=new b;p.setAttribute("position",new h(f,3)),p.setAttribute("tone",new h(m,1));const r=new x(p,new M({uniforms:{daylight:F,...z},side:w,vertexShader:`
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
    ${A}
    ${S}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
float deep=min(1.,abs(local.z-13.)/6.);
vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`}));return r.position.set(u[0],0,u[1]),r.rotation.y=-L,r.layers.enable(1),r.layers.enable(2),r}export{I as jettyArch};
