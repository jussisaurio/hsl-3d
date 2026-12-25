import{ct as C,cu as M,ab as N,cv as g,cw as x,cl as I,ac as A,a8 as S,D as U}from"./core-DWkOksyo.js";import{s as B,a as c}from"./street-kit-models-CaY-7e-9.js";import{ai as b,aj as D,ak as p}from"./index-BPfxA8Jh.js";import{b as z}from"./three-BgMn9ldl.js";import{b as G,d as L,e as P}from"./kauppatori-B_GPhL9D.js";import"./street-kit-oMvZHSXH.js";import"./fleet-buffers-BQ71bzTE.js";import"./coach-_CHf2vE4.js";import"./vehicle-datum-BI5ijPIe.js";import"/hsl-3d/assets/data-ec0e1d2f4fece604ac3e084c.js";import"./portrait-sheet-D_wfvQIm.js";import"./face-shape-hNAYFYEM.js";const y=400,T=480,w=[.36,.39,.4],f=[.075,.105,.095],v=[1,.88,.7],d=(e,t)=>{for(let n=0;n<e;n++)t(Math.cos((n+.5)*2*Math.PI/e),Math.sin((n+.5)*2*Math.PI/e))},l=[];l[p.tall]=(e,{head:t})=>{e.use(w,c.metal).turn(0,0,[[0,.17,.55],[.04,.17,.7],[.06,.105,.8],[1.3,.1],[1.35,.085],[t+.12,.06],[t+.2,0]],10),d(4,(n,a)=>{e.use(w,c.metal).bar([[.05*n,t-.1,.05*a],[.62*n,t+.07,.62*a]],.032,5),e.use([.19,.205,.21],c.metal).turn(.78*n,.78*a,[[t-.01,.27],[t+.05,.29],[t+.12,.2],[t+.14,0]],12),e.use(v,c.light).turn(.78*n,.78*a,[[t-.01,.255],[t-.03,.2],[t-.035,0]],12)})};l[p.lantern]=(e,{head:t})=>{e.use([.16,.175,.18],c.metal).turn(0,0,[[0,.13,.55],[.03,.13,.7],[.05,.075],[t-.3,.05],[t-.28,.12],[t-.25,.12]],10),e.use(v,c.light).turn(0,0,[[t-.25,.13],[t+.2,.17]],12),e.use([.16,.175,.18],c.metal).turn(0,0,[[t+.2,.24],[t+.23,.25],[t+.3,.12],[t+.32,0]],12)};l[p.branched]=(e,{head:t})=>{e.use(f,c.metal).turn(0,0,[[0,.34,.6],[.16,.34],[.2,.25],[.8,.2],[.86,.25],[.92,.25],[.98,.14],[1.7,.1],[1.76,.14],[1.84,.14],[1.9,.08],[t-.4,.055],[t-.34,.1],[t-.24,.1],[t-.2,.05],[t+.3,.04]],10);const n=(a,s,r)=>{e.use(v,c.light).turn(a,r,[[s-.2,0],[s-.16,.12],[s,.2],[s+.13,.15]],9),e.use(f,c.metal).turn(a,r,[[s+.12,.16],[s+.16,.15],[s+.24,.05],[s+.3,0]],8)};d(4,(a,s)=>{e.use(f,c.metal).bar([[0,t-.3],[.25,t-.34],[.55,t-.1],[.72,t+.16],[.86,t+.2],[.92,t+.1]].map(([r,o])=>[r*a,o,r*s]),.026,4),n(.92*a,t-.12,.92*s)}),n(0,t+.5,0)};const R=new S({uniforms:{daylight:z,...P},side:U,vertexShader:`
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
  ${G}
  ${L}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n),c;
if(dot(N,view)<0.)N=-N;
if(part==${c.light}.)c=daylight?vec3(.76,.765,.75)*(.80+.16*N.y):pigment*1.9;
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=pigment*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=pigment*(vec3(.17,.21,.30)+vec3(.50,.34,.18)*(.6-.4*N.y)*(1.-.6*smoothstep(3.,9.,world.y-foot)));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function _(e){const t=B();l[e](t,b[e]);const{points:n,corners:a,count:s}=t.done(),r=new C,o=new M(n,12);r.setIndex(new N(a,1));for(const[i,m,u]of[["position",3,0],["normal",3,3],["tint",3,6],["role",1,9]])r.setAttribute(i,new g(o,m,u));return r.userData.count=s,r}async function W(e,t){const n=b.map((a,s)=>{const r=_(s),o=new x(new Float32Array(y*5),5).setUsage(I);r.setAttribute("anchor",new g(o,3,0)),r.setAttribute("turn",new g(o,2,3)),r.instanceCount=0;const i=new A(r,R);return i.name="masts",i.frustumCulled=!1,i.visible=!1,D(i),i});return await(t==null?void 0:t(n)),e.add(...n),{meshes:n,show(a,s,r){for(const{geometry:o}of n)o.instanceCount=0;for(let o=0;o<s*r;o+=r){const{geometry:i}=n[a[o+5]];if(i.instanceCount===y)continue;const{array:m}=i.attributes.anchor.data;for(let u=0;u<5;u++)m[5*i.instanceCount+u]=a[o+u];i.instanceCount++}for(const{geometry:o}of n)if(o.instanceCount){const{data:i}=o.attributes.anchor;i.clearUpdateRanges(),i.addUpdateRange(0,5*o.instanceCount),i.needsUpdate=!0}for(const o of n)o.visible=o.geometry.instanceCount>0}}}export{_ as mastGeometry,W as mastMeshes,T as mastRange};
