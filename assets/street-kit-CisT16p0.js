const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-CiXvHNrV.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-BP2XwNie.js","assets/index-BX1K-Aku.js","assets/core-ChOuTcgi.js","assets/broad-list-uRrbIZsR.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-BeM12QNk.js","assets/three-D3PJCD5W.js","assets/carriage-materials-DwkqJ94K.js","assets/stream-prefix-T_fmCed_.js","assets/index-CXU-7X4V.css","assets/service-notices-QxaZdj6Y.js","assets/dialog-B1CsjZaQ.js","assets/api-client-BwIWmf_B.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-h9xFIOLS.js","assets/stops-0ZpKneT0.js","assets/departure-signs-CyGztqs9.js","assets/boards-BDfQFD86.js","assets/glazing-Vw_6Ha60.js","assets/stop-register-W5WOoJO0.js","assets/stop-search-Cego2yKx.js","assets/report-window-D3Ogj8HX.js"])))=>i.map(i=>d[i]);
import{B as We,ag as E,co as be,ah as qe,cm as Ee,ci as Xe,af as Le,D as Re}from"./core-ChOuTcgi.js";import{ap as He,bt as Je,ai as Qe,bO as Ze,bE as Ye}from"./index-BX1K-Aku.js";import{p as et}from"./stream-prefix-T_fmCed_.js";import{k as M,o as tt}from"./street-kit-oMvZHSXH.js";import{I as ot,G as nt,t as _,T as at,R as st,b as Ue,e as Ie,j as rt,l as it,f as je,m as lt,W as ct,a6 as ft,U as dt,a7 as xe,a8 as ut}from"./kauppatori-BeM12QNk.js";import{g as mt,l as pt,a as k,p as ke,t as gt,b as ht,c as vt,m as yt}from"./street-kit-models-BXM_KSNU.js";import{p as wt}from"./poster-art-DbMw-dpu.js";import{g as bt,b as De}from"./boards-BDfQFD86.js";import{c as xt,o as Se,h as kt,b as Te}from"./three-D3PJCD5W.js";import{p as St,a as Me}from"./pavement-uN6CS9yK.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-888a60f51aac539737b38131.js";import"./carriage-materials-DwkqJ94K.js";import"./street-life-CqPZC9zx.js";function Mt(o,i,l,t,c,f,d){return function({first:r,count:p,corners:b,pigment:R,uv:D},U,ne,ae,C,X,L,T){const P=Math.cos(C),B=Math.sin(C);c.set(R,4*L),f.set(D,2*L);for(let v=0,z=5*r;v<p;v++,z+=5){const S=L+v,G=o[z],O=o[z+2],V=o[z+3],A=o[z+4];l[3*S]=U+G*P-O*B,l[3*S+1]=ne+o[z+1],l[3*S+2]=ae+G*B+O*P,t[4*S]=126*(V*P-A*B),t[4*S+1]=i[r+v],t[4*S+2]=126*(V*B+A*P),t[4*S+3]=X}for(let v=0;v<b.length;v++)d[T+v]=L+b[v]}}const ze=50,zt=256,At=7,Ae=2;Object.values(M).filter(o=>o>=M.carpet||[M.bench,M.bin,M.rack].includes(o)).flatMap(o=>Array.from({length:o===M.rack?16:4},(i,l)=>({kind:o,variant:l})));const Nt=.06,$t=-.6;function Lt(o){const i=o.length/At,l=[];for(let t=0,c=0;t<i;t++){c+=o[t]|o[i+t]<<8;const f=c/ze,d=(o[2*i+t]|o[3*i+t]<<8)/ze,s=o[4*i+t]*2*Math.PI/zt,r=o[5*i+t],p=o[6*i+t];if(r===M.porch){l.push({x:f,z:d,yaw:s,kind:r,variant:p&3,raise:$t+Nt*(p>>2)});continue}if(r!==M.hedge){l.push({x:f,z:d,yaw:s,kind:r,variant:p});continue}const b=Math.cos(s),R=Math.sin(s),D=p&3;for(let U=0;U<=p>>2;U++)l.push({x:f+b*U*Ae,z:d+R*U*Ae,yaw:s,kind:r,variant:D&1|(U&1)<<1})}return l}const Rt=26,$=340,Ne=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,$],[78,190],[58,190],[62,$],[60,200],[70,240],[40,170],[40,150],[40,170],[45,220],[45,220],[50,260],[30,130],[28,200],[36,170],[55,280],[45,220],[40,300],[36,230],[36,170],[45,230],[32,130],[36,230]],q=96e3,_e=8,$e=256,Ut=64;function It(){const o=new Array(_e).fill(-1);let i="";function l(t,c,f){const[d,s]=f.split("|");t.save(),t.translate(512*((c>>1)%2)+446,512*(c>>2)+256*(c&1)+256),t.rotate(-Math.PI/2),t.fillStyle="#000",t.fillRect(0,-1,$e,Ut+2),t.fillStyle="#fff",t.textBaseline="middle";const r=(p,b,R)=>{t.font=`600 ${R}px Arial`,t.fillText(p,13,b,$e-26)};s?(r(d,20,29),r(s,47,23)):r(d,33,34),t.restore()}return{show(t,c){const f=[];for(const s of t){if(o.includes(s))continue;const r=o.findIndex(p=>!t.includes(p));o[r]=s,f.push(r)}if(!f.length)return;const d=i=o.join();Qe().then(()=>{const s=bt();for(const r of f)l(s,r,c[o[r]]);d===i&&(De.guideSheet.value.needsUpdate=!0)})},slot:t=>o.indexOf(t)}}const jt=()=>new Le({uniforms:{daylight:Te,...je,...it,guideSheet:De.guideSheet},side:Re,vertexShader:`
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
  ${Ue}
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

bool hedge=kind==${k.leaf}.&&st.x>0.;
if(dot(N,view)<0.&&!hedge)N=-N;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${k.metal}.)gloss=.42;

vec2 leafAt=st*${ke}.*vec2(24.,26.);
float leafFoot=max(length(dFdx(leafAt)),length(dFdy(leafAt)));
if(hedge){
gloss=.03;
float near=1.-smoothstep(.3,1.1,leafFoot);
if(near>0.)hedgeLeaves(leafAt,st.x*${ke}.>${gt}.,near,base,N);
}
if(kind==${k.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${k.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${k.poster}.){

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
if(kind==${k.name}.){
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

if(kind==${k.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${k.leaf}.?.45:kind==${k.cloth}.?.38:0.;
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
if(kind==${k.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${k.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${k.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),Dt=new Le({uniforms:{daylight:Te,...je},side:Re,vertexShader:`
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
  ${Ue}
  ${Ie}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;

if(role==${k.light}.)lampLit=1.,c=daylight?vec3(.76,.765,.75)*(.80+.16*N.y):tint*1.9;
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(skyTone*(.8+.2*N.y)+sunTone*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function Tt({position:o,facing:i,pigment:l,index:t,ranges:c}){const f=new E(t,1),d={position:new E(o,3),facing:new E(i,4,!0),pigment:new E(l,4,!0)};return c.map(([s,r],p)=>{const{mesh:b,transforms:R}=Ze(Dt,[512,512,2048,2048,6e3,6e3][p]);b.geometry.setIndex(f);for(const D in d)b.geometry.setAttribute(D,d[D]);return b.geometry.setDrawRange(s,r),b.name="lamps "+p,{mesh:b,transforms:R}})}function _t(o){let i,l,t;return(c,f)=>t===o.revision&&(c-i)**2+(f-l)**2<32**2?!1:(i=c,l=f,t=o.revision,o.candidates(c,f,96).some(d=>{var s;return((s=d.shelter)==null?void 0:s.display)&&(d.x-c)**2+(d.z-f)**2<96**2}))}async function Yt(o,i,l,t,c,f){var ye,we;const d=await ot("/street-kit.bin");if(!d.ok)throw Error("Street kit HTTP "+d.status);const s=await d.arrayBuffer(),{buffer:r,platforms:p,models:b,moving:R,up:D,lamps:U}=await nt(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-DJXrOyQQ.js",import.meta.url),{type:"module"}),s,[s]),{names:ne,keys:ae,rows:C}=tt(r),X=new Set([...ae(),...p.keys()]),L=new Map,T=new Map,P={size:X.size,get(e){return!p.has(e)&&!T.has(e)?C(e):(L.has(e)||L.set(e,[...C(e)??[],...p.get(e)??[],...T.has(e)?Lt(T.get(e)):[]]),L.get(e))}},B=It(),v=new We,z=(e,a,m)=>{const y=new E(a,m,e!=="position");return y.setUsage(be),v.setAttribute(e,y),y},S=z("position",new Float32Array(3*q),3),G=z("facing",new Int8Array(4*q),4),O=z("pigment",new Uint8Array(4*q),4),V=z("uv",new Uint16Array(2*q),2),A=new E(new Uint32Array(2.4*q),1);A.setUsage(be);for(const e of[S,G,O,V,A])et(e);v.setIndex(A);const h=new qe(v,jt());h.name="street-kit",h.frustumCulled=!1;const{center:se}=v.boundingSphere=new Ee(void 0,$);h.layers.enable(1),He(h),h.visible=!1;const fe=Tt(U),de=f&&((ye=globalThis.requestIdleCallback)==null?void 0:ye.call(globalThis,()=>{const{x:e,z:a}=f;for(let m=Math.floor((a-$)/_);m<=Math.floor((a+$)/_);m++)for(let y=Math.floor((e-$)/_);y<=Math.floor((e+$)/_);y++){const j=lt(y,m);i(j)&&C(j)}}));try{await(l==null?void 0:l([h,fe[0].mesh]))}finally{de!==void 0&&((we=globalThis.cancelIdleCallback)==null||we.call(globalThis,de))}St(P,ut),o.add(h);const Z=at(h);h.clusters={boxes:new Float32Array(0),refits:0},h.onBeforeRender=(e,a,m)=>{Z.begin(m),Z.add(0,I),Z.first()},h.onAfterRender=e=>{v.setDrawRange(0,I),Z.rest(e)};let Y=0,I=0;const Pe=Mt(R,D,S.array,G.array,O.array,V.array,A.array),ue=xt()?.62:1;let me=1/0,pe=1/0,re=-1,ee=0,ie=!1,le=!1;const Be={x:0,z:0},Fe=_t(Ye);let ce=null,ge=0,he;const K=[];function Ce(e){const a=t==null?void 0:t(e);T.get(e)!==a&&(a?(T.set(e,a),X.add(e)):T.delete(e),L.delete(e),Me(e))}function Ge(e,a,m){return!le||e.raise?!1:(e.shaded||c==null||c(a,m,7,()=>{e.shaded=!0}),e.shaded===!0)}let ve=xe();function Oe(){if(ve!==(ve=xe()))for(const[e,a]of L){for(const m of a)m.y=void 0;Me(e)}}function Ve(e,a){var W;K.length=0,Oe();for(const n of X){const[g,w]=ct(n),N=g*_,x=w*_;if(!(e<N-$||a<x-$||e>N+_+$||a>x+_+$||!i(n)))for(const u of P.get(n)){const te=u.x+N-e,oe=u.z+x-a,F=Ne[u.kind][1]*ue;if(Math.abs(te)>F||Math.abs(oe)>F)continue;const J=Math.hypot(te,oe);J>F||!ht(u.kind,ee,ie)||(u.y??(u.y=ft(u.x+N,u.z+x,u.raise)),K.push({piece:u,d:J,x:u.x+N,z:u.z+x}))}}K.sort((n,g)=>n.d-g.d);const m=[];for(const{piece:n}of K){if(n.kind!==M.nameplate||m.length===_e)continue;const g=n.variant&32767;m.includes(g)||m.push(g)}B.show(m,ne),Y=I=0,se.set(e,((W=K[0])==null?void 0:W.piece.y)??0,a);const y=[];let j=q,H=A.array.length;for(const{piece:n,d:g,x:w,z:N}of K){const{kind:x,variant:u,y:te,yaw:oe}=n;let F=u;x===M.nameplate?F=B.slot(u&32767):x===M.column&&(F=64+u);const J=g<Ne[x][0]*ue,Ke=vt(x,u,ee,x===M.bench&&J&&Ge(n,w,N)),Q=b.get(yt(x,Ke,J));Q.count>j||Q.corners.length>H||(j-=Q.count,H-=Q.corners.length,y.push([Math.floor(Math.atan2(N-se.z,w-se.x)*8/Math.PI),Q,w,te,N,oe,F]))}y.sort((n,g)=>n[0]-g[0]);for(const[,n,g,w,N,x,u]of y)Pe(n,g,w,N,x,u,Y,I),Y+=n.count,I+=n.corners.length;for(const n of[S,G,O,V,A]){const g=n===A?I:Y*n.itemSize;n.clearUpdateRanges(),g&&(n.addUpdateRange(0,g),n.needsUpdate=!0)}v.setDrawRange(0,I),h.clusters={boxes:dt(S.array,3,A.array.subarray(0,I)),refits:h.clusters.refits+1}}return{mesh:h,yard:Ce,lamps:fe,update(e,a,m,y){const j=Je(m,330,h.visible,50);ce=j&&m<60?Object.assign(Be,{x:e,z:a}):null,ge=performance.now(),ce&&!he&&Fe(e,a)&&(he=Xe(async()=>{const{cameraBoards:w}=await import("./departures-CiXvHNrV.js");return{cameraBoards:w}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24])).then(({cameraBoards:w})=>w(()=>performance.now()-ge<5e3?ce:null)).catch(w=>console.warn("Live displays unavailable",w)));const H=mt(Se.value),W=kt.value>=.1,n=pt(Se.value)&&!W,g=ee!==H||ie!==W||le!==n;if(j&&(re!==y||g||Math.hypot(e-me,a-pe)>Rt)){const w=re!==y||g||!h.visible;ee=H,ie=W,le=n,me=e,pe=a,re=y,Ve(e,a),w&&st(!0)}h.visible=j&&I>0}}}export{_t as boardApproach,Ne as spans,Yt as streetKit};
