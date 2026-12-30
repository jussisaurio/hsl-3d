const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-DS9wXD6s.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-C7IkxyXj.js","assets/index-CIiZ4WUF.js","assets/core-ChOuTcgi.js","assets/broad-list-uRrbIZsR.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-BnQPiCH8.js","assets/three-DwJn2kg-.js","assets/carriage-materials-DwkqJ94K.js","assets/index-CXU-7X4V.css","assets/service-notices-HpauByL_.js","assets/dialog-B1CsjZaQ.js","assets/api-client-bb_RivEx.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-BOGVIdtz.js","assets/stops-CQEYws87.js","assets/departure-signs-CyGztqs9.js","assets/boards-BDQ9mQnj.js","assets/glazing-B6BbC302.js","assets/stop-register-CkBLnZ4P.js","assets/stop-search-3Gb5a_xe.js","assets/report-window-Dnayso11.js"])))=>i.map(i=>d[i]);
import{B as Ce,ag as V,co as pe,ah as Ge,cm as Ve,ci as qe,af as Me,D as Ae}from"./core-ChOuTcgi.js";import{ap as Ke,bi as Oe,ai as We,bj as Ee}from"./index-CIiZ4WUF.js";import{k as z,o as He}from"./street-kit-oMvZHSXH.js";import{I as Je,G as Ze,T as Xe,R as Qe,b as Ne,e as $e,j as Ye,l as et,f as Le,W as tt,t as J,Z as ot,U as nt,_ as he,$ as at}from"./kauppatori-BnQPiCH8.js";import{g as st,l as rt,a as k,p as ye,t as it,b as lt,c as ct,m as ft}from"./street-kit-models-BXM_KSNU.js";import{p as dt}from"./poster-art-DbMw-dpu.js";import{g as ut,b as Ue}from"./boards-BDQ9mQnj.js";import{c as mt,o as we,h as gt,b as Re}from"./three-DwJn2kg-.js";import{p as vt,a as be}from"./pavement-CtkEM2SZ.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./carriage-materials-DwkqJ94K.js";import"./street-life-CqPZC9zx.js";const xe=50,pt=256,ht=7,Se=2;Object.values(z).filter(n=>n>=z.carpet||[z.bench,z.bin,z.rack].includes(n)).flatMap(n=>Array.from({length:n===z.rack?16:4},(v,h)=>({kind:n,variant:h})));const yt=.06,wt=-.6;function bt(n){const v=n.length/ht,h=[];for(let t=0,y=0;t<v;t++){y+=n[t]|n[v+t]<<8;const p=y/xe,w=(n[2*v+t]|n[3*v+t]<<8)/xe,f=n[4*v+t]*2*Math.PI/pt,r=n[5*v+t],b=n[6*v+t];if(r===z.porch){h.push({x:p,z:w,yaw:f,kind:r,variant:b&3,raise:wt+yt*(b>>2)});continue}if(r!==z.hedge){h.push({x:p,z:w,yaw:f,kind:r,variant:b});continue}const M=Math.cos(f),_=Math.sin(f),B=b&3;for(let L=0;L<=b>>2;L++)h.push({x:p+M*L*Se,z:w+_*L*Se,yaw:f,kind:r,variant:B&1|(L&1)<<1})}return h}const xt=26,T=340,ke=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,T],[78,190],[58,190],[62,T],[60,200],[70,240],[40,170],[40,150],[40,170],[45,220],[45,220],[50,260],[30,130],[28,200],[36,170],[55,280],[45,220],[40,300],[36,230],[36,170],[45,230],[32,130],[36,230]],G=96e3,_e=8,ze=256,St=64;function kt(){const n=new Array(_e).fill(-1);let v="";function h(t,y,p){const[w,f]=p.split("|");t.save(),t.translate(512*((y>>1)%2)+446,512*(y>>2)+256*(y&1)+256),t.rotate(-Math.PI/2),t.fillStyle="#000",t.fillRect(0,-1,ze,St+2),t.fillStyle="#fff",t.textBaseline="middle";const r=(b,M,_)=>{t.font=`600 ${_}px Arial`,t.fillText(b,13,M,ze-26)};f?(r(w,20,29),r(f,47,23)):r(w,33,34),t.restore()}return{show(t,y){const p=[];for(const f of t){if(n.includes(f))continue;const r=n.findIndex(b=>!t.includes(b));n[r]=f,p.push(r)}if(!p.length)return;const w=v=n.join();We().then(()=>{const f=ut();for(const r of p)h(f,r,y[n[r]]);w===v&&(Ue.guideSheet.value.needsUpdate=!0)})},slot:t=>n.indexOf(t)}}const zt=()=>new Me({uniforms:{daylight:Re,...Le,...et,guideSheet:Ue.guideSheet},side:Ae,vertexShader:`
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
  ${Ne}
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

bool hedge=kind==${k.leaf}.&&st.x>0.;
if(dot(N,view)<0.&&!hedge)N=-N;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${k.metal}.)gloss=.42;

vec2 leafAt=st*${ye}.*vec2(24.,26.);
float leafFoot=max(length(dFdx(leafAt)),length(dFdy(leafAt)));
if(hedge){
gloss=.03;
float near=1.-smoothstep(.3,1.1,leafFoot);
if(near>0.)hedgeLeaves(leafAt,st.x*${ye}.>${it}.,near,base,N);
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
}`}),Mt=new Me({uniforms:{daylight:Re,...Le},side:Ae,vertexShader:`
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
  ${Ne}
  ${$e}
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
}`});function At({position:n,facing:v,pigment:h,index:t,ranges:y}){const p=new V(t,1),w={position:new V(n,3),facing:new V(v,4,!0),pigment:new V(h,4,!0)};return y.map(([f,r],b)=>{const{mesh:M,transforms:_}=Ee(Mt,[512,512,2048,2048,6e3,6e3][b]);M.geometry.setIndex(p);for(const B in w)M.geometry.setAttribute(B,w[B]);return M.geometry.setDrawRange(f,r),M.name="lamps "+b,{mesh:M,transforms:_}})}async function Vt(n,v,h,t,y){const p=await Je("/street-kit.bin");if(!p.ok)throw Error("Street kit HTTP "+p.status);const w=await p.arrayBuffer(),{buffer:f,platforms:r,models:b,lamps:M}=await Ze(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-TBJ5pdyk.js",import.meta.url),{type:"module"}),w,[w]),{names:_,keys:B,rows:L}=He(f),Z=new Set([...B(),...r.keys()]),q=new Map,P=new Map,ne={size:Z.size,get(e){return!r.has(e)&&!P.has(e)?L(e):(q.has(e)||q.set(e,[...L(e)??[],...r.get(e)??[],...P.has(e)?bt(P.get(e)):[]]),q.get(e))}},ae=kt(),F=new Ce,O=(e,a,l)=>{const x=new V(a,l,e!=="position");return x.setUsage(pe),F.setAttribute(e,x),x},X=O("position",new Float32Array(3*G),3),se=O("facing",new Int8Array(4*G),4),re=O("pigment",new Uint8Array(4*G),4),ie=O("uv",new Uint16Array(2*G),2),j=new V(new Uint32Array(2.4*G),1);j.setUsage(pe),F.setIndex(j);const d=new Ge(F,zt());d.name="street-kit",d.frustumCulled=!1;const{center:Q}=F.boundingSphere=new Ve(void 0,T);d.layers.enable(1),Ke(d),d.visible=!1;const le=At(M);await(h==null?void 0:h([d,le[0].mesh])),vt(ne,at),n.add(d);const W=Xe(d);d.clusters={boxes:new Float32Array(0),refits:0},d.onBeforeRender=(e,a,l)=>{W.begin(l),W.add(0,N),W.first()},d.onAfterRender=e=>{F.setDrawRange(0,N),W.rest(e)};let K=0,N=0;function je({points:e,corners:a,count:l},x,U,D,$,o){const i=Math.cos($),c=Math.sin($),S=X.array,u=se.array,s=re.array,I=ie.array;for(let A=0,m=0;A<l;A++,m+=12){const g=K+A,H=e[m],R=e[m+2],ge=e[m+3],ve=e[m+5];S[3*g]=x+H*i-R*c,S[3*g+1]=U+e[m+1],S[3*g+2]=D+H*c+R*i,u[4*g]=126*(ge*i-ve*c),u[4*g+1]=126*e[m+4],u[4*g+2]=126*(ge*c+ve*i),u[4*g+3]=o,s[4*g]=Math.min(255,255*e[m+6]),s[4*g+1]=Math.min(255,255*e[m+7]),s[4*g+2]=Math.min(255,255*e[m+8]),s[4*g+3]=e[m+9],I[2*g]=65535*e[m+10],I[2*g+1]=65535*e[m+11]}for(let A=0;A<a.length;A++)j.array[N+A]=K+a[A];K+=l,N+=a.length}const ce=mt()?.62:1;let fe=1/0,de=1/0,Y=-1,E=0,ee=!1,te=!1;const De={x:0,z:0};let oe=null,ue=0,Ie;const C=[];function Te(e){const a=t==null?void 0:t(e);P.get(e)!==a&&(a?(P.set(e,a),Z.add(e)):P.delete(e),q.delete(e),be(e))}function Be(e,a,l){return!te||e.raise?!1:(e.shaded||y==null||y(a,l,7,()=>{e.shaded=!0}),e.shaded===!0)}let me=he();function Pe(){if(me!==(me=he()))for(const[e,a]of q){for(const l of a)l.y=void 0;be(e)}}function Fe(e,a){var $;C.length=0,Pe();for(const o of Z){const[i,c]=tt(o),S=i*J,u=c*J;if(!(e<S-T||a<u-T||e>S+J+T||a>u+J+T||!v(o)))for(const s of ne.get(o)){const I=Math.hypot(s.x+S-e,s.z+u-a);I>ke[s.kind][1]*ce||!lt(s.kind,E,ee)||(s.y??(s.y=ot(s.x+S,s.z+u,s.raise)),C.push({piece:s,d:I,x:s.x+S,z:s.z+u}))}}C.sort((o,i)=>o.d-i.d);const l=[];for(const{piece:o}of C){if(o.kind!==z.nameplate||l.length===_e)continue;const i=o.variant&32767;l.includes(i)||l.push(i)}ae.show(l,_),K=N=0,Q.set(e,(($=C[0])==null?void 0:$.piece.y)??0,a);const x=[];let U=G,D=j.array.length;for(const{piece:o,d:i,x:c,z:S}of C){const{kind:u,variant:s,y:I,yaw:A}=o;let m=s;u===z.nameplate?m=ae.slot(s&32767):u===z.column&&(m=64+s);const g=i<ke[u][0]*ce,H=ct(u,s,E,u===z.bench&&g&&Be(o,c,S)),R=b.get(ft(u,H,g));R.count>U||R.corners.length>D||(U-=R.count,D-=R.corners.length,x.push([Math.floor(Math.atan2(S-Q.z,c-Q.x)*8/Math.PI),R,c,I,S,A,m]))}x.sort((o,i)=>o[0]-i[0]);for(const[,...o]of x)je(...o);for(const o of[X,se,re,ie,j]){const i=o===j?N:K*o.itemSize;o.clearUpdateRanges(),i&&(o.addUpdateRange(0,i),o.needsUpdate=!0)}F.setDrawRange(0,N),d.clusters={boxes:nt(X.array,3,j.array.subarray(0,N)),refits:d.clusters.refits+1}}return{mesh:d,yard:Te,lamps:le,update(e,a,l,x){const U=Oe(l,330,d.visible,50);oe=U&&l<60?Object.assign(De,{x:e,z:a}):null,ue=performance.now(),oe&&(Ie??(Ie=qe(async()=>{const{cameraBoards:c}=await import("./departures-DS9wXD6s.js");return{cameraBoards:c}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23])).then(({cameraBoards:c})=>c(()=>performance.now()-ue<5e3?oe:null)).catch(c=>console.warn("Live displays unavailable",c))));const D=st(we.value),$=gt.value>=.1,o=rt(we.value)&&!$,i=E!==D||ee!==$||te!==o;if(U&&(Y!==x||i||Math.hypot(e-fe,a-de)>xt)){const c=Y!==x||i||!d.visible;E=D,ee=$,te=o,fe=e,de=a,Y=x,Fe(e,a),c&&Qe(!0)}d.visible=U&&N>0}}}export{ke as spans,Vt as streetKit};
