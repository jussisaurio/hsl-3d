import{cu as U,cv as B,ab as G,cw as N,cx as L,cm as P,ac as R,a8 as _,D as $}from"./core-BkOVT5Ga.js";import{s as F,a}from"./street-kit-models-CaY-7e-9.js";import{al as S,am as V,an as g}from"./index-D1hIROYf.js";import{t as h,b as j}from"./three-B0yUZc18.js";import{b as q,d as z,e as K}from"./kauppatori-C8aQz7XX.js";import"./street-kit-oMvZHSXH.js";import"./fleet-buffers-D9Jdkqx0.js";import"./coach-_CHf2vE4.js";import"./vehicle-datum-BI5ijPIe.js";import"/hsl-3d/assets/data-29208194f820db8bbc48b08b.js";import"./portrait-sheet-8mCUkxw9.js";import"./face-shape-hNAYFYEM.js";const A=400,s0=480,y=0,x=1,d=2;function O(e,t,n=h){const o=.2*t/Math.max(e,1);return!n||o>1.5?y:o>.25?x:d}const I=[.36,.39,.4],v=[.075,.105,.095],p=[1,.88,.7],b=(e,t)=>{for(let n=0;n<e;n++)t(Math.cos((n+.5)*2*Math.PI/e),Math.sin((n+.5)*2*Math.PI/e))},C=[];C[g.tall]=(e,{head:t})=>{e.use(I,a.metal).turn(0,0,[[0,.17,.55],[.04,.17,.7],[.06,.105,.8],[1.3,.1],[1.35,.085],[t+.12,.06],[t+.2,0]],10),b(4,(n,o)=>{e.use(I,a.metal).bar([[.05*n,t-.1,.05*o],[.62*n,t+.07,.62*o]],.032,5),e.use([.19,.205,.21],a.metal).turn(.78*n,.78*o,[[t-.01,.27],[t+.05,.29],[t+.12,.2],[t+.14,0]],12),e.use(p,a.light).turn(.78*n,.78*o,[[t-.01,.255],[t-.03,.2],[t-.035,0]],12)})};C[g.lantern]=(e,{head:t})=>{e.use([.16,.175,.18],a.metal).turn(0,0,[[0,.13,.55],[.03,.13,.7],[.05,.075],[t-.3,.05],[t-.28,.12],[t-.25,.12]],10),e.use(p,a.light).turn(0,0,[[t-.25,.13],[t+.2,.17]],12),e.use([.16,.175,.18],a.metal).turn(0,0,[[t+.2,.24],[t+.23,.25],[t+.3,.12],[t+.32,0]],12)};C[g.branched]=(e,{head:t})=>{e.use(v,a.metal).turn(0,0,[[0,.34,.6],[.16,.34],[.2,.25],[.8,.2],[.86,.25],[.92,.25],[.98,.14],[1.7,.1],[1.76,.14],[1.84,.14],[1.9,.08],[t-.4,.055],[t-.34,.1],[t-.24,.1],[t-.2,.05],[t+.3,.04]],10);const n=(o,s,r)=>{e.use(p,a.light).turn(o,r,[[s-.2,0],[s-.16,.12],[s,.2],[s+.13,.15]],9),e.use(v,a.metal).turn(o,r,[[s+.12,.16],[s+.16,.15],[s+.24,.05],[s+.3,0]],8)};b(4,(o,s)=>{e.use(v,a.metal).bar([[0,t-.3],[.25,t-.34],[.55,t-.1],[.72,t+.16],[.86,t+.2],[.92,t+.1]].map(([r,i])=>[r*o,i,r*s]),.026,4),n(.92*o,t-.12,.92*s)}),n(0,t+.5,0)};const D=(e,t,n,o)=>e.use(t,a.metal).turn(0,0,[[0,n],[o,n]],3),w=(e,t,n,o,s)=>e.quad([t-s,n,o+s],[t+s,n,o+s],[t+s,n,o-s],[t-s,n,o-s],[0,1,0]),M=[];M[g.tall]=(e,{head:t})=>{D(e,I,.09,t+.12),e.use([.19,.205,.21],a.metal),b(4,(n,o)=>w(e,.78*n,t+.08,.78*o,.24))};M[g.lantern]=(e,{head:t})=>{D(e,[.16,.175,.18],.06,t-.25),e.use(p,a.light).turn(0,0,[[t-.25,.15],[t+.2,.17]],4),e.use([.16,.175,.18],a.metal),w(e,0,t+.25,0,.21)};M[g.branched]=(e,{head:t})=>{D(e,v,.1,t+.3),e.use(p,a.light),b(4,(n,o)=>w(e,.92*n,t-.1,.92*o,.18)),w(e,0,t+.5,0,.18)};const E=new _({uniforms:{daylight:j,...K},side:$,vertexShader:`
attribute vec3 anchor,tint;
attribute vec2 turn;
attribute float role;
varying vec3 world,n,pigment;
varying float foot;
flat varying float part;
void main(){
foot=anchor.y;
mat2 yaw=mat2(turn.x,-turn.y,turn.y,turn.x);
world=anchor+vec3(yaw*position.xz,position.y).xzy;
n=vec3(yaw*normal.xz,normal.y).xzy;
pigment=tint;part=role;
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec3 world,n,pigment;
varying float foot;
flat varying float part;
  ${q}
  ${z}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n),c;
if(dot(N,view)<0.)N=-N;
if(part==${a.light}.)c=daylight?vec3(.76,.765,.75)*(.80+.16*N.y):pigment*1.9;
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=pigment*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=pigment*(vec3(.17,.21,.30)+vec3(.50,.34,.18)*(.6-.4*N.y)*(1.-.6*smoothstep(3.,9.,world.y-foot)));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function H(e,t=y){const n=F();(t===x?M:C)[e](n,S[e]);const{points:o,corners:s,count:r}=n.done(),i=new U,f=new B(o,12);i.setIndex(new G(s,1));for(const[u,l,c]of[["position",3,0],["normal",3,3],["tint",3,6],["role",1,9]])i.setAttribute(u,new N(f,l,c));return i.userData.count=r,i}async function r0(e,t){const n=S.map((r,i)=>{const f=[y,x].map(m=>H(i,m)),[u]=f,l=new L(new Float32Array(A*5),5).setUsage(P);for(const m of f)m.setAttribute("anchor",new N(l,3,0)),m.setAttribute("turn",new N(l,2,3)),m.instanceCount=0;const c=new R(u,E);return c.name="masts",c.userData.levels=f,c.frustumCulled=!1,c.visible=!1,V(c),c});await(t==null?void 0:t(n)),e.add(...n);let o=y;function s(){for(const r of n){const{instanceCount:i}=r.geometry;o!==d&&(r.geometry=r.userData.levels[o]),r.geometry.instanceCount=i,r.visible=o!==d&&i>0}}return{meshes:n,seen(r,i){o!==(o=O(r,i))&&s()},show(r,i,f){for(const{geometry:u}of n)u.instanceCount=0;for(let u=0;u<i*f;u+=f){const{geometry:l}=n[r[u+5]];if(l.instanceCount===A)continue;const{array:c}=l.attributes.anchor.data;for(let m=0;m<5;m++)c[5*l.instanceCount+m]=r[u+m];l.instanceCount++}for(const{geometry:u}of n)if(u.instanceCount){const{data:l}=u.attributes.anchor;l.clearUpdateRanges(),l.addUpdateRange(0,5*u.instanceCount),l.needsUpdate=!0}s()}}}export{y as full,O as mastDetail,H as mastGeometry,r0 as mastMeshes,s0 as mastRange,d as none,x as plain};
