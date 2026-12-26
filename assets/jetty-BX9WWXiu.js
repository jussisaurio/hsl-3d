import{B as b,F as u,ah as x,af as M,D as w}from"./core-ChOuTcgi.js";import{e as S,b as A,f as F}from"./kauppatori-Bjyg2JbL.js";import{b as L}from"./three-CzbBqMYQ.js";import{aL as z,aM as h,aN as B,aO as G}from"./index-DL7qVhLe.js";import"/hsl-3d/assets/data-ba11e4c96a7f0ab80fe5b947.js";import"./card-only-RD6dG7wJ.js";import"./broad-list-C_Dn5mp3.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-pilaA_pG.js";function U(){const p=[],f=[];function l(a,t,o,e,n){for(const s of[a,t,o,a,o,e])p.push(...s),f.push(n)}const m=z.map(([a,t])=>{const o=Math.max(0,t-G),e=Math.hypot(a,o);return[a,t,a/e,o/e]});for(let a=1;a<m.length;a++){const t=(n,s,i)=>{const[g,v,d,y]=m[n];return[g+d*s,v+y*s,i]},o=a-1,e=a;l(t(o,0,6.8),t(e,0,6.8),t(e,0,19.18),t(o,0,19.18),0);for(const[n,s]of[[6.8,-1],[19.18,1]]){const i=n+s*.27;l(t(o,0,n),t(e,0,n),t(e,0,i),t(o,0,i),1),l(t(o,0,i),t(e,0,i),t(e,.47,i),t(o,.47,i),a%2===0?2:1),l(t(o,.47,i),t(e,.47,i),t(e,.47,n-s*.08),t(o,.47,n-s*.08),1)}}const c=new b;c.setAttribute("position",new u(p,3)),c.setAttribute("tone",new u(f,1));const r=new x(c,new M({uniforms:{daylight:L,...F},side:w,vertexShader:`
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
}`}));return r.position.set(h[0],0,h[1]),r.rotation.y=-B,r.layers.enable(1),r.layers.enable(2),r}export{U as jettyArch};
