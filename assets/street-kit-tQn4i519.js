const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-Cf4KKIqL.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-Coixorub.js","assets/index-wLSZc6DE.js","assets/core-ChOuTcgi.js","assets/broad-list-C_Dn5mp3.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-CpVgDY_H.js","assets/three-DWDGjvkb.js","assets/carriage-materials-pilaA_pG.js","assets/index-CXU-7X4V.css","assets/service-notices-C2qsjPbO.js","assets/dialog-B1CsjZaQ.js","assets/api-client-CFhvaXqs.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-DxCUrlEN.js","assets/stops-DdJUKZCT.js","assets/departure-signs-CyGztqs9.js","assets/boards-DSZxWe88.js","assets/glazing-DlUoxPZ1.js","assets/stop-register-BZCRtIQs.js","assets/stop-search-UhNmgvMY.js","assets/report-window-DK6XMeFS.js"])))=>i.map(i=>d[i]);
import{B as Ce,ag as V,co as he,ah as Ge,cm as Ve,ci as qe,af as Ne,D as Ae}from"./core-ChOuTcgi.js";import{ak as Ke,bg as Oe,ag as Ee,bh as We}from"./index-wLSZc6DE.js";import{k as M,o as He}from"./street-kit-oMvZHSXH.js";import{I as Xe,G as Ze,T as Je,R as Qe,b as ke,e as $e,j as Ye,l as et,f as Le,X as tt,t as X,Z as ot,U as nt,_ as pe,$ as at}from"./kauppatori-CpVgDY_H.js";import{g as st,l as rt,a as z,p as we,t as it,b as lt,c as ct,m as ft}from"./street-kit-models-CaY-7e-9.js";import{p as dt}from"./poster-art-DbMw-dpu.js";import{g as ut,b as Ue}from"./boards-DSZxWe88.js";import{c as mt,o as ye,h as gt,b as Re}from"./three-DWDGjvkb.js";import{p as vt,a as be}from"./pavement-C5Y9EucW.js";import"./broad-list-C_Dn5mp3.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-1492fef4a28c7b732f680d0f.js";import"./carriage-materials-pilaA_pG.js";import"./street-life-CqPZC9zx.js";const xe=50,ht=256,pt=7,Se=2;Object.values(M).filter(n=>n>=M.carpet||[M.bench,M.bin,M.rack].includes(n)).flatMap(n=>Array.from({length:n===M.rack?16:4},(v,p)=>({kind:n,variant:p})));const wt=.06,yt=-.6;function bt(n){const v=n.length/pt,p=[];for(let t=0,w=0;t<v;t++){w+=n[t]|n[v+t]<<8;const h=w/xe,y=(n[2*v+t]|n[3*v+t]<<8)/xe,f=n[4*v+t]*2*Math.PI/ht,r=n[5*v+t],b=n[6*v+t];if(r===M.porch){p.push({x:h,z:y,yaw:f,kind:r,variant:b&3,raise:yt+wt*(b>>2)});continue}if(r!==M.hedge){p.push({x:h,z:y,yaw:f,kind:r,variant:b});continue}const N=Math.cos(f),_=Math.sin(f),P=b&3;for(let L=0;L<=b>>2;L++)p.push({x:h+N*L*Se,z:y+_*L*Se,yaw:f,kind:r,variant:P&1|(L&1)<<1})}return p}const xt=26,B=340,ze=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,B],[78,190],[58,190],[62,B],[60,200],[70,240],[40,170],[40,150],[40,170],[45,220],[45,220],[50,260],[30,130],[28,200],[36,170],[55,280],[45,220],[40,300],[36,230],[36,170],[45,230],[32,130],[36,230]],G=96e3,_e=8,Me=256,St=64;function zt(){const n=new Array(_e).fill(-1);let v="";function p(t,w,h){const[y,f]=h.split("|");t.save(),t.translate(512*((w>>1)%2)+446,512*(w>>2)+256*(w&1)+256),t.rotate(-Math.PI/2),t.fillStyle="#000",t.fillRect(0,-1,Me,St+2),t.fillStyle="#fff",t.textBaseline="middle";const r=(b,N,_)=>{t.font=`600 ${_}px Arial`,t.fillText(b,13,N,Me-26)};f?(r(y,20,29),r(f,47,23)):r(y,33,34),t.restore()}return{show(t,w){const h=[];for(const f of t){if(n.includes(f))continue;const r=n.findIndex(b=>!t.includes(b));n[r]=f,h.push(r)}if(!h.length)return;const y=v=n.join();Ee().then(()=>{const f=ut();for(const r of h)p(f,r,w[n[r]]);y===v&&(Ue.guideSheet.value.needsUpdate=!0)})},slot:t=>n.indexOf(t)}}const Mt=()=>new Ne({uniforms:{daylight:Re,...Le,...et,guideSheet:Ue.guideSheet},side:Ae,vertexShader:`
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
  ${$e}
  ${Ye}
  ${dt}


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

bool hedge=kind==${z.leaf}.&&st.x>0.;
if(dot(N,view)<0.&&!hedge)N=-N;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${z.metal}.)gloss=.42;

vec2 leafAt=st*${we}.*vec2(24.,26.);
float leafFoot=max(length(dFdx(leafAt)),length(dFdy(leafAt)));
if(hedge){
gloss=.03;
float near=1.-smoothstep(.3,1.1,leafFoot);
if(near>0.)hedgeLeaves(leafAt,st.x*${we}.>${it}.,near,base,N);
}
if(kind==${z.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${z.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${z.poster}.){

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
if(kind==${z.name}.){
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

if(kind==${z.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${z.leaf}.?.45:kind==${z.cloth}.?.38:0.;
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
if(kind==${z.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${z.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${z.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),Nt=new Ne({uniforms:{daylight:Re,...Le},side:Ae,vertexShader:`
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
  ${$e}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;

if(role==${z.light}.)c=daylight?vec3(.76,.765,.75)*(.80+.16*N.y):tint*1.9;
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function At({position:n,facing:v,pigment:p,index:t,ranges:w}){const h=new V(t,1),y={position:new V(n,3),facing:new V(v,4,!0),pigment:new V(p,4,!0)};return w.map(([f,r],b)=>{const{mesh:N,transforms:_}=We(Nt,[512,512,2048,2048,6e3,6e3][b]);N.geometry.setIndex(h);for(const P in y)N.geometry.setAttribute(P,y[P]);return N.geometry.setDrawRange(f,r),N.name="lamps "+b,{mesh:N,transforms:_}})}async function Vt(n,v,p,t,w){const h=await Xe("/street-kit.bin");if(!h.ok)throw Error("Street kit HTTP "+h.status);const y=await h.arrayBuffer(),{buffer:f,platforms:r,models:b,lamps:N}=await Ze(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-B1mNsgfg.js",import.meta.url),{type:"module"}),y,[y]),{names:_,keys:P,rows:L}=He(f),Z=new Set([...P(),...r.keys()]),q=new Map,F=new Map,ne={size:Z.size,get(e){return!r.has(e)&&!F.has(e)?L(e):(q.has(e)||q.set(e,[...L(e)??[],...r.get(e)??[],...F.has(e)?bt(F.get(e)):[]]),q.get(e))}},ae=zt(),T=new Ce,O=(e,a,l)=>{const x=new V(a,l,e!=="position");return x.setUsage(he),T.setAttribute(e,x),x},J=O("position",new Float32Array(3*G),3),se=O("facing",new Int8Array(4*G),4),re=O("pigment",new Uint8Array(4*G),4),ie=O("uv",new Uint16Array(2*G),2),j=new V(new Uint32Array(2.4*G),1);j.setUsage(he),T.setIndex(j);const d=new Ge(T,Mt());d.name="street-kit",d.frustumCulled=!1;const{center:Q}=T.boundingSphere=new Ve(void 0,B);d.layers.enable(1),Ke(d),d.visible=!1;const le=At(N);await(p==null?void 0:p([d,le[0].mesh])),vt(ne,at),n.add(d);const E=Je(d);d.clusters={boxes:new Float32Array(0),refits:0},d.onBeforeRender=(e,a,l)=>{E.begin(l),E.add(0,k),E.first()},d.onAfterRender=e=>{T.setDrawRange(0,k),E.rest(e)};let K=0,k=0;function je({points:e,corners:a,count:l},x,U,D,$,o){const i=Math.cos($),c=Math.sin($),S=J.array,u=se.array,s=re.array,I=ie.array;for(let A=0,m=0;A<l;A++,m+=12){const g=K+A,H=e[m],R=e[m+2],ge=e[m+3],ve=e[m+5];S[3*g]=x+H*i-R*c,S[3*g+1]=U+e[m+1],S[3*g+2]=D+H*c+R*i,u[4*g]=126*(ge*i-ve*c),u[4*g+1]=126*e[m+4],u[4*g+2]=126*(ge*c+ve*i),u[4*g+3]=o,s[4*g]=Math.min(255,255*e[m+6]),s[4*g+1]=Math.min(255,255*e[m+7]),s[4*g+2]=Math.min(255,255*e[m+8]),s[4*g+3]=e[m+9],I[2*g]=65535*e[m+10],I[2*g+1]=65535*e[m+11]}for(let A=0;A<a.length;A++)j.array[k+A]=K+a[A];K+=l,k+=a.length}const ce=mt()?.62:1;let fe=1/0,de=1/0,Y=-1,W=0,ee=!1,te=!1;const De={x:0,z:0};let oe=null,ue=0,Ie;const C=[];function Be(e){const a=t==null?void 0:t(e);F.get(e)!==a&&(a?(F.set(e,a),Z.add(e)):F.delete(e),q.delete(e),be(e))}function Pe(e,a,l){return!te||e.raise?!1:(e.shaded||w==null||w(a,l,7,()=>{e.shaded=!0}),e.shaded===!0)}let me=pe();function Fe(){if(me!==(me=pe()))for(const[e,a]of q){for(const l of a)l.y=void 0;be(e)}}function Te(e,a){var $;C.length=0,Fe();for(const o of Z){const[i,c]=tt(o),S=i*X,u=c*X;if(!(e<S-B||a<u-B||e>S+X+B||a>u+X+B||!v(o)))for(const s of ne.get(o)){const I=Math.hypot(s.x+S-e,s.z+u-a);I>ze[s.kind][1]*ce||!lt(s.kind,W,ee)||(s.y??(s.y=ot(s.x+S,s.z+u,s.raise)),C.push({piece:s,d:I,x:s.x+S,z:s.z+u}))}}C.sort((o,i)=>o.d-i.d);const l=[];for(const{piece:o}of C){if(o.kind!==M.nameplate||l.length===_e)continue;const i=o.variant&32767;l.includes(i)||l.push(i)}ae.show(l,_),K=k=0,Q.set(e,(($=C[0])==null?void 0:$.piece.y)??0,a);const x=[];let U=G,D=j.array.length;for(const{piece:o,d:i,x:c,z:S}of C){const{kind:u,variant:s,y:I,yaw:A}=o;let m=s;u===M.nameplate?m=ae.slot(s&32767):u===M.column&&(m=64+s);const g=i<ze[u][0]*ce,H=ct(u,s,W,u===M.bench&&g&&Pe(o,c,S)),R=b.get(ft(u,H,g));R.count>U||R.corners.length>D||(U-=R.count,D-=R.corners.length,x.push([Math.floor(Math.atan2(S-Q.z,c-Q.x)*8/Math.PI),R,c,I,S,A,m]))}x.sort((o,i)=>o[0]-i[0]);for(const[,...o]of x)je(...o);for(const o of[J,se,re,ie,j]){const i=o===j?k:K*o.itemSize;o.clearUpdateRanges(),i&&(o.addUpdateRange(0,i),o.needsUpdate=!0)}T.setDrawRange(0,k),d.clusters={boxes:nt(J.array,3,j.array.subarray(0,k)),refits:d.clusters.refits+1}}return{mesh:d,yard:Be,lamps:le,update(e,a,l,x){const U=Oe(l,330,d.visible,50);oe=U&&l<60?Object.assign(De,{x:e,z:a}):null,ue=performance.now(),oe&&(Ie??(Ie=qe(async()=>{const{cameraBoards:c}=await import("./departures-Cf4KKIqL.js");return{cameraBoards:c}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23])).then(({cameraBoards:c})=>c(()=>performance.now()-ue<5e3?oe:null)).catch(c=>console.warn("Live displays unavailable",c))));const D=st(ye.value),$=gt.value>=.1,o=rt(ye.value)&&!$,i=W!==D||ee!==$||te!==o;if(U&&(Y!==x||i||Math.hypot(e-fe,a-de)>xt)){const c=Y!==x||i||!d.visible;W=D,ee=$,te=o,fe=e,de=a,Y=x,Te(e,a),c&&Qe(!0)}d.visible=U&&k>0}}}export{ze as spans,Vt as streetKit};
