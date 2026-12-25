import{cu as B,cv as G,ag as L,cw as x,cx as P,cn as R,ah as _,af as $,D as F}from"./core-sJdwnwAa.js";import{s as V,a}from"./street-kit-models-CaY-7e-9.js";import{al as A,am as j,an as g}from"./index-CZoDM8_D.js";import{t as S,b as q}from"./three-BCFa43L4.js";import{b as z,d as K,e as O}from"./kauppatori-Bg1SxNCW.js";import"./street-kit-oMvZHSXH.js";import"./large-parts-EDdkbuuV.js";import"./card-only-BB7kUKy5.js";import"./vehicle-datum-BL1Nox2Y.js";import"/hsl-3d/assets/data-34cfa18f25affaee6d1586a9.js";import"./portrait-sheet-Ccc1iTSu.js";import"./face-shape-hNAYFYEM.js";const D=400,at=480,w=0,h=1,N=2;function E(e,t,n=S){const o=.2*t/Math.max(e,1);return!n||o>1.5?w:o>.25?h:N}function H(e,t,n=S){const o=.2*t/Math.max(e,1);return n?Math.max(0,Math.min(1,(o-.25)/.15)):1}const d=[.36,.39,.4],v=[.075,.105,.095],p=[1,.88,.7],b=(e,t)=>{for(let n=0;n<e;n++)t(Math.cos((n+.5)*2*Math.PI/e),Math.sin((n+.5)*2*Math.PI/e))},M=[];M[g.tall]=(e,{head:t})=>{e.use(d,a.metal).turn(0,0,[[0,.17,.55],[.04,.17,.7],[.06,.105,.8],[1.3,.1],[1.35,.085],[t+.12,.06],[t+.2,0]],10),b(4,(n,o)=>{e.use(d,a.metal).bar([[.05*n,t-.1,.05*o],[.62*n,t+.07,.62*o]],.032,5),e.use([.19,.205,.21],a.metal).turn(.78*n,.78*o,[[t-.01,.27],[t+.05,.29],[t+.12,.2],[t+.14,0]],12),e.use(p,a.light).turn(.78*n,.78*o,[[t-.01,.255],[t-.03,.2],[t-.035,0]],12)})};M[g.lantern]=(e,{head:t})=>{e.use([.16,.175,.18],a.metal).turn(0,0,[[0,.13,.55],[.03,.13,.7],[.05,.075],[t-.3,.05],[t-.28,.12],[t-.25,.12]],10),e.use(p,a.light).turn(0,0,[[t-.25,.13],[t+.2,.17]],12),e.use([.16,.175,.18],a.metal).turn(0,0,[[t+.2,.24],[t+.23,.25],[t+.3,.12],[t+.32,0]],12)};M[g.branched]=(e,{head:t})=>{e.use(v,a.metal).turn(0,0,[[0,.34,.6],[.16,.34],[.2,.25],[.8,.2],[.86,.25],[.92,.25],[.98,.14],[1.7,.1],[1.76,.14],[1.84,.14],[1.9,.08],[t-.4,.055],[t-.34,.1],[t-.24,.1],[t-.2,.05],[t+.3,.04]],10);const n=(o,s,r)=>{e.use(p,a.light).turn(o,r,[[s-.2,0],[s-.16,.12],[s,.2],[s+.13,.15]],9),e.use(v,a.metal).turn(o,r,[[s+.12,.16],[s+.16,.15],[s+.24,.05],[s+.3,0]],8)};b(4,(o,s)=>{e.use(v,a.metal).bar([[0,t-.3],[.25,t-.34],[.55,t-.1],[.72,t+.16],[.86,t+.2],[.92,t+.1]].map(([r,i])=>[r*o,i,r*s]),.026,4),n(.92*o,t-.12,.92*s)}),n(0,t+.5,0)};const I=(e,t,n,o)=>e.use(t,a.metal).turn(0,0,[[0,n],[o,n]],3),y=(e,t,n,o,s)=>e.quad([t-s,n,o+s],[t+s,n,o+s],[t+s,n,o-s],[t-s,n,o-s],[0,1,0]),C=[];C[g.tall]=(e,{head:t})=>{I(e,d,.09,t+.12),e.use([.19,.205,.21],a.metal),b(4,(n,o)=>y(e,.78*n,t+.08,.78*o,.24))};C[g.lantern]=(e,{head:t})=>{I(e,[.16,.175,.18],.06,t-.25),e.use(p,a.light).turn(0,0,[[t-.25,.15],[t+.2,.17]],4),e.use([.16,.175,.18],a.metal),y(e,0,t+.25,0,.21)};C[g.branched]=(e,{head:t})=>{I(e,v,.1,t+.3),e.use(p,a.light),b(4,(n,o)=>y(e,.92*n,t-.1,.92*o,.18)),y(e,0,t+.5,0,.18)};const U={value:1},J=new $({uniforms:{growth:U,daylight:q,...O},side:F,vertexShader:`
attribute vec3 anchor,tint;
attribute vec2 turn;
attribute float role;
uniform float growth;
varying vec3 world,n,pigment;
varying float foot;
flat varying float part;
void main(){
foot=anchor.y;
mat2 yaw=mat2(turn.x,-turn.y,turn.y,turn.x);
world=anchor+growth*vec3(yaw*position.xz,position.y).xzy;
n=vec3(yaw*normal.xz,normal.y).xzy;
pigment=tint;part=role;
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec3 world,n,pigment;
varying float foot;
flat varying float part;
  ${z}
  ${K}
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
}`});function Q(e,t=w){const n=V();(t===h?C:M)[e](n,A[e]);const{points:o,corners:s,count:r}=n.done(),i=new B,f=new G(o,12);i.setIndex(new L(s,1));for(const[u,l,c]of[["position",3,0],["normal",3,3],["tint",3,6],["role",1,9]])i.setAttribute(u,new x(f,l,c));return i.userData.count=r,i}async function it(e,t){const n=A.map((r,i)=>{const f=[w,h].map(m=>Q(i,m)),[u]=f,l=new P(new Float32Array(D*5),5).setUsage(R);for(const m of f)m.setAttribute("anchor",new x(l,3,0)),m.setAttribute("turn",new x(l,2,3)),m.instanceCount=0;const c=new _(u,J);return c.name="masts",c.userData.levels=f,c.frustumCulled=!1,c.visible=!1,j(c),c});await(t==null?void 0:t(n)),e.add(...n);let o=w;function s(){for(const r of n){const{instanceCount:i}=r.geometry;o!==N&&(r.geometry=r.userData.levels[o]),r.geometry.instanceCount=i,r.visible=o!==N&&i>0}}return{meshes:n,seen(r,i){U.value=H(r,i),o!==(o=E(r,i))&&s()},show(r,i,f){for(const{geometry:u}of n)u.instanceCount=0;for(let u=0;u<i*f;u+=f){const{geometry:l}=n[r[u+5]];if(l.instanceCount===D)continue;const{array:c}=l.attributes.anchor.data;for(let m=0;m<5;m++)c[5*l.instanceCount+m]=r[u+m];l.instanceCount++}for(const{geometry:u}of n)if(u.instanceCount){const{data:l}=u.attributes.anchor;l.clearUpdateRanges(),l.addUpdateRange(0,5*u.instanceCount),l.needsUpdate=!0}s()}}}export{w as full,E as mastDetail,Q as mastGeometry,H as mastGrowth,it as mastMeshes,at as mastRange,N as none,h as plain};
