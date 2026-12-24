const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-Bfy5tEqs.js","assets/index-CxO6wZ7a.js","assets/three-ov7ZI8WT.js","assets/core-C88uaX3u.js","assets/fleet-buffers-CdNYCweY.js","assets/surface-CQFneis5.js","assets/kauppatori-DnicIz2W.js","assets/landmarks-CO9RNgx-.js","assets/carriage-materials-BuzigU6f.js","assets/index-B5sukK0b.css","assets/departure-board-BVpD4C6n.js","assets/service-notices-BY8RZoIN.js","assets/dialog-B1CsjZaQ.js","assets/api-client-DtynxhFZ.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-DKb62zeL.js","assets/stop-register-Qf-X4O-7.js","assets/stop-search-B17ARiaD.js"])))=>i.map(i=>d[i]);
import{f as Ae,_ as $e,g as Me,b as ge}from"./three-ov7ZI8WT.js";import{ah as Ue,ai as Le,aj as _e,ak as De,al as ve}from"./index-CxO6wZ7a.js";import{aa as Ie,ab as M,cq as ce,ac as fe,a8 as pe,D as ye,ct as Pe}from"./core-C88uaX3u.js";import{o as je,k as K}from"./street-kit-BqV5XV0r.js";import{l as Be,t as R}from"./surface-CQFneis5.js";import{b as Ge,w as Re,i as Ce,e as we,f as he,g as Oe,j as Ve,k as be,h as me}from"./kauppatori-DnicIz2W.js";import{g as Te,s as u,m as Fe,l as Ke}from"./street-kit-models-D_EdSCZ_.js";import{p as Ee}from"./poster-art-DbMw-dpu.js";import{p as We}from"./pavement-3lnYMu1N.js";import"./fleet-buffers-CdNYCweY.js";import"/hsl-3d/assets/data-f916e04ce999b1c3684597c8.js";import"./landmarks-CO9RNgx-.js";import"./carriage-materials-BuzigU6f.js";const Xe=26,U=340,de=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,U],[78,190],[58,190],[62,U],[60,200],[70,240]],$=96e3,xe=8,ue=256,qe=64;function He(){const y=new Array(xe).fill(-1);let N="";function L(a,d,s){const[w,g]=s.split("|");a.save(),a.translate(512*((d>>1)%2)+446,512*(d>>2)+256*(d&1)+256),a.rotate(-Math.PI/2),a.fillStyle="#000",a.fillRect(0,-1,ue,qe+2),a.fillStyle="#fff",a.textBaseline="middle";const v=(_,C,O)=>{a.font=`600 ${O}px Arial`,a.fillText(_,13,C,ue-26)};g?(v(w,20,29),v(g,47,23)):v(w,33,34),a.restore()}return{show(a,d){const s=[];for(const g of a){if(y.includes(g))continue;const v=y.findIndex(_=>!a.includes(_));y[v]=g,s.push(v)}if(!s.length)return;const w=N=y.join();_e().then(()=>{const g=De();for(const v of s)L(g,v,d[y[v]]);w===N&&(ve.guideSheet.value.needsUpdate=!0)})},slot:a=>y.indexOf(a)}}const Je=()=>new pe({uniforms:{daylight:ge,...be,...Ve,guideSheet:ve.guideSheet},side:ye,vertexShader:`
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
  ${we}
  ${he}
  ${Oe}
  ${Ee}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye);
vec3 N=normalize(n);
if(dot(N,view)<0.)N=-N;
float kind=role.x;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${u.metal}.)gloss=.42;
if(kind==${u.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${u.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${u.poster}.){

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
if(kind==${u.name}.){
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

if(kind==${u.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${u.leaf}.?.45:kind==${u.cloth}.?.38:0.;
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
if(kind==${u.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${u.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${u.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),Ze=new pe({uniforms:{daylight:ge,...be},side:ye,vertexShader:`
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
  ${we}
  ${he}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;
if(role==${u.light}.)c=tint*(daylight?.86:1.9);
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function Qe({position:y,facing:N,pigment:L,index:a},d){const s=new Pe;s.setIndex(new M(a,1)),s.setAttribute("position",new M(y,3)),s.setAttribute("facing",new M(N,4,!0)),s.setAttribute("pigment",new M(L,4,!0));for(const w of["anchor","yaw"])s.setAttribute(w,d.attributes[w]);return s.instanceCount=d.instanceCount,s}async function dt(y,N,L,a){const d=await Ge("/street-kit.bin");if(!d.ok)throw Error("Street kit HTTP "+d.status);const s=await d.arrayBuffer(),{buffer:w,platforms:g,models:v,lamps:_}=await Re(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-ryBXxXSD.js",import.meta.url),{type:"module"}),s,[s]),{names:C,keys:O,rows:E}=je(w),W=new Set([...O(),...g.keys()]),V=new Map,X={size:W.size,get(e){return g.has(e)?(V.has(e)||V.set(e,[...E(e)??[],...g.get(e)]),V.get(e)):E(e)}},q=He(),P=new Ie,j=(e,r,l)=>{const t=new M(r,l,e!=="position");return t.setUsage(ce),P.setAttribute(e,t),t},H=j("position",new Float32Array(3*$),3),J=j("facing",new Int8Array(4*$),4),Z=j("pigment",new Uint8Array(4*$),4),Q=j("uv",new Uint16Array(2*$),2),z=new M(new Uint32Array(2.4*$),1);z.setUsage(ce),P.setIndex(z);const p=new fe(P,Je());p.name="street-kit",p.frustumCulled=!1,p.layers.enable(1),Ue(p),p.visible=!1;const Y=new fe(Qe(_,L),Ze);await(a==null?void 0:a([p,Y])),We(X,me),y.add(p);let A=0,S=0;function ke({points:e,corners:r,count:l},t,i,h,n,c){if(A+l>$||S+r.length>z.array.length)return;const o=Math.cos(n),b=Math.sin(n),I=H.array,x=J.array,G=Z.array,ne=Q.array;for(let k=0,f=0;k<l;k++,f+=12){const m=A+k,ie=e[f],se=e[f+2],re=e[f+3],le=e[f+5];I[3*m]=t+ie*o-se*b,I[3*m+1]=i+e[f+1],I[3*m+2]=h+ie*b+se*o,x[4*m]=126*(re*o-le*b),x[4*m+1]=126*e[f+4],x[4*m+2]=126*(re*b+le*o),x[4*m+3]=c,G[4*m]=Math.min(255,255*e[f+6]),G[4*m+1]=Math.min(255,255*e[f+7]),G[4*m+2]=Math.min(255,255*e[f+8]),G[4*m+3]=e[f+9],ne[2*m]=65535*e[f+10],ne[2*m+1]=65535*e[f+11]}for(let k=0;k<r.length;k++)z.array[S+k]=A+r[k];A+=l,S+=r.length}const ee=Ae()?.62:1;let te=1/0,oe=1/0,T=-1,B=0;const Se={x:0,z:0};let F=null,ae=0,Ne;const D=[];function ze(e,r){D.length=0;for(const t of W){const[i,h]=Be(t),n=i*R,c=h*R;if(!(e<n-U||r<c-U||e>n+R+U||r>c+R+U||!N(t)))for(const o of X.get(t)){const b=Math.hypot(o.x+n-e,o.z+c-r);b>de[o.kind][1]*ee||(o.y??(o.y=me(o.x+n,o.z+c)+(o.raise??0)),D.push({piece:o,d:b,x:o.x+n,z:o.z+c}))}}D.sort((t,i)=>t.d-i.d);const l=[];for(const{piece:t}of D){if(t.kind!==K.nameplate||l.length===xe)continue;const i=t.variant&32767;l.includes(i)||l.push(i)}q.show(l,C),A=S=0;for(const{piece:t,d:i,x:h,z:n}of D){const{kind:c,variant:o,y:b,yaw:I}=t;let x=o;c===K.nameplate?x=q.slot(o&32767):c===K.column&&(x=64+o),ke(v.get(Fe(c,Ke(c,o,B),i<de[c][0]*ee)),h,b,n,I,x)}for(const t of[H,J,Z,Q,z]){const i=t===z?S:A*t.itemSize;t.clearUpdateRanges(),i&&(t.addUpdateRange(0,i),t.needsUpdate=!0)}P.setDrawRange(0,S)}return{mesh:p,lamps:Y,update(e,r,l,t){const i=Le(l,330,p.visible,50);F=i&&l<60?Object.assign(Se,{x:e,z:r}):null,ae=performance.now(),F&&(Ne??(Ne=$e(async()=>{const{cameraBoards:n}=await import("./departures-Bfy5tEqs.js");return{cameraBoards:n}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17])).then(({cameraBoards:n})=>n(()=>performance.now()-ae<5e3?F:null)).catch(n=>console.warn("Live displays unavailable",n))));const h=Te(Me.value);if(i&&(T!==t||B!==h||Math.hypot(e-te,r-oe)>Xe)){const n=T!==t||B!==h||!p.visible;B=h,te=e,oe=r,T=t,ze(e,r),n&&Ce()}p.visible=i&&S>0}}}export{de as spans,dt as streetKit};
