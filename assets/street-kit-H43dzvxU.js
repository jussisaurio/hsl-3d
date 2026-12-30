const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-4ONtTsuD.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-CJkTEC6F.js","assets/index-Caf1x8Hd.js","assets/core-ChOuTcgi.js","assets/broad-list-uRrbIZsR.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-B_cxbPGx.js","assets/three-Bvh_oYfR.js","assets/carriage-materials-DwkqJ94K.js","assets/stream-prefix-T_fmCed_.js","assets/index-CXU-7X4V.css","assets/service-notices-BG4_tYJP.js","assets/dialog-B1CsjZaQ.js","assets/api-client-DgK8793m.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-DdOg9jsf.js","assets/stops-D3H2ys0H.js","assets/departure-signs-CyGztqs9.js","assets/boards-CoZOkNSk.js","assets/glazing-B0T3ilEl.js","assets/stop-register-DenfeuxU.js","assets/stop-search-Cijx4u2G.js","assets/report-window-y9S9QTzG.js"])))=>i.map(i=>d[i]);
import{B as Oe,ag as q,co as xe,ah as We,cm as Ee,ci as Ze,af as Re,D as Ue}from"./core-ChOuTcgi.js";import{ap as He,bj as Je,ai as Xe,bk as Qe,bl as Ye}from"./index-Caf1x8Hd.js";import{p as et}from"./stream-prefix-T_fmCed_.js";import{k as z,o as tt}from"./street-kit-oMvZHSXH.js";import{I as ot,G as at,t as I,T as nt,R as st,b as je,e as Ie,j as rt,l as it,f as Te,m as lt,W as ct,Z as ft,U as dt,_ as Me,$ as ut}from"./kauppatori-B_cxbPGx.js";import{g as mt,l as gt,a as S,p as ke,t as ht,b as vt,c as pt,m as yt}from"./street-kit-models-BXM_KSNU.js";import{p as wt}from"./poster-art-DbMw-dpu.js";import{g as bt,b as _e}from"./boards-CoZOkNSk.js";import{c as xt,o as Se,h as Mt,b as De}from"./three-Bvh_oYfR.js";import{p as kt,a as ze}from"./pavement-Bh4P4EEH.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./carriage-materials-DwkqJ94K.js";import"./street-life-CqPZC9zx.js";const Ae=50,St=256,zt=7,Ne=2;Object.values(z).filter(o=>o>=z.carpet||[z.bench,z.bin,z.rack].includes(o)).flatMap(o=>Array.from({length:o===z.rack?16:4},(d,y)=>({kind:o,variant:y})));const At=.06,Nt=-.6;function $t(o){const d=o.length/zt,y=[];for(let t=0,u=0;t<d;t++){u+=o[t]|o[d+t]<<8;const m=u/Ae,g=(o[2*d+t]|o[3*d+t]<<8)/Ae,l=o[4*d+t]*2*Math.PI/St,h=o[5*d+t],x=o[6*d+t];if(h===z.porch){y.push({x:m,z:g,yaw:l,kind:h,variant:x&3,raise:Nt+At*(x>>2)});continue}if(h!==z.hedge){y.push({x:m,z:g,yaw:l,kind:h,variant:x});continue}const A=Math.cos(l),T=Math.sin(l),P=x&3;for(let _=0;_<=x>>2;_++)y.push({x:m+A*_*Ne,z:g+T*_*Ne,yaw:l,kind:h,variant:P&1|(_&1)<<1})}return y}const Lt=26,$=340,$e=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,$],[78,190],[58,190],[62,$],[60,200],[70,240],[40,170],[40,150],[40,170],[45,220],[45,220],[50,260],[30,130],[28,200],[36,170],[55,280],[45,220],[40,300],[36,230],[36,170],[45,230],[32,130],[36,230]],V=96e3,Be=8,Le=256,Rt=64;function Ut(){const o=new Array(Be).fill(-1);let d="";function y(t,u,m){const[g,l]=m.split("|");t.save(),t.translate(512*((u>>1)%2)+446,512*(u>>2)+256*(u&1)+256),t.rotate(-Math.PI/2),t.fillStyle="#000",t.fillRect(0,-1,Le,Rt+2),t.fillStyle="#fff",t.textBaseline="middle";const h=(x,A,T)=>{t.font=`600 ${T}px Arial`,t.fillText(x,13,A,Le-26)};l?(h(g,20,29),h(l,47,23)):h(g,33,34),t.restore()}return{show(t,u){const m=[];for(const l of t){if(o.includes(l))continue;const h=o.findIndex(x=>!t.includes(x));o[h]=l,m.push(h)}if(!m.length)return;const g=d=o.join();Xe().then(()=>{const l=bt();for(const h of m)y(l,h,u[o[h]]);g===d&&(_e.guideSheet.value.needsUpdate=!0)})},slot:t=>o.indexOf(t)}}const jt=()=>new Re({uniforms:{daylight:De,...Te,...it,guideSheet:_e.guideSheet},side:Ue,vertexShader:`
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
  ${je}
  ${Ie}
  ${rt}
  ${wt}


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

bool hedge=kind==${S.leaf}.&&st.x>0.;
if(dot(N,view)<0.&&!hedge)N=-N;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${S.metal}.)gloss=.42;

vec2 leafAt=st*${ke}.*vec2(24.,26.);
float leafFoot=max(length(dFdx(leafAt)),length(dFdy(leafAt)));
if(hedge){
gloss=.03;
float near=1.-smoothstep(.3,1.1,leafFoot);
if(near>0.)hedgeLeaves(leafAt,st.x*${ke}.>${ht}.,near,base,N);
}
if(kind==${S.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${S.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${S.poster}.){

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
if(kind==${S.name}.){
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

if(kind==${S.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${S.leaf}.?.45:kind==${S.cloth}.?.38:0.;
sun=max(sun,through*(.35+.65*abs(dot(N,sunVector))));
vec3 c;
if(daylight){
if(sun>0.)sun*=exposureAt(world,N,1.);
vec3 h=normalize(view+sunVector);
c=base*(skyTone*(.80+.20*N.y)+sunTone*sun)+gloss*sun*pow(max(0.,dot(N,h)),38.);
c+=gloss*.10*vec3(.62,.73,.86)*pow(1.-max(0.,dot(N,view)),4.);
}else{
vec3 lamps=localLamp(world,N,view,gloss*.8);
c=base*(vec3(.25,.29,.38)*(.75+.25*N.y)+vec3(.27,.165,.08)*(1.-.4*N.y)+1.3*lamps+glow*vec3(1.4,1.2,.95));
if(kind==${S.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${S.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${S.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),It=new Re({uniforms:{daylight:De,...Te},side:Ue,vertexShader:`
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
  ${je}
  ${Ie}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;

if(role==${S.light}.)lampLit=1.,c=daylight?vec3(.76,.765,.75)*(.80+.16*N.y):tint*1.9;
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(skyTone*(.8+.2*N.y)+sunTone*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function Tt({position:o,facing:d,pigment:y,index:t,ranges:u}){const m=new q(t,1),g={position:new q(o,3),facing:new q(d,4,!0),pigment:new q(y,4,!0)};return u.map(([l,h],x)=>{const{mesh:A,transforms:T}=Qe(It,[512,512,2048,2048,6e3,6e3][x]);A.geometry.setIndex(m);for(const P in g)A.geometry.setAttribute(P,g[P]);return A.geometry.setDrawRange(l,h),A.name="lamps "+x,{mesh:A,transforms:T}})}function _t(o){let d,y,t;return(u,m)=>t===o.revision&&(u-d)**2+(m-y)**2<32**2?!1:(d=u,y=m,t=o.revision,o.candidates(u,m,96).some(g=>{var l;return((l=g.shelter)==null?void 0:l.display)&&(g.x-u)**2+(g.z-m)**2<96**2}))}async function Qt(o,d,y,t,u,m){var pe,ye;const g=await ot("/street-kit.bin");if(!g.ok)throw Error("Street kit HTTP "+g.status);const l=await g.arrayBuffer(),{buffer:h,platforms:x,models:A,lamps:T}=await at(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-TBJ5pdyk.js",import.meta.url),{type:"module"}),l,[l]),{names:P,keys:_,rows:X}=tt(h),Q=new Set([..._(),...x.keys()]),K=new Map,F=new Map,ie={size:Q.size,get(e){return!x.has(e)&&!F.has(e)?X(e):(K.has(e)||K.set(e,[...X(e)??[],...x.get(e)??[],...F.has(e)?$t(F.get(e)):[]]),K.get(e))}},le=Ut(),C=new Oe,W=(e,a,i)=>{const b=new q(a,i,e!=="position");return b.setUsage(xe),C.setAttribute(e,b),b},E=W("position",new Float32Array(3*V),3),Y=W("facing",new Int8Array(4*V),4),ee=W("pigment",new Uint8Array(4*V),4),te=W("uv",new Uint16Array(2*V),2),U=new q(new Uint32Array(2.4*V),1);U.setUsage(xe);for(const e of[E,Y,ee,te,U])et(e);C.setIndex(U);const w=new We(C,jt());w.name="street-kit",w.frustumCulled=!1;const{center:oe}=C.boundingSphere=new Ee(void 0,$);w.layers.enable(1),He(w),w.visible=!1;const ce=Tt(T),fe=m&&((pe=globalThis.requestIdleCallback)==null?void 0:pe.call(globalThis,()=>{const{x:e,z:a}=m;for(let i=Math.floor((a-$)/I);i<=Math.floor((a+$)/I);i++)for(let b=Math.floor((e-$)/I);b<=Math.floor((e+$)/I);b++){const N=lt(b,i);d(N)&&X(N)}}));try{await(y==null?void 0:y([w,ce[0].mesh]))}finally{fe!==void 0&&((ye=globalThis.cancelIdleCallback)==null||ye.call(globalThis,fe))}kt(ie,ut),o.add(w);const Z=nt(w);w.clusters={boxes:new Float32Array(0),refits:0},w.onBeforeRender=(e,a,i)=>{Z.begin(i),Z.add(0,L),Z.first()},w.onAfterRender=e=>{C.setDrawRange(0,L),Z.rest(e)};let O=0,L=0;function Pe({points:e,corners:a,count:i},b,N,D,R,n){const r=Math.cos(R),f=Math.sin(R),M=E.array,v=Y.array,s=ee.array,B=te.array;for(let k=0,c=0;k<i;k++,c+=12){const p=O+k,J=e[c],j=e[c+2],we=e[c+3],be=e[c+5];M[3*p]=b+J*r-j*f,M[3*p+1]=N+e[c+1],M[3*p+2]=D+J*f+j*r,v[4*p]=126*(we*r-be*f),v[4*p+1]=126*e[c+4],v[4*p+2]=126*(we*f+be*r),v[4*p+3]=n,s[4*p]=Math.min(255,255*e[c+6]),s[4*p+1]=Math.min(255,255*e[c+7]),s[4*p+2]=Math.min(255,255*e[c+8]),s[4*p+3]=e[c+9],B[2*p]=65535*e[c+10],B[2*p+1]=65535*e[c+11]}for(let k=0;k<a.length;k++)U.array[L+k]=O+a[k];O+=i,L+=a.length}const de=xt()?.62:1;let ue=1/0,me=1/0,ae=-1,H=0,ne=!1,se=!1;const Fe={x:0,z:0},Ce=_t(Ye);let re=null,ge=0,he;const G=[];function Ge(e){const a=t==null?void 0:t(e);F.get(e)!==a&&(a?(F.set(e,a),Q.add(e)):F.delete(e),K.delete(e),ze(e))}function Ve(e,a,i){return!se||e.raise?!1:(e.shaded||u==null||u(a,i,7,()=>{e.shaded=!0}),e.shaded===!0)}let ve=Me();function qe(){if(ve!==(ve=Me()))for(const[e,a]of K){for(const i of a)i.y=void 0;ze(e)}}function Ke(e,a){var R;G.length=0,qe();for(const n of Q){const[r,f]=ct(n),M=r*I,v=f*I;if(!(e<M-$||a<v-$||e>M+I+$||a>v+I+$||!d(n)))for(const s of ie.get(n)){const B=s.x+M-e,k=s.z+v-a,c=$e[s.kind][1]*de;if(Math.abs(B)>c||Math.abs(k)>c)continue;const p=Math.hypot(B,k);p>c||!vt(s.kind,H,ne)||(s.y??(s.y=ft(s.x+M,s.z+v,s.raise)),G.push({piece:s,d:p,x:s.x+M,z:s.z+v}))}}G.sort((n,r)=>n.d-r.d);const i=[];for(const{piece:n}of G){if(n.kind!==z.nameplate||i.length===Be)continue;const r=n.variant&32767;i.includes(r)||i.push(r)}le.show(i,P),O=L=0,oe.set(e,((R=G[0])==null?void 0:R.piece.y)??0,a);const b=[];let N=V,D=U.array.length;for(const{piece:n,d:r,x:f,z:M}of G){const{kind:v,variant:s,y:B,yaw:k}=n;let c=s;v===z.nameplate?c=le.slot(s&32767):v===z.column&&(c=64+s);const p=r<$e[v][0]*de,J=pt(v,s,H,v===z.bench&&p&&Ve(n,f,M)),j=A.get(yt(v,J,p));j.count>N||j.corners.length>D||(N-=j.count,D-=j.corners.length,b.push([Math.floor(Math.atan2(M-oe.z,f-oe.x)*8/Math.PI),j,f,B,M,k,c]))}b.sort((n,r)=>n[0]-r[0]);for(const[,n,r,f,M,v,s]of b)Pe(n,r,f,M,v,s);for(const n of[E,Y,ee,te,U]){const r=n===U?L:O*n.itemSize;n.clearUpdateRanges(),r&&(n.addUpdateRange(0,r),n.needsUpdate=!0)}C.setDrawRange(0,L),w.clusters={boxes:dt(E.array,3,U.array.subarray(0,L)),refits:w.clusters.refits+1}}return{mesh:w,yard:Ge,lamps:ce,update(e,a,i,b){const N=Je(i,330,w.visible,50);re=N&&i<60?Object.assign(Fe,{x:e,z:a}):null,ge=performance.now(),re&&!he&&Ce(e,a)&&(he=Ze(async()=>{const{cameraBoards:f}=await import("./departures-4ONtTsuD.js");return{cameraBoards:f}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24])).then(({cameraBoards:f})=>f(()=>performance.now()-ge<5e3?re:null)).catch(f=>console.warn("Live displays unavailable",f)));const D=mt(Se.value),R=Mt.value>=.1,n=gt(Se.value)&&!R,r=H!==D||ne!==R||se!==n;if(N&&(ae!==b||r||Math.hypot(e-ue,a-me)>Lt)){const f=ae!==b||r||!w.visible;H=D,ne=R,se=n,ue=e,me=a,ae=b,Ke(e,a),f&&st(!0)}w.visible=N&&L>0}}}export{_t as boardApproach,$e as spans,Qt as streetKit};
