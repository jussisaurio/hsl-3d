import{v as w,aV as k}from"./index-BJ8bYcaU.js";import{b2 as x,cB as b,cs as M,cq as B,ah as G,af as P,b4 as C,a_ as A,C as I,ag as L}from"./core-sJdwnwAa.js";import{m as N}from"./BufferGeometryUtils-CzUI4CAw.js";import{b as S,w as _}from"./three-BjYzRBdT.js";import{d as z,b as F,e as j}from"./kauppatori-CPiLmKjg.js";import"./large-parts-BML6BtFK.js";import"./card-only-B54GPs4d.js";import"./vehicle-datum-C00wjl4s.js";import"/hsl-3d/assets/data-5b39baa5d48a99e6242dfb1f.js";import"./portrait-sheet-Dd_AF4nK.js";import"./face-shape-hNAYFYEM.js";function T(m){const d=m*1e3%15e3;return d<7700&&d%2500<200}function K(){const m=[];function c(e,o,t,a,r,i=0){const p=e.index?e.toNonIndexed():e;p.translate(o,t,a);const g=p.attributes.position.count,y=new Float32Array(g*4),h=new I(r).convertLinearToSRGB();for(let u=0;u<g;u++)y.set([h.r,h.g,h.b,i],4*u);p.setAttribute("finish",new L(y,4)),m.push(p)}function s(e,o,t,a,r,i=0,p=32){c(new M(o,e,a-t,p),0,(a+t)/2,0,r,i)}for(const[e,o,t,a]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])c(new x(o,t,o-.08),-.04,e,.1,a);for(let e=0;e<4;e++){const o=e*Math.PI/2,t=(r,i)=>[Math.sin(o)*r-.04,i,Math.cos(o)*r+.1],a=new b(1.33,.11,6,40).rotateY(o);c(a,...t(6.095,39.85),13945534);for(const r of[0,Math.PI/2])c(new x(2.36,.071,.056).rotateZ(r).rotateY(o),...t(6.155,39.85),3425863)}s(1.69,1.56,52.74,53.01,5537916),s(1.69,1.69,53.01,53.15,3425863),s(1.06,1.06,53.13,53.49,5537916),s(.89,.89,53.49,54.53,7509144,1,16),s(1.05,1.05,54.53,54.68,3425863),s(1.08,.24,54.68,55.18,5537916),s(.122,.061,55.16,56.12,3425863);for(let e=0;e<16;e++){const o=e*Math.PI/8;for(const[t,a,r,i]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])c(new M(i,i,r,6),t*Math.sin(o),a+r/2,t*Math.cos(o),3425863)}for(const e of[53.53,54.04])c(new b(1.55,.026,5,32).rotateX(Math.PI/2),0,e,0,3425863);const n=new B;n.position.set(w[0],0,w[1]),n.rotation.y=-k;const v={value:0},l=new G(N(m),new P({uniforms:{daylight:S,...j,lamp:v},vertexShader:`
attribute vec4 finish;
varying vec4 pigment; varying vec3 p,N;
void main(){
p=(modelMatrix*vec4(position,1.)).xyz;
N=mat3(modelMatrix)*normal;
pigment=finish;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float lamp;
varying vec4 pigment; varying vec3 p,N;
    ${z}
    ${F}
void main(){
vec3 n=normalize(N), eye=cameraPosition-p;
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 c=pigment.rgb*(daylight?vec3(.67,.738,.85)+vec3(.54,.44,.33)*sun:vec3(.24,.316,.48));
if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
gl_FragColor=vec4(airlight(eye,c),1.);
}`}));l.layers.enable(1),l.layers.enable(2),n.add(l);const f=new G(new C(1,1),new P({uniforms:{lamp:v,daylight:S},depthWrite:!1,transparent:!0,blending:A,vertexShader:`varying vec2 v;
void main(){
v=uv-.5;
vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
p.z+=1.02;
p.xy+=position.xy*clamp(-p.z*.052,8.,115.);
gl_Position=projectionMatrix*p;
}`,fragmentShader:`varying vec2 v;uniform float lamp;uniform bool daylight;
void main(){
float r=dot(v,v);
float halo=exp(-r*37.)*.34+exp(-r*540.)*.92;
gl_FragColor=vec4(vec3(1.,.97,.865),halo*lamp*(daylight?.49:1.));
}`}));return f.position.y=54,f.layers.enable(2),n.add(f),l.onBeforeRender=()=>{v.value=T(_.value)?1:0},n.release=()=>{for(const e of n.children)e.geometry.dispose(),e.material.dispose();n.removeFromParent()},n}export{k as bearing,w as centre,K as churchCrown,T as flash};
