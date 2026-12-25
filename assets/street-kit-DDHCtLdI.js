const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-ELMyxRSA.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-BtzZh1A8.js","assets/index-CPbys79q.js","assets/three-DkepTMLo.js","assets/core-DfHF9Fhm.js","assets/fleet-buffers-DkPYmfha.js","assets/coach-BDmE-_2G.js","assets/vehicle-datum-B3h6v1bo.js","assets/kauppatori---jOYNTu.js","assets/portrait-sheet-HVnjMozx.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/service-notices-D-46of2O.js","assets/dialog-B1CsjZaQ.js","assets/api-client-C2-kg_Iy.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-Biza-JSO.js","assets/stops-yI2C_Evr.js","assets/departure-signs-CyGztqs9.js","assets/boards-DMNfe587.js","assets/stop-register-BT_nNTs3.js","assets/stop-search-CM_aFRpG.js"])))=>i.map(i=>d[i]);
import{n as Re,_ as Fe,h as me,g as Be,b as xe}from"./three-DkepTMLo.js";import{aR as Te,aS as Ce,ab as Ve,aT as Ge}from"./index-CPbys79q.js";import{aa as qe,ab as C,cl as ve,ac as Ke,cj as Oe,a8 as Se,D as ze}from"./core-DfHF9Fhm.js";import{k as S,o as Ee}from"./street-kit-oMvZHSXH.js";import{i as We,w as He,x as Je,b as Ne,d as Me,f as Xe,l as Ze,e as $e,D as Qe,t as E,h as ge}from"./kauppatori---jOYNTu.js";import{g as Ye,l as et,s as b,p as he,t as tt,a as ot,b as at,m as nt}from"./street-kit-models-DsFRB1mM.js";import{p as st}from"./poster-art-DbMw-dpu.js";import{g as it,b as ke}from"./boards-DMNfe587.js";import{p as rt,a as lt}from"./pavement-Bcgxb2J8.js";import"./fleet-buffers-DkPYmfha.js";import"./coach-BDmE-_2G.js";import"./vehicle-datum-B3h6v1bo.js";import"/hsl-3d/assets/data-ca61c1e89ff1656574e4df18.js";import"./portrait-sheet-HVnjMozx.js";import"./face-shape-hNAYFYEM.js";import"./street-life-CqPZC9zx.js";const pe=50,ct=256,ft=7,we=2;Object.values(S).filter(a=>a>=S.carpet||[S.bench,S.bin,S.rack].includes(a)).flatMap(a=>Array.from({length:a===S.rack?16:4},(f,m)=>({kind:a,variant:m})));const dt=.06,ut=-.6;function mt(a){const f=a.length/ft,m=[];for(let t=0,v=0;t<f;t++){v+=a[t]|a[f+t]<<8;const d=v/pe,g=(a[2*f+t]|a[3*f+t]<<8)/pe,l=a[4*f+t]*2*Math.PI/ct,i=a[5*f+t],h=a[6*f+t];if(i===S.porch){m.push({x:d,z:g,yaw:l,kind:i,variant:h&3,raise:ut+dt*(h>>2)});continue}if(i!==S.hedge){m.push({x:d,z:g,yaw:l,kind:i,variant:h});continue}const z=Math.cos(l),U=Math.sin(l),D=h&3;for(let k=0;k<=h>>2;k++)m.push({x:d+z*k*we,z:g+U*k*we,yaw:l,kind:i,variant:D&1|(k&1)<<1})}return m}const vt=26,j=340,ye=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,j],[78,190],[58,190],[62,j],[60,200],[70,240],[40,170],[40,150],[40,170],[45,220],[45,220],[50,260],[30,130],[28,200],[36,170],[55,280],[45,220],[40,300],[36,230],[36,170],[45,230],[32,130],[36,230]],T=96e3,Ae=8,be=256,gt=64;function ht(){const a=new Array(Ae).fill(-1);let f="";function m(t,v,d){const[g,l]=d.split("|");t.save(),t.translate(512*((v>>1)%2)+446,512*(v>>2)+256*(v&1)+256),t.rotate(-Math.PI/2),t.fillStyle="#000",t.fillRect(0,-1,be,gt+2),t.fillStyle="#fff",t.textBaseline="middle";const i=(h,z,U)=>{t.font=`600 ${U}px Arial`,t.fillText(h,13,z,be-26)};l?(i(g,20,29),i(l,47,23)):i(g,33,34),t.restore()}return{show(t,v){const d=[];for(const l of t){if(a.includes(l))continue;const i=a.findIndex(h=>!t.includes(h));a[i]=l,d.push(i)}if(!d.length)return;const g=f=a.join();Ve().then(()=>{const l=it();for(const i of d)m(l,i,v[a[i]]);g===f&&(ke.guideSheet.value.needsUpdate=!0)})},slot:t=>a.indexOf(t)}}const pt=()=>new Se({uniforms:{daylight:xe,...$e,...Ze,guideSheet:ke.guideSheet},side:ze,vertexShader:`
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
  ${Me}
  ${Xe}
  ${st}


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

vec2 leafAt=st*${he}.*vec2(24.,26.);
float leafFoot=max(length(dFdx(leafAt)),length(dFdy(leafAt)));
if(hedge){
gloss=.03;
float near=1.-smoothstep(.3,1.1,leafFoot);
if(near>0.)hedgeLeaves(leafAt,st.x*${he}.>${tt}.,near,base,N);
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
}`}),wt=new Se({uniforms:{daylight:xe,...$e},side:ze,vertexShader:`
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
  ${Me}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;
if(role==${b.light}.)c=tint*(daylight?.86:1.9);
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function yt({position:a,facing:f,pigment:m,index:t,ranges:v}){const d=new C(t,1),g={position:new C(a,3),facing:new C(f,4,!0),pigment:new C(m,4,!0)};return v.map(([l,i],h)=>{const{mesh:z,transforms:U}=Ge(wt,[512,512,2048,2048,6e3,6e3][h]);z.geometry.setIndex(d);for(const D in g)z.geometry.setAttribute(D,g[D]);return z.geometry.setDrawRange(l,i),z.name="lamps "+h,{mesh:z,transforms:U}})}async function Rt(a,f,m,t,v){const d=await We("/street-kit.bin");if(!d.ok)throw Error("Street kit HTTP "+d.status);const g=await d.arrayBuffer(),{buffer:l,platforms:i,models:h,lamps:z}=await He(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-B1mNsgfg.js",import.meta.url),{type:"module"}),g,[g]),{names:U,keys:D,rows:k}=Ee(l),W=new Set([...D(),...i.keys()]),q=new Map,I=new Map,Q={size:W.size,get(e){return!i.has(e)&&!I.has(e)?k(e):(q.has(e)||q.set(e,[...k(e)??[],...i.get(e)??[],...I.has(e)?mt(I.get(e)):[]]),q.get(e))}},Y=ht(),V=new qe,K=(e,s,u)=>{const x=new C(s,u,e!=="position");return x.setUsage(ve),V.setAttribute(e,x),x},ee=K("position",new Float32Array(3*T),3),te=K("facing",new Int8Array(4*T),4),oe=K("pigment",new Uint8Array(4*T),4),ae=K("uv",new Uint16Array(2*T),2),P=new C(new Uint32Array(2.4*T),1);P.setUsage(ve),V.setIndex(P);const N=new Ke(V,pt());N.name="street-kit",N.frustumCulled=!1;const{center:Le}=V.boundingSphere=new Oe(void 0,j);N.layers.enable(1),Te(N),N.visible=!1;const ne=yt(z);await(m==null?void 0:m([N,ne[0].mesh])),rt(Q,ge),a.add(N);let R=0,_=0;function Ue({points:e,corners:s,count:u},x,n,c,M,p){if(R+u>T||_+s.length>P.array.length)return;const r=Math.cos(M),o=Math.sin(M),A=ee.array,B=te.array,L=oe.array,G=ae.array;for(let $=0,w=0;$<u;$++,w+=12){const y=R+$,ce=e[w],fe=e[w+2],de=e[w+3],ue=e[w+5];A[3*y]=x+ce*r-fe*o,A[3*y+1]=n+e[w+1],A[3*y+2]=c+ce*o+fe*r,B[4*y]=126*(de*r-ue*o),B[4*y+1]=126*e[w+4],B[4*y+2]=126*(de*o+ue*r),B[4*y+3]=p,L[4*y]=Math.min(255,255*e[w+6]),L[4*y+1]=Math.min(255,255*e[w+7]),L[4*y+2]=Math.min(255,255*e[w+8]),L[4*y+3]=e[w+9],G[2*y]=65535*e[w+10],G[2*y+1]=65535*e[w+11]}for(let $=0;$<s.length;$++)P.array[_+$]=R+s[$];R+=u,_+=s.length}const se=Re()?.62:1;let ie=1/0,re=1/0,H=-1,O=0,J=!1,X=!1;const _e={x:0,z:0};let Z=null,le=0,je;const F=[];function De(e){const s=t==null?void 0:t(e);I.get(e)!==s&&(s?(I.set(e,s),W.add(e)):I.delete(e),q.delete(e),lt(e))}function Ie(e,s,u){return!X||e.raise?!1:(e.shaded||v==null||v(s,u,7,()=>{e.shaded=!0}),e.shaded===!0)}function Pe(e,s){var x;F.length=0;for(const n of W){const[c,M]=Qe(n),p=c*E,r=M*E;if(!(e<p-j||s<r-j||e>p+E+j||s>r+E+j||!f(n)))for(const o of Q.get(n)){const A=Math.hypot(o.x+p-e,o.z+r-s);A>ye[o.kind][1]*se||!ot(o.kind,O,J)||(o.y??(o.y=ge(o.x+p,o.z+r)+(o.raise??0)),F.push({piece:o,d:A,x:o.x+p,z:o.z+r}))}}F.sort((n,c)=>n.d-c.d);const u=[];for(const{piece:n}of F){if(n.kind!==S.nameplate||u.length===Ae)continue;const c=n.variant&32767;u.includes(c)||u.push(c)}Y.show(u,U),R=_=0,Le.set(e,((x=F[0])==null?void 0:x.piece.y)??0,s);for(const{piece:n,d:c,x:M,z:p}of F){const{kind:r,variant:o,y:A,yaw:B}=n;let L=o;r===S.nameplate?L=Y.slot(o&32767):r===S.column&&(L=64+o);const G=c<ye[r][0]*se,$=at(r,o,O,r===S.bench&&G&&Ie(n,M,p));Ue(h.get(nt(r,$,G)),M,A,p,B,L)}for(const n of[ee,te,oe,ae,P]){const c=n===P?_:R*n.itemSize;n.clearUpdateRanges(),c&&(n.addUpdateRange(0,c),n.needsUpdate=!0)}V.setDrawRange(0,_)}return{mesh:N,yard:De,lamps:ne,update(e,s,u,x){const n=Ce(u,330,N.visible,50);Z=n&&u<60?Object.assign(_e,{x:e,z:s}):null,le=performance.now(),Z&&(je??(je=Fe(async()=>{const{cameraBoards:o}=await import("./departures-ELMyxRSA.js");return{cameraBoards:o}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22])).then(({cameraBoards:o})=>o(()=>performance.now()-le<5e3?Z:null)).catch(o=>console.warn("Live displays unavailable",o))));const c=Ye(me.value),M=Be.value>=.1,p=et(me.value)&&!M,r=O!==c||J!==M||X!==p;if(n&&(H!==x||r||Math.hypot(e-ie,s-re)>vt)){const o=H!==x||r||!N.visible;O=c,J=M,X=p,ie=e,re=s,H=x,Pe(e,s),o&&Je(!0)}N.visible=n&&_>0}}}export{ye as spans,Rt as streetKit};
