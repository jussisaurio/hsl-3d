const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-WP_wiY-D.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-DVrCZWHc.js","assets/index-D1hIROYf.js","assets/core-BkOVT5Ga.js","assets/fleet-buffers-D9Jdkqx0.js","assets/coach-_CHf2vE4.js","assets/vehicle-datum-BI5ijPIe.js","assets/kauppatori-C8aQz7XX.js","assets/three-B0yUZc18.js","assets/portrait-sheet-8mCUkxw9.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/service-notices-B7c97xkT.js","assets/dialog-B1CsjZaQ.js","assets/api-client-C4gQxkEd.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-CpyCxD2N.js","assets/stops-BVH8ZL9j.js","assets/departure-signs-CyGztqs9.js","assets/boards-wmTVXwVb.js","assets/stop-register-F5R4f5y9.js","assets/stop-search-CSmJhRY3.js"])))=>i.map(i=>d[i]);
import{aa as Ce,ab as G,cm as ve,ac as Ge,ck as Te,cf as Ve,a8 as Ne,D as ze}from"./core-BkOVT5Ga.js";import{am as qe,bd as Ke,aU as Oe,be as Ee}from"./index-D1hIROYf.js";import{k as S,o as He}from"./street-kit-oMvZHSXH.js";import{g as We,w as Je,C as Xe,b as ke,d as Ae,f as Ze,l as Qe,e as Me,F as Ye,t as E,G as et,H as ge,I as tt}from"./kauppatori-C8aQz7XX.js";import{g as ot,l as at,a as b,p as pe,t as nt,b as st,c as it,m as rt}from"./street-kit-models-CaY-7e-9.js";import{p as lt}from"./poster-art-DbMw-dpu.js";import{g as ct,b as $e}from"./boards-wmTVXwVb.js";import{u as ft,i as he,g as dt,b as Le}from"./three-B0yUZc18.js";import{p as ut,a as we}from"./pavement-CYuZiasq.js";import"./fleet-buffers-D9Jdkqx0.js";import"./coach-_CHf2vE4.js";import"./vehicle-datum-BI5ijPIe.js";import"/hsl-3d/assets/data-29208194f820db8bbc48b08b.js";import"./portrait-sheet-8mCUkxw9.js";import"./face-shape-hNAYFYEM.js";import"./street-life-CqPZC9zx.js";const ye=50,mt=256,vt=7,be=2;Object.values(S).filter(a=>a>=S.carpet||[S.bench,S.bin,S.rack].includes(a)).flatMap(a=>Array.from({length:a===S.rack?16:4},(d,m)=>({kind:a,variant:m})));const gt=.06,pt=-.6;function ht(a){const d=a.length/vt,m=[];for(let t=0,v=0;t<d;t++){v+=a[t]|a[d+t]<<8;const u=v/ye,g=(a[2*d+t]|a[3*d+t]<<8)/ye,l=a[4*d+t]*2*Math.PI/mt,i=a[5*d+t],p=a[6*d+t];if(i===S.porch){m.push({x:u,z:g,yaw:l,kind:i,variant:p&3,raise:pt+gt*(p>>2)});continue}if(i!==S.hedge){m.push({x:u,z:g,yaw:l,kind:i,variant:p});continue}const N=Math.cos(l),U=Math.sin(l),D=p&3;for(let M=0;M<=p>>2;M++)m.push({x:u+N*M*be,z:g+U*M*be,yaw:l,kind:i,variant:D&1|(M&1)<<1})}return m}const wt=26,j=340,xe=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,j],[78,190],[58,190],[62,j],[60,200],[70,240],[40,170],[40,150],[40,170],[45,220],[45,220],[50,260],[30,130],[28,200],[36,170],[55,280],[45,220],[40,300],[36,230],[36,170],[45,230],[32,130],[36,230]],C=96e3,Ue=8,Se=256,yt=64;function bt(){const a=new Array(Ue).fill(-1);let d="";function m(t,v,u){const[g,l]=u.split("|");t.save(),t.translate(512*((v>>1)%2)+446,512*(v>>2)+256*(v&1)+256),t.rotate(-Math.PI/2),t.fillStyle="#000",t.fillRect(0,-1,Se,yt+2),t.fillStyle="#fff",t.textBaseline="middle";const i=(p,N,U)=>{t.font=`600 ${U}px Arial`,t.fillText(p,13,N,Se-26)};l?(i(g,20,29),i(l,47,23)):i(g,33,34),t.restore()}return{show(t,v){const u=[];for(const l of t){if(a.includes(l))continue;const i=a.findIndex(p=>!t.includes(p));a[i]=l,u.push(i)}if(!u.length)return;const g=d=a.join();Oe().then(()=>{const l=ct();for(const i of u)m(l,i,v[a[i]]);g===d&&($e.guideSheet.value.needsUpdate=!0)})},slot:t=>a.indexOf(t)}}const xt=()=>new Ne({uniforms:{daylight:Le,...Me,...Qe,guideSheet:$e.guideSheet},side:ze,vertexShader:`
attribute vec4 facing,pigment;
varying vec3 world,n,tint;
varying vec2 st;
flat varying vec2 role;
void main(){
world=position;
n=facing.xyz;
tint=pigment.rgb;
st=uv;
role=vec2(floor(pigment.a*255.+.5),floor(facing.w*127.+.5));
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D guideSheet;
varying vec3 world,n,tint;
varying vec2 st;
flat varying vec2 role;
  ${ke}
  ${Ae}
  ${Ze}
  ${lt}


void hedgeLeaves(vec2 q,bool bare,float near,inout vec3 base,inout vec3 N){
vec2 cell=floor(q),tilt=vec2(0.);
float top=0.,tone=.42;
for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
vec2 o=cell+vec2(i,j);
vec3 r=fract(sin(vec3(dot(o,vec2(12.99,78.23)),dot(o,vec2(39.35,11.14)),dot(o,vec2(73.16,52.24))))*43758.55);
float a=bare?1.57+1.3*(r.z-.5):6.283*r.z,c=cos(a),s=sin(a),order=fract(r.z*7.3+r.x)+.01;
vec2 d=q-o-r.xy;
d=vec2(c*d.x+s*d.y,c*d.y-s*d.x)*(bare?vec2(.62,5.):vec2(1.05,1.9));
if(order>top&&dot(d,d)<1.){
top=order;
tilt=r.xy-.5+vec2(-s,c)*d.y*.4;
tone=(.86+.46*r.y)*(1.-.25*dot(d,d));
}
}
base*=mix(1.,tone,near);
N=normalize(N+near*vec3(tilt.x,.5*tilt.y,tilt.y));
}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye);
vec3 N=normalize(n);
float kind=role.x;

bool hedge=kind==${b.leaf}.&&st.x>0.;
if(dot(N,view)<0.&&!hedge)N=-N;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${b.metal}.)gloss=.42;

vec2 leafAt=st*${pe}.*vec2(24.,26.);
float leafFoot=max(length(dFdx(leafAt)),length(dFdy(leafAt)));
if(hedge){
gloss=.03;
float near=1.-smoothstep(.3,1.1,leafFoot);
if(near>0.)hedgeLeaves(leafAt,st.x*${pe}.>${nt}.,near,base,N);
}
if(kind==${b.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${b.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${b.poster}.){

vec2 uv=st;
float bill=0.;
if(role.y>=64.){
float turn=st.x*5.;
bill=floor(turn);
uv.x=fract(turn)*1.04-.02;
uv.y=st.y*1.05-.025;
}
float gap=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
base=gap<0.?vec3(.13,.15,.15):posterArt(uv,mod(role.y,64.)+bill*4.)*.93;
glow=role.y>=64.?.34*smoothstep(-.1,1.1,st.y):0.;
gloss=.16;
}
if(kind==${b.name}.){
vec2 edge=min(st,1.-st)*vec2(1.12,.31);
base=mix(base,vec3(.93,.95,.95),1.-smoothstep(.008,.013,min(edge.x,edge.y)));
if(role.y>=0.){

float strip=floor(role.y*.5),pair=role.y-2.*strip,column=mod(strip,2.);
vec2 at=clamp(st,.02,.98);
vec2 cell=vec2(512.*column+446.+64.*(1.-at.y),1024.-(512.*floor(strip*.5)+256.*pair+256.)+256.*at.x);
base=mix(base,vec3(.95,.96,.95),texture2D(guideSheet,cell/1024.).r);
}
gloss=.3;
}

if(kind==${b.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${b.leaf}.?.45:kind==${b.cloth}.?.38:0.;
sun=max(sun,through*(.35+.65*abs(dot(N,sunVector))));
vec3 c;
if(daylight){
if(sun>0.)sun*=exposureAt(world,N,1.);
vec3 h=normalize(view+sunVector);
c=base*(vec3(.60,.66,.74)*(.80+.20*N.y)+vec3(.70,.58,.45)*sun)+gloss*sun*pow(max(0.,dot(N,h)),38.);
c+=gloss*.10*vec3(.62,.73,.86)*pow(1.-max(0.,dot(N,view)),4.);
}else{
vec3 lamps=localLamp(world,N,view,gloss*.8);
c=base*(vec3(.25,.29,.38)*(.75+.25*N.y)+vec3(.27,.165,.08)*(1.-.4*N.y)+1.3*lamps+glow*vec3(1.4,1.2,.95));
if(kind==${b.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${b.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${b.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),St=new Ne({uniforms:{daylight:Le,...Me},side:ze,vertexShader:`
attribute vec3 anchor,yaw;
attribute vec4 facing,pigment;
varying vec3 world,n,tint;
flat varying float role;
void main(){
mat2 turn=mat2(yaw.x,-yaw.y,yaw.y,yaw.x);
vec3 p=position;
p.xz=turn*p.xz;
world=anchor+p;
n=vec3(turn*facing.xz,facing.y).xzy;
tint=pigment.rgb;
role=floor(pigment.a*255.+.5);
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec3 world,n,tint;
flat varying float role;
  ${ke}
  ${Ae}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;

if(role==${b.light}.)c=daylight?vec3(.76,.765,.75)*(.80+.16*N.y):tint*1.9;
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function Nt({position:a,facing:d,pigment:m,index:t,ranges:v}){const u=new G(t,1),g={position:new G(a,3),facing:new G(d,4,!0),pigment:new G(m,4,!0)};return v.map(([l,i],p)=>{const{mesh:N,transforms:U}=Ee(St,[512,512,2048,2048,6e3,6e3][p]);N.geometry.setIndex(u);for(const D in g)N.geometry.setAttribute(D,g[D]);return N.geometry.setDrawRange(l,i),N.name="lamps "+p,{mesh:N,transforms:U}})}async function Gt(a,d,m,t,v){const u=await We("/street-kit.bin");if(!u.ok)throw Error("Street kit HTTP "+u.status);const g=await u.arrayBuffer(),{buffer:l,platforms:i,models:p,lamps:N}=await Je(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-B1mNsgfg.js",import.meta.url),{type:"module"}),g,[g]),{names:U,keys:D,rows:M}=He(l),H=new Set([...D(),...i.keys()]),T=new Map,I=new Map,Q={size:H.size,get(e){return!i.has(e)&&!I.has(e)?M(e):(T.has(e)||T.set(e,[...M(e)??[],...i.get(e)??[],...I.has(e)?ht(I.get(e)):[]]),T.get(e))}},Y=bt(),V=new Ce,K=(e,n,c)=>{const x=new G(n,c,e!=="position");return x.setUsage(ve),V.setAttribute(e,x),x},ee=K("position",new Float32Array(3*C),3),te=K("facing",new Int8Array(4*C),4),oe=K("pigment",new Uint8Array(4*C),4),ae=K("uv",new Uint16Array(2*C),2),F=new G(new Uint32Array(2.4*C),1);F.setUsage(ve),V.setIndex(F);const z=new Ge(V,xt());z.name="street-kit",z.frustumCulled=!1;const{center:_e}=V.boundingSphere=new Te(void 0,j);z.layers.enable(1),qe(z),z.visible=!1;const ne=Nt(N);await(m==null?void 0:m([z,ne[0].mesh])),ut(Q,tt),a.add(z);let P=0,_=0;function je({points:e,corners:n,count:c},x,s,f,k,h){if(P+c>C||_+n.length>F.array.length)return;const r=Math.cos(k),o=Math.sin(k),$=ee.array,B=te.array,L=oe.array,q=ae.array;for(let A=0,w=0;A<c;A++,w+=12){const y=P+A,fe=e[w],de=e[w+2],ue=e[w+3],me=e[w+5];$[3*y]=x+fe*r-de*o,$[3*y+1]=s+e[w+1],$[3*y+2]=f+fe*o+de*r,B[4*y]=126*(ue*r-me*o),B[4*y+1]=126*e[w+4],B[4*y+2]=126*(ue*o+me*r),B[4*y+3]=h,L[4*y]=Math.min(255,255*e[w+6]),L[4*y+1]=Math.min(255,255*e[w+7]),L[4*y+2]=Math.min(255,255*e[w+8]),L[4*y+3]=e[w+9],q[2*y]=65535*e[w+10],q[2*y+1]=65535*e[w+11]}for(let A=0;A<n.length;A++)F.array[_+A]=P+n[A];P+=c,_+=n.length}const se=ft()?.62:1;let ie=1/0,re=1/0,W=-1,O=0,J=!1,X=!1;const De={x:0,z:0};let Z=null,le=0,Ie;const R=[];function Fe(e){const n=t==null?void 0:t(e);I.get(e)!==n&&(n?(I.set(e,n),H.add(e)):I.delete(e),T.delete(e),we(e))}function Pe(e,n,c){return!X||e.raise?!1:(e.shaded||v==null||v(n,c,7,()=>{e.shaded=!0}),e.shaded===!0)}let ce=ge();function Re(){if(ce!==(ce=ge()))for(const[e,n]of T){for(const c of n)c.y=void 0;we(e)}}function Be(e,n){var x;R.length=0,Re();for(const s of H){const[f,k]=Ye(s),h=f*E,r=k*E;if(!(e<h-j||n<r-j||e>h+E+j||n>r+E+j||!d(s)))for(const o of Q.get(s)){const $=Math.hypot(o.x+h-e,o.z+r-n);$>xe[o.kind][1]*se||!st(o.kind,O,J)||(o.y??(o.y=et(o.x+h,o.z+r,o.raise)),R.push({piece:o,d:$,x:o.x+h,z:o.z+r}))}}R.sort((s,f)=>s.d-f.d);const c=[];for(const{piece:s}of R){if(s.kind!==S.nameplate||c.length===Ue)continue;const f=s.variant&32767;c.includes(f)||c.push(f)}Y.show(c,U),P=_=0,_e.set(e,((x=R[0])==null?void 0:x.piece.y)??0,n);for(const{piece:s,d:f,x:k,z:h}of R){const{kind:r,variant:o,y:$,yaw:B}=s;let L=o;r===S.nameplate?L=Y.slot(o&32767):r===S.column&&(L=64+o);const q=f<xe[r][0]*se,A=it(r,o,O,r===S.bench&&q&&Pe(s,k,h));je(p.get(rt(r,A,q)),k,$,h,B,L)}for(const s of[ee,te,oe,ae,F]){const f=s===F?_:P*s.itemSize;s.clearUpdateRanges(),f&&(s.addUpdateRange(0,f),s.needsUpdate=!0)}V.setDrawRange(0,_)}return{mesh:z,yard:Fe,lamps:ne,update(e,n,c,x){const s=Ke(c,330,z.visible,50);Z=s&&c<60?Object.assign(De,{x:e,z:n}):null,le=performance.now(),Z&&(Ie??(Ie=Ve(async()=>{const{cameraBoards:o}=await import("./departures-WP_wiY-D.js");return{cameraBoards:o}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22])).then(({cameraBoards:o})=>o(()=>performance.now()-le<5e3?Z:null)).catch(o=>console.warn("Live displays unavailable",o))));const f=ot(he.value),k=dt.value>=.1,h=at(he.value)&&!k,r=O!==f||J!==k||X!==h;if(s&&(W!==x||r||Math.hypot(e-ie,n-re)>wt)){const o=W!==x||r||!z.visible;O=f,J=k,X=h,ie=e,re=n,W=x,Be(e,n),o&&Xe(!0)}z.visible=s&&_>0}}}export{xe as spans,Gt as streetKit};
