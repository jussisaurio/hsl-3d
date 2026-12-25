const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-DX4FUJVF.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-DDT0BBB3.js","assets/index-CbhdJavN.js","assets/three-D27np0W2.js","assets/core-DPoXBQoV.js","assets/fleet-buffers-B-eanUoG.js","assets/coach-BiUMDt1y.js","assets/vehicle-datum-DvWVyh1k.js","assets/kauppatori-CsaEIkZe.js","assets/road-car-BxvHQ4fO.js","assets/carriage-materials-CEh-HBKL.js","assets/index-B5sukK0b.css","assets/service-notices-B0bYkXxk.js","assets/dialog-B1CsjZaQ.js","assets/api-client-CYuXSE26.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-CZ_HfgvW.js","assets/stops-CNWkNJ-m.js","assets/departure-signs-CyGztqs9.js","assets/boards-BUdZw7P8.js","assets/stop-register-Dd0nHKRK.js","assets/stop-search-CADgQCRt.js"])))=>i.map(i=>d[i]);
import{q as Pe,_ as De,k as Ce,g as je,b as ye}from"./three-D27np0W2.js";import{aP as Re,aQ as Be,af as Ge}from"./index-CbhdJavN.js";import{aa as Fe,ab as R,co as de,ac as me,ci as Ve,a8 as be,D as xe,cv as Te}from"./core-DPoXBQoV.js";import{k as N,o as Ke}from"./street-kit-oMvZHSXH.js";import{b as Oe,w as Ee,i as We,e as Se,f as Ne,g as qe,j as He,k as ze,C as Je,t as O,h as ge}from"./kauppatori-CsaEIkZe.js";import{g as Qe,s as b,a as Xe,m as Ze,l as Ye}from"./street-kit-models-CmHa0W8H.js";import{p as et}from"./poster-art-DbMw-dpu.js";import{g as tt,b as Me}from"./boards-BUdZw7P8.js";import{p as ot,a as nt}from"./pavement-DVm8Lu3S.js";import"./fleet-buffers-B-eanUoG.js";import"./coach-BiUMDt1y.js";import"./vehicle-datum-DvWVyh1k.js";import"/hsl-3d/assets/data-e8387712fe794eb16c5a943d.js";import"./road-car-BxvHQ4fO.js";import"./carriage-materials-CEh-HBKL.js";import"./street-life-CqPZC9zx.js";const pe=50,at=256,it=7,ve=2;Object.values(N).filter(o=>o>=N.carpet||[N.bench,N.bin,N.rack].includes(o)).flatMap(o=>Array.from({length:o===N.rack?16:4},(f,h)=>({kind:o,variant:h})));const st=.06,rt=-.6;function lt(o){const f=o.length/it,h=[];for(let t=0,u=0;t<f;t++){u+=o[t]|o[f+t]<<8;const s=u/pe,m=(o[2*f+t]|o[3*f+t]<<8)/pe,d=o[4*f+t]*2*Math.PI/at,l=o[5*f+t],x=o[6*f+t];if(l===N.porch){h.push({x:s,z:m,yaw:d,kind:l,variant:x&3,raise:rt+st*(x>>2)});continue}if(l!==N.hedge){h.push({x:s,z:m,yaw:d,kind:l,variant:x});continue}const B=Math.cos(d),G=Math.sin(d),E=x&3;for(let M=0;M<=x>>2;M++)h.push({x:s+B*M*ve,z:m+G*M*ve,yaw:d,kind:l,variant:E&1|(M&1)<<1})}return h}const ct=26,_=340,he=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,_],[78,190],[58,190],[62,_],[60,200],[70,240],[40,170],[40,150],[40,170],[45,220],[45,220],[50,260],[30,130],[28,200],[36,170],[55,280],[45,220],[40,300],[36,230],[36,170],[45,230],[32,130],[36,230]],j=96e3,ke=8,we=256,ft=64;function ut(){const o=new Array(ke).fill(-1);let f="";function h(t,u,s){const[m,d]=s.split("|");t.save(),t.translate(512*((u>>1)%2)+446,512*(u>>2)+256*(u&1)+256),t.rotate(-Math.PI/2),t.fillStyle="#000",t.fillRect(0,-1,we,ft+2),t.fillStyle="#fff",t.textBaseline="middle";const l=(x,B,G)=>{t.font=`600 ${G}px Arial`,t.fillText(x,13,B,we-26)};d?(l(m,20,29),l(d,47,23)):l(m,33,34),t.restore()}return{show(t,u){const s=[];for(const d of t){if(o.includes(d))continue;const l=o.findIndex(x=>!t.includes(x));o[l]=d,s.push(l)}if(!s.length)return;const m=f=o.join();Ge().then(()=>{const d=tt();for(const l of s)h(d,l,u[o[l]]);m===f&&(Me.guideSheet.value.needsUpdate=!0)})},slot:t=>o.indexOf(t)}}const dt=()=>new be({uniforms:{daylight:ye,...ze,...He,guideSheet:Me.guideSheet},side:xe,vertexShader:`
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
  ${Se}
  ${Ne}
  ${qe}
  ${et}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye);
vec3 N=normalize(n);
if(dot(N,view)<0.)N=-N;
float kind=role.x;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${b.metal}.)gloss=.42;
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
}`}),mt=new be({uniforms:{daylight:ye,...ze},side:xe,vertexShader:`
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

gl_Position=abs(facing.w-yaw.z)<.05?projectionMatrix*viewMatrix*vec4(world,1.):vec4(2.,2.,2.,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec3 world,n,tint;
flat varying float role;
  ${Se}
  ${Ne}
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
}`});function gt({position:o,facing:f,pigment:h,index:t},u){const s=new Te;s.setIndex(new R(t,1)),s.setAttribute("position",new R(o,3)),s.setAttribute("facing",new R(f,4,!0)),s.setAttribute("pigment",new R(h,4,!0));for(const m of["anchor","yaw"])s.setAttribute(m,u.attributes[m]);return s.instanceCount=u.instanceCount,s}async function It(o,f,h,t,u){const s=await Oe("/street-kit.bin");if(!s.ok)throw Error("Street kit HTTP "+s.status);const m=await s.arrayBuffer(),{buffer:d,platforms:l,models:x,lamps:B}=await Ee(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-1pIznFsP.js",import.meta.url),{type:"module"}),m,[m]),{names:G,keys:E,rows:M}=Ke(d),W=new Set([...E(),...l.keys()]),V=new Map,I=new Map,Q={size:W.size,get(e){return!l.has(e)&&!I.has(e)?M(e):(V.has(e)||V.set(e,[...M(e)??[],...l.get(e)??[],...I.has(e)?lt(I.get(e)):[]]),V.get(e))}},X=ut(),F=new Fe,T=(e,r,g)=>{const w=new R(r,g,e!=="position");return w.setUsage(de),F.setAttribute(e,w),w},Z=T("position",new Float32Array(3*j),3),Y=T("facing",new Int8Array(4*j),4),ee=T("pigment",new Uint8Array(4*j),4),te=T("uv",new Uint16Array(2*j),2),L=new R(new Uint32Array(2.4*j),1);L.setUsage(de),F.setIndex(L);const S=new me(F,dt());S.name="street-kit",S.frustumCulled=!1;const{center:Ae}=F.boundingSphere=new Ve(void 0,_);S.layers.enable(1),Re(S),S.visible=!1;const oe=new me(gt(B,h),mt);await(t==null?void 0:t([S,oe])),ot(Q,ge),o.add(S);let P=0,U=0;function $e({points:e,corners:r,count:g},w,i,c,z,y){if(P+g>j||U+r.length>L.array.length)return;const n=Math.cos(z),a=Math.sin(z),k=Z.array,C=Y.array,A=ee.array,re=te.array;for(let $=0,p=0;$<g;$++,p+=12){const v=P+$,le=e[p],ce=e[p+2],fe=e[p+3],ue=e[p+5];k[3*v]=w+le*n-ce*a,k[3*v+1]=i+e[p+1],k[3*v+2]=c+le*a+ce*n,C[4*v]=126*(fe*n-ue*a),C[4*v+1]=126*e[p+4],C[4*v+2]=126*(fe*a+ue*n),C[4*v+3]=y,A[4*v]=Math.min(255,255*e[p+6]),A[4*v+1]=Math.min(255,255*e[p+7]),A[4*v+2]=Math.min(255,255*e[p+8]),A[4*v+3]=e[p+9],re[2*v]=65535*e[p+10],re[2*v+1]=65535*e[p+11]}for(let $=0;$<r.length;$++)L.array[U+$]=P+r[$];P+=g,U+=r.length}const ne=Pe()?.62:1;let ae=1/0,ie=1/0,q=-1,K=0,H=!1;const Ue={x:0,z:0};let J=null,se=0,_e;const D=[];function Ie(e){const r=u==null?void 0:u(e);I.get(e)!==r&&(r?(I.set(e,r),W.add(e)):I.delete(e),V.delete(e),nt(e))}function Le(e,r){var w;D.length=0;for(const i of W){const[c,z]=Je(i),y=c*O,n=z*O;if(!(e<y-_||r<n-_||e>y+O+_||r>n+O+_||!f(i)))for(const a of Q.get(i)){const k=Math.hypot(a.x+y-e,a.z+n-r);k>he[a.kind][1]*ne||!Xe(a.kind,K,H)||(a.y??(a.y=ge(a.x+y,a.z+n)+(a.raise??0)),D.push({piece:a,d:k,x:a.x+y,z:a.z+n}))}}D.sort((i,c)=>i.d-c.d);const g=[];for(const{piece:i}of D){if(i.kind!==N.nameplate||g.length===ke)continue;const c=i.variant&32767;g.includes(c)||g.push(c)}X.show(g,G),P=U=0,Ae.set(e,((w=D[0])==null?void 0:w.piece.y)??0,r);for(const{piece:i,d:c,x:z,z:y}of D){const{kind:n,variant:a,y:k,yaw:C}=i;let A=a;n===N.nameplate?A=X.slot(a&32767):n===N.column&&(A=64+a),$e(x.get(Ze(n,Ye(n,a,K),c<he[n][0]*ne)),z,k,y,C,A)}for(const i of[Z,Y,ee,te,L]){const c=i===L?U:P*i.itemSize;i.clearUpdateRanges(),c&&(i.addUpdateRange(0,c),i.needsUpdate=!0)}F.setDrawRange(0,U)}return{mesh:S,yard:Ie,lamps:oe,update(e,r,g,w){const i=Be(g,330,S.visible,50);J=i&&g<60?Object.assign(Ue,{x:e,z:r}):null,se=performance.now(),J&&(_e??(_e=De(async()=>{const{cameraBoards:n}=await import("./departures-DX4FUJVF.js");return{cameraBoards:n}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22])).then(({cameraBoards:n})=>n(()=>performance.now()-se<5e3?J:null)).catch(n=>console.warn("Live displays unavailable",n))));const c=Qe(Ce.value),z=je.value>=.1,y=K!==c||H!==z;if(i&&(q!==w||y||Math.hypot(e-ae,r-ie)>ct)){const n=q!==w||y||!S.visible;K=c,H=z,ae=e,ie=r,q=w,Le(e,r),n&&We(!0)}S.visible=i&&U>0}}}export{he as spans,It as streetKit};
