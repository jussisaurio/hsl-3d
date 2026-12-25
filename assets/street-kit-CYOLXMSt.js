const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-DQV1Xcdg.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-BEyJBf03.js","assets/index-B_fALibY.js","assets/three-BqYlIVtz.js","assets/core-DPoXBQoV.js","assets/fleet-buffers-Bp7ReJyp.js","assets/coach-BhTswhSt.js","assets/vehicle-datum-C_jyikIH.js","assets/kauppatori-CMJ4VIjd.js","assets/road-car-BxvHQ4fO.js","assets/carriage-materials-DtlQlsNx.js","assets/index-B5sukK0b.css","assets/service-notices-B3TOPBr5.js","assets/dialog-B1CsjZaQ.js","assets/api-client-CWQ4n4pi.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-CkWEgaNP.js","assets/stops-Dj3Ga8Ky.js","assets/departure-signs-CyGztqs9.js","assets/boards-CFRT8gtH.js","assets/stop-register-D3zcNYGd.js","assets/stop-search-BUS1YkYo.js"])))=>i.map(i=>d[i]);
import{j as Me,_ as Ue,k as Le,g as _e,b as ve}from"./three-BqYlIVtz.js";import{af as De,ag as Ie,ah as Pe}from"./index-B_fALibY.js";import{aa as je,ab as D,co as fe,ac as ue,ci as Be,a8 as pe,D as we,cv as Ce}from"./core-DPoXBQoV.js";import{o as Ge,k as E}from"./street-kit-BqV5XV0r.js";import{b as Oe,w as Re,i as Ve,e as ye,f as he,g as Te,j as Fe,k as be,t as Ke,u as G,h as de}from"./kauppatori-CMJ4VIjd.js";import{g as Ee,s as g,a as We,m as Xe,l as He}from"./street-kit-models-DHbUX-uw.js";import{p as qe}from"./poster-art-DbMw-dpu.js";import{g as Je,b as xe}from"./boards-CFRT8gtH.js";import{p as Ze}from"./pavement-COQTWXth.js";import"./fleet-buffers-Bp7ReJyp.js";import"./coach-BhTswhSt.js";import"./vehicle-datum-C_jyikIH.js";import"/hsl-3d/assets/data-b6466c9fd338a94e397331bb.js";import"./road-car-BxvHQ4fO.js";import"./carriage-materials-DtlQlsNx.js";import"./street-life-CqPZC9zx.js";const Qe=26,z=340,me=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,z],[78,190],[58,190],[62,z],[60,200],[70,240]],_=96e3,Se=8,ge=256,Ye=64;function et(){const y=new Array(Se).fill(-1);let A="";function I(a,u,i){const[h,v]=i.split("|");a.save(),a.translate(512*((u>>1)%2)+446,512*(u>>2)+256*(u&1)+256),a.rotate(-Math.PI/2),a.fillStyle="#000",a.fillRect(0,-1,ge,Ye+2),a.fillStyle="#fff",a.textBaseline="middle";const p=(P,O,R)=>{a.font=`600 ${R}px Arial`,a.fillText(P,13,O,ge-26)};v?(p(h,20,29),p(v,47,23)):p(h,33,34),a.restore()}return{show(a,u){const i=[];for(const v of a){if(y.includes(v))continue;const p=y.findIndex(P=>!a.includes(P));y[p]=v,i.push(p)}if(!i.length)return;const h=A=y.join();Pe().then(()=>{const v=Je();for(const p of i)I(v,p,u[y[p]]);h===A&&(xe.guideSheet.value.needsUpdate=!0)})},slot:a=>y.indexOf(a)}}const tt=()=>new pe({uniforms:{daylight:ve,...be,...Fe,guideSheet:xe.guideSheet},side:we,vertexShader:`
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
  ${ye}
  ${he}
  ${Te}
  ${qe}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye);
vec3 N=normalize(n);
if(dot(N,view)<0.)N=-N;
float kind=role.x;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${g.metal}.)gloss=.42;
if(kind==${g.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${g.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${g.poster}.){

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
if(kind==${g.name}.){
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

if(kind==${g.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${g.leaf}.?.45:kind==${g.cloth}.?.38:0.;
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
if(kind==${g.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${g.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${g.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),ot=new pe({uniforms:{daylight:ve,...be},side:we,vertexShader:`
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
  ${ye}
  ${he}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;
if(role==${g.light}.)c=tint*(daylight?.86:1.9);
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function nt({position:y,facing:A,pigment:I,index:a},u){const i=new Ce;i.setIndex(new D(a,1)),i.setAttribute("position",new D(y,3)),i.setAttribute("facing",new D(A,4,!0)),i.setAttribute("pigment",new D(I,4,!0));for(const h of["anchor","yaw"])i.setAttribute(h,u.attributes[h]);return i.instanceCount=u.instanceCount,i}async function bt(y,A,I,a){const u=await Oe("/street-kit.bin");if(!u.ok)throw Error("Street kit HTTP "+u.status);const i=await u.arrayBuffer(),{buffer:h,platforms:v,models:p,lamps:P}=await Re(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-ryBXxXSD.js",import.meta.url),{type:"module"}),i,[i]),{names:O,keys:R,rows:W}=Ge(h),X=new Set([...R(),...v.keys()]),V=new Map,H={size:X.size,get(e){return v.has(e)?(V.has(e)||V.set(e,[...W(e)??[],...v.get(e)]),V.get(e)):W(e)}},q=et(),j=new je,B=(e,s,l)=>{const d=new D(s,l,e!=="position");return d.setUsage(fe),j.setAttribute(e,d),d},J=B("position",new Float32Array(3*_),3),Z=B("facing",new Int8Array(4*_),4),Q=B("pigment",new Uint8Array(4*_),4),Y=B("uv",new Uint16Array(2*_),2),$=new D(new Uint32Array(2.4*_),1);$.setUsage(fe),j.setIndex($);const w=new ue(j,tt());w.name="street-kit",w.frustumCulled=!1;const{center:ke}=j.boundingSphere=new Be(void 0,z);w.layers.enable(1),De(w),w.visible=!1;const ee=new ue(nt(P,I),ot);await(a==null?void 0:a([w,ee])),Ze(H,de),y.add(w);let M=0,N=0;function Ne({points:e,corners:s,count:l},d,n,r,b,m){if(M+l>_||N+s.length>$.array.length)return;const t=Math.cos(b),o=Math.sin(b),x=J.array,L=Z.array,S=Q.array,ie=Y.array;for(let k=0,c=0;k<l;k++,c+=12){const f=M+k,se=e[c],re=e[c+2],le=e[c+3],ce=e[c+5];x[3*f]=d+se*t-re*o,x[3*f+1]=n+e[c+1],x[3*f+2]=r+se*o+re*t,L[4*f]=126*(le*t-ce*o),L[4*f+1]=126*e[c+4],L[4*f+2]=126*(le*o+ce*t),L[4*f+3]=m,S[4*f]=Math.min(255,255*e[c+6]),S[4*f+1]=Math.min(255,255*e[c+7]),S[4*f+2]=Math.min(255,255*e[c+8]),S[4*f+3]=e[c+9],ie[2*f]=65535*e[c+10],ie[2*f+1]=65535*e[c+11]}for(let k=0;k<s.length;k++)$.array[N+k]=M+s[k];M+=l,N+=s.length}const te=Me()?.62:1;let oe=1/0,ne=1/0,T=-1,C=0,F=!1;const ze={x:0,z:0};let K=null,ae=0,Ae;const U=[];function $e(e,s){var d;U.length=0;for(const n of X){const[r,b]=Ke(n),m=r*G,t=b*G;if(!(e<m-z||s<t-z||e>m+G+z||s>t+G+z||!A(n)))for(const o of H.get(n)){const x=Math.hypot(o.x+m-e,o.z+t-s);x>me[o.kind][1]*te||!We(o.kind,C,F)||(o.y??(o.y=de(o.x+m,o.z+t)+(o.raise??0)),U.push({piece:o,d:x,x:o.x+m,z:o.z+t}))}}U.sort((n,r)=>n.d-r.d);const l=[];for(const{piece:n}of U){if(n.kind!==E.nameplate||l.length===Se)continue;const r=n.variant&32767;l.includes(r)||l.push(r)}q.show(l,O),M=N=0,ke.set(e,((d=U[0])==null?void 0:d.piece.y)??0,s);for(const{piece:n,d:r,x:b,z:m}of U){const{kind:t,variant:o,y:x,yaw:L}=n;let S=o;t===E.nameplate?S=q.slot(o&32767):t===E.column&&(S=64+o),Ne(p.get(Xe(t,He(t,o,C),r<me[t][0]*te)),b,x,m,L,S)}for(const n of[J,Z,Q,Y,$]){const r=n===$?N:M*n.itemSize;n.clearUpdateRanges(),r&&(n.addUpdateRange(0,r),n.needsUpdate=!0)}j.setDrawRange(0,N)}return{mesh:w,lamps:ee,update(e,s,l,d){const n=Ie(l,330,w.visible,50);K=n&&l<60?Object.assign(ze,{x:e,z:s}):null,ae=performance.now(),K&&(Ae??(Ae=Ue(async()=>{const{cameraBoards:t}=await import("./departures-DQV1Xcdg.js");return{cameraBoards:t}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22])).then(({cameraBoards:t})=>t(()=>performance.now()-ae<5e3?K:null)).catch(t=>console.warn("Live displays unavailable",t))));const r=Ee(Le.value),b=_e.value>=.1,m=C!==r||F!==b;if(n&&(T!==d||m||Math.hypot(e-oe,s-ne)>Qe)){const t=T!==d||m||!w.visible;C=r,F=b,oe=e,ne=s,T=d,$e(e,s),t&&Ve(!0)}w.visible=n&&N>0}}}export{me as spans,bt as streetKit};
