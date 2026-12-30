const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stop-furniture-BVhdqW5n.js","assets/index-DW3wVpYy.js","assets/core-ChOuTcgi.js","assets/broad-list-uRrbIZsR.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-BnQaM2CK.js","assets/three-Cwv95Bo8.js","assets/carriage-materials-DwkqJ94K.js","assets/index-CXU-7X4V.css","assets/poster-art-DbMw-dpu.js","assets/departure-signs-CyGztqs9.js","assets/stop-reference-4g8QcdtJ.js","assets/boards-C4lVNnk8.js","assets/glazing-84IX-Ko_.js"])))=>i.map(i=>d[i]);
import{cr as Ue,ci as Ee,b4 as K,ct as je,b2 as Ve,bR as Be,m as Ze,$ as Je,cn as Qe,af as We,D as Ke,cp as Xe,C as Me}from"./core-ChOuTcgi.js";import{Z as Se,cV as Ye,cW as He,cX as ee,cY as et,cZ as tt,bC as z,c_ as st,bh as nt,c$ as at,d0 as ot,d1 as ue,cx as ke,m as it,i as rt,ao as ct,R as lt,d2 as ft}from"./index-DW3wVpYy.js";import{aj as ut,d as de,I as dt,O as pt,R as Ce,V as Ie,i as ht,b as vt,e as mt,f as bt,g as gt,G as yt}from"./kauppatori-BnQaM2CK.js";import{d as xt}from"./departure-signs-CyGztqs9.js";import{s as wt}from"./stop-reference-4g8QcdtJ.js";import{p as $t,u as Le,b as Mt}from"./boards-C4lVNnk8.js";import{u as X}from"./broad-list-uRrbIZsR.js";import{b as St,c as te}from"./three-Cwv95Bo8.js";import{facade as kt,setGlass as Ct}from"./glazing-84IX-Ko_.js";function It({width:e,height:t,left:n,top:a,mapWidth:o,mapHeight:s,scale:i,centreX:c=0,centreZ:l=0,insetX:f,insetY:r}){if(![e,t,n,a,o,s,i,c,l,f,r].every(Number.isFinite)||i<=0||n<0||a<0||n+o>e||a+s>t||f<0||r<0||2*f>=o||2*r>=s)throw new RangeError("Invalid shelter poster");const v=ut(c-o/(2*i),l-s/(2*i),o/i,s/i),u=x=>n+v.u(x)*o,d=x=>a+v.v(x)*s;return Object.freeze({width:e,height:t,left:n,top:a,mapWidth:o,mapHeight:s,scale:i,frame:v,x:u,y:d,covers(x,F){return u(x)>n+f&&u(x)<n+o-f&&d(F)>a+r&&d(F)<a+s-r}})}const re=It({width:1024,height:1536,left:26,top:144,mapWidth:972,mapHeight:1280,scale:.4,insetX:18,insetY:20}),m=Object.freeze({frame:0,light:1,pole:2,departure:3,rearGlass:4,contact:5,map:6,timetable:7,header:8,benchFloor:9,sideGlass:10,floor:11,poster:12,pool:13,wood:14}),{slab:Y,bench:T}=Se,ts=`
if((surface.x==${m.benchFloor}.||surface.x==${m.floor}.)&&N.y>.9){
vec2 q=(st-.5)*vec2(${Y.length},-${Y.depth});
float seam=abs(fract(q.x/${Y.length/4}+.5)-.5);
float fine=1.-smoothstep(.007,.009+.6*fwidth(q.x),seam);
float grit=fract(52.982*fract(dot(floor(q*245.),vec2(.06711,.00584))))-.5;
float cover=0.,feet=1.;
if(surface.x==${m.benchFloor}.){
cover=exp(-max(0.,abs(q.x-${T.x})-${T.length/2-.06})*6.-abs(q.y-${T.supportZ})*3.);
          ${T.supports.map(e=>`
          feet=min(feet,length(max(abs(q-vec2(${e},${T.supportZ}))-vec2(${T.supportWidth/2},${T.supportDepth/2}),0.)));`).join("")}
}
base*=1.-.23*fine-.37*cover-.27*exp(-9.*feet)+grit*.17*(1.-smoothstep(.003,.012,fwidth(q.x)));
if(!daylight)base+=vec3(.40,.345,.255)*(1.-.75*cover)*(.85+.15*cos(q.x*1.5));
}`,G=re,ss=`(uv*vec2(${G.width},${G.height})-vec2(${G.x(0)},${G.height-G.y(0)}))-world.xz*vec2(${G.scale},-${G.scale})`,Re=700,Lt=15e3,pe=(e,t,n)=>e&&(t-e.x)**2+(n-e.z)**2<Re**2;function Rt({registry:e,compact:t,available:n,idle:a,paint:o,host:s=globalThis,now:i=()=>performance.now()}){const c=new Map;let l,f,r=!1,v=0;function u(h){const p=c.get(h.code);if(p&&p.name===h.name&&p.mode===h.mode&&p.lines===h.lines)return p}function d(){var p;const h=l;h&&(l=void 0,h.ticket!==void 0&&((p=s.cancelIdleCallback)==null||p.call(s,h.ticket)),h.controller.abort())}function x(h,p,g,w){if(g>Ye||!e.count)return d();if(l&&!pe(l,h,p)&&d(),l||(f==null?void 0:f.revision)===e.revision&&pe(f,h,p)||!s.requestIdleCallback||!n()||i()<v)return;const C=t();if(r||(r=w||g<ee),C&&!r||!a())return;const b=l={x:h,z:p,controller:new AbortController};b.ticket=s.requestIdleCallback(()=>F(b,C))}async function F(h,p){if(l===h){h.ticket=void 0;try{if(!a())return;const{x:g,z:w}=h,C=e.revision,b=!p&&g*g+w*w<900**2,S=b?He+ee:2*Re,P=b?0:g,R=b?0:w,k=p?128:448,M=et(e.candidates(P,R,S),P,R,S).slice(0,k),A=M.filter(Q=>!u(Q));if(A.length){const{layers:Q,palette:Ge}=await o(A,h.controller.signal);if(l!==h||C!==e.revision)return;const fe=new Map(Q);if(A.some(E=>!fe.has(E.code)))throw Error("Incomplete stop labels");for(const E of M){const{code:W,name:ze,mode:Ne,lines:De}=E,Oe=u(E)??{name:ze,mode:Ne,lines:De,layer:fe.get(W),palette:Ge};c.delete(W),c.set(W,Oe)}for(;c.size>k;)c.delete(c.keys().next().value)}f={x:g,z:w,revision:C}}catch{l===h&&(v=i()+Lt)}finally{l===h&&(l=void 0)}}}return{get:u,prepare:x,cancel:d}}function Ft({width:e,height:t,headerEnd:n,displayStart:a}){const o=e*t,s=Math.ceil(Math.log2(o));if(![e,t,n,a].every(Number.isSafeInteger)||!(s<32))throw new RangeError("Invalid stop card dimensions");const i=[0,n*e,a*e,o],c=i.length-1,l=2**s-1,f=2**(32-s),r=o*Uint32Array.BYTES_PER_ELEMENT;function v(p){if(p.byteLength!==r)throw new RangeError("Invalid stop card size");return new Uint32Array(p.buffer,p.byteOffset,o)}function u(){return new Uint32Array(c+o)}function d(p,g,w){const C=v(p);let b=c;for(let S=0;S<c;S++){const P=w[S]=C[i[S]];for(let R=i[S];R<i[S+1];R++){const k=C[R];if(k===P)continue;let M=g.get(k);if(M===void 0){if(M=g.size,M>=f)throw Error("Stop label palette overflow");g.set(k,M)}w[b++]=M<<s|R}}return w.slice(0,b)}function x(p,g,w,C){for(let b=0;b<c;b++)p.fill(w[b],g+i[b],g+i[b+1]);for(let b=c;b<w.length;b++){const S=w[b];p[g+(S&l)]=C[S>>>s]}}function F(p,g){return{firstRow:Math.ceil(p*t),endRow:Math.floor(g*t),origin:"vec2(0.02,"+(1-g).toFixed(6)+")",scale:"vec2(0.96,"+(g-p).toFixed(6)+")"}}const h=a/t;return{width:e,height:t,headerEnd:n,displayStart:a,pixels:o,bytes:r,words:v,scratch:u,pack:d,restore:x,plate:F(.02,h-.03),display:F(h+.05,.94)}}const y=Ft({width:128,height:128,headerEnd:21,displayStart:64}),{width:O,displayStart:se}=y,he=5,q={A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[3,4,120,4,3],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[98,81,73,73,70],3:[34,65,73,73,54],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0],"-":[8,8,8,8],"(":[28,34,65],")":[65,34,28],"/":[32,16,8,4,2],".":[96,96],",":[64,32],"´":[2,1],":":[36,36],"?":[2,1,81,9,6]},j=3;for(const e of Object.values(q))for(let t=0;t<e.length;t++)e[t]<<=j;for(const[e,t,n]of[["Ä","A",[0,2,0,2,0]],["Ö","O",[0,2,0,2,0]],["Å","A",[0,2,5,2,0]],["É","E",[0,0,2,1,0]]])q[e]=q[t].map((a,o)=>a|n[o]);function At(e){let t=-1;for(let n=0;n<e.length;n++)t+=(q[e[n]]??q["?"]).length+1;return t}function U(e,t,n,a){t=t.toUpperCase();const o=Math.min(a,(O-2*he)/At(t));let s=0;for(let i=0;i<t.length;i++){const c=q[t[i]]??q["?"];for(let l=0;l<c.length;l++,s++){const f=Math.round(s*o),r=Math.max(1,Math.round((s+1)*o)-f);for(let v=c[l],u=(se+n)*O+he+f;v;v>>=1,u+=O*a)if(v&1)for(let d=0;d<a;d++){const x=u+O*d;e[x]=4294967295,r>1&&(e[x+1]=4293783021),r>2&&(e[x+2]=4290624957)}}s++}}function _t(e){if(e.length<=17)return-1;const t=e.length/2,n=e.lastIndexOf(" ",t),a=e.indexOf(" ",t);return n<0||a>=0&&a-t<t-n?a:n}function qt(e,t,n){U(e,t,6,2);const a=_t(n);a<0?U(e,n,24,3):(U(e,n.slice(0,a),21,2),U(e,n.slice(a+1),36,2))}function Pt(e,t){var i;e.fill(4278190080,se*O);const{firstRow:n,endRow:a}=y.display,o=2,s=(a-n)/o;for(let c=0;c<Math.min(o,t.length);c++){const l=t[c].toUpperCase();let f=!1;for(const d of l)if((i=q[d])!=null&&i.some(x=>x&(1<<j)-1)){f=!0;break}const r=7+(f?j:0),v=Math.min(3,Math.floor((s-2)/r)),u=n+Math.floor(c*s+(s-r*v)/2);U(e,l,u-se-(f?0:j*v),v)}}function Tt(e){return $t(e).join(" ")}function Gt(e,{mode:t,code:n,name:a,lines:o}){const{width:s,height:i,displayStart:c,headerEnd:l}=y;o=Tt(o),e.fillStyle="#faf9ed",e.fillRect(0,0,s,c),e.fillStyle=t==="tram"?"#007d59":"#007ac4",e.fillRect(0,0,s,l),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(n,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(a,5,36,117),e.font="bold 18px Arial",e.fillText(o,5,56,117),e.fillStyle="#000",e.fillRect(0,c,s,i-c);const f=e.getImageData(0,0,s,i).data,r=y.words(f);return qt(r,a,o),f}const{glass:H}=Se,D=64,B={value:null},Fe={value:!1};let ne=!1,ce=!1,V,N=[];const ae=new Set;function zt(e){return($==null?void 0:$.visible)&&ae.has(e.code)}let ve=-1;const _=new Array(D);let I;const me=1.5;let oe=1/0,be=1/0,$,L,ie,Ae,Z,J;const ge=new Map;function Nt({posterArtGLSL:e,floorGLSL:t,posterPinGLSL:n},a,o,s,i){const c=i!==void 0,l=new Qe(new Float32Array(s*2),2);o.setAttribute("kind",l);const f=new We({uniforms:{daylight:St,...rt,...Mt,...bt,labels:{value:L},board:B,printed:Fe},transparent:c,depthWrite:!c,side:Ke,forceSinglePass:!0,vertexShader:`
attribute vec2 kind;
varying vec3 world,n,tint;
varying vec2 st;
flat varying vec2 surface;
void main(){
vec4 p=instanceMatrix*vec4(position,1.);
world=p.xyz;
n=normalize(mat3(instanceMatrix)*normal);
st=uv;
tint=instanceColor;
surface=kind;
gl_Position=projectionMatrix*viewMatrix*p;


float pull=kind.x==${m.pool}.?.4:kind.x==${m.floor}.||kind.x==${m.benchFloor}.?.16:kind.x==${m.contact}.?.18:0.;
if(pull>0.){
p.xyz+=pull*normalize(cameraPosition-p.xyz);
vec4 raised=projectionMatrix*viewMatrix*p;
gl_Position.z=raised.z/raised.w*gl_Position.w;
}
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D board,guideSheet;
uniform highp sampler2DArray labels;
uniform vec4 guideSlots;
uniform bool printed;
varying vec3 world,n,tint;
varying vec2 st;
flat varying vec2 surface;
    ${vt}
    ${mt}
    ${it}
    ${e}
void main(){
vec3 eye=cameraPosition-world;
vec3 view=normalize(eye);
vec3 N=gl_FrontFacing?n:-n;
float sun=max(0.,dot(N,sunVector));
if(daylight && sun>0.)sun*=exposureAt(world,N,1.);
vec3 halfVector=normalize(view+sunVector);
float glint=pow(max(0.,dot(N,halfVector)),29.);
vec3 light=daylight ? skyTone+sunTone*sun : vec3(.38,.44,.54)+max(0.,-N.y)*vec3(.30,.20,.11)+max(0.,N.y)*vec3(.44,.35,.22);
vec3 base=tint*light+.16*glint;
float alpha=1.;
if(surface.x==${m.light}.)base=tint*(daylight?.93:1.75);
if(surface.x==${m.wood}.){
float grain=sin(st.x*39.+5.*sin(st.y*7.+st.x*3.))*sin(st.y*41.);
base*=.95+.07*grain*(1.-smoothstep(.2,1.,fwidth(st.y*41.)));
}
if(surface.x==${m.poster}.){
vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);

vec2 q=uv-.5;
float lit=1.-.55*dot(q,q);
vec3 room=reflect(-view,N);
base=posterArt(uv,surface.y)*lit*(daylight?vec3(.90,.92,.94)+.10*sun:vec3(1.26,1.20,1.08));
base+=daylight?.10*horizonColor(room)*pow(1.-abs(dot(N,view)),2.):vec3(0.);
base+=.10*glint;
}
if(surface.x==${m.pole}.||surface.x==${m.departure}.){
vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);
vec2 custom=surface.x==${m.pole}.?${y.plate.origin}+uv*${y.plate.scale}:${y.display.origin}+uv*${y.display.scale};
base=texture(labels,vec3(custom.x,1.-custom.y,surface.y)).rgb;
if(surface.x==${m.departure}.){

vec2 dots=custom*${y.width}.;
float seen=1.-smoothstep(.25,.6,fwidth(dots.y));
float diode=1.-smoothstep(.22,.52,length(fract(dots)-.5));
float lit=base.r*mix(1.,.35+1.25*diode,seen);
base=vec3(.022,.024,.026)+vec3(.045,.028,.008)*diode*seen
+vec3(1.55,.80,.09)*lit*(daylight?1.:1.35)
+(daylight?.05:.02)*horizonColor(reflect(-view,N));
}
else if(!daylight)base*=.84;
}
if(surface.x==${m.timetable}.||surface.x==${m.header}.){
vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
bool strip=surface.x==${m.header}.;
vec2 custom=${y.plate.origin}+vec2(uv.x,strip?uv.y:clamp(uv.y*3.-2.,0.,1.))*${y.plate.scale};
base=texture(labels,vec3(custom.x,1.-custom.y,surface.y)).rgb;
if(!strip&&uv.y<.666){
float row=abs(fract(uv.y*22.)-.5);
base=mix(vec3(.864,.903,.924),vec3(.397,.483,.598),step(.39,row)*step(.09,uv.x)*step(uv.x,.9));
}
for(int i=0;i<4;i++)if(surface.y==guideSlots[i]){
vec2 offset=vec2(mod(float(i),2.),1.-floor(float(i)*.5));
vec2 texel=strip?vec2(363.+80.*(1.-uv.y),3.+506.*uv.x):vec2(2.+338.*uv.x,3.+506.*uv.y);
base=texture2D(guideSheet,(offset+texel/512.)*.5).rgb;
}
base*=strip?(daylight?.91:.78):(daylight?.94:.84);
base*=.98+.02*cos(uv.x*3.86);
base+=.043*glint;
}
if(surface.x==${m.rearGlass}.||surface.x==${m.sideGlass}.){
vec3 r=reflect(-view,N);
float edge=pow(1.-abs(dot(N,view)),3.);

vec2 motif=vec2((st.x-.5)*(surface.x==${m.sideGlass}.?15.:51.),(st.y-.32)*61.);
float stripe=1.-smoothstep(.86,.95+fwidth(motif.y),abs(motif.y));
float wing=abs(abs(fract(motif.x)-.5)-.238);
float mark=abs(motif.y-.39+3.1*wing);
float cut=1.-smoothstep(.161,.191+.5*fwidth(mark),mark);
stripe*=1.-.86*cut*(1.-smoothstep(.11,.46,fwidth(motif.x)));
vec2 border=min(st,1.-st);
float grime=exp(-19.*border.y)+.61*exp(-49.*border.x);
float streak=sin(233.*st.x+sin(54.*st.x))*.018;
float dust=grime*(.105+streak);
base=mix(vec3(.073,.164,.186),horizonColor(r),smoothstep(-.4,.15,r.y))+.26*glint;
base=streetImage(base,world,N,vec2(0.))*vec3(.871,.974,.989);
base=mix(base,vec3(.895,.925,.914)*(daylight?.94:.52),stripe);
base+=dust*vec3(.41,.364,.266);
alpha=min(.91,.18+.48*edge+.52*stripe+dust);
}
if(surface.x==${m.map}.){


vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
vec2 pin=${n};
float d=length(pin);
float aa=max(1.,fwidth(d));
vec3 paper=printed?texture2D(board,uv).rgb:vec3(.152,.299,.268);
if(printed){
paper=mix(paper,vec3(1.),1.-smoothstep(15.-aa,16.+aa,d));
paper=mix(paper,vec3(.878,.035,.111),1.-smoothstep(11.-aa,12.+aa,d));
}
base=paper*(daylight?vec3(.87,.884,.914)+sun*.08:vec3(.59,.62,.654));
base*=.88+.12*smoothstep(0.,.04,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
base+=.09*glint;
}
      ${t}
if(surface.x==${m.contact}.){
vec2 q=abs(st*2.-1.);
alpha=(1.-smoothstep(.52,1.,max(q.x,q.y)))*.5;
base=vec3(.01,.022,.035);
}
if(surface.x==${m.pool}.){
vec2 q=(st*2.-1.)*vec2(1.,1.04);
float reach=1.-smoothstep(.1,1.,length(q));
alpha=daylight?0.:.30*reach*reach;
base=vec3(1.,.80,.52);
}
#ifdef SNOW
if(alpha==1.&&surface.x==${m.frame}.)base=snowCap(base,eye);
#endif
gl_FragColor=vec4(airlight(eye,base),alpha);
}`}),r=new Xe(o,f,s);return r.name=a,r.setColorAt(0,new Me),r.count=0,r.visible=!1,c?r.renderOrder=i:r.layers.enable(1),ct(r),r.frustumCulled=!1,r.userData.fit=gt(r,qe),$.add(r),r}function Dt(){const e=new Be(new Uint8Array(D*y.bytes),y.width,y.height,D);return e.generateMipmaps=!0,e.minFilter=Ze,e.magFilter=Je,e.anisotropy=4,e}async function Ot(e){$=new Ue,$.visible=!1,e.add($);const t=document.createElement("canvas");t.width=y.width,t.height=y.height,Ae=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),L=Dt(),ie=new Uint32Array(L.image.data.buffer);const n=await Ee(()=>import("./stop-furniture-BVhdqW5n.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])).catch(o=>{console.warn("Stop furniture unavailable",o)});if(!n)return;Z=n.compileStopFurniture();const a=(o,s,i)=>Nt(n,"stop-"+o,s,D*Z.capacity[o],i);J={frame:a("frame",new Ve),poles:a("poles",new je(.5,.5,1,10)),glass:a("glass",new K,de.stopGlass),signs:a("signs",new K),contacts:a("contacts",new K().rotateX(-Math.PI/2),de.stopShade)},Promise.all([dt("/islands.json").then(o=>o.json()),pt()]).then(async([o])=>{await tt(e,o),oe=1/0}).catch(o=>console.warn("Platform detail unavailable",o))}const le=Rt({registry:z,compact:te,available:()=>globalThis.OffscreenCanvas&&globalThis.Worker,idle:()=>!document.hidden&&!ft(),paint:(e,t)=>yt(()=>new Worker(new URL("/hsl-3d/assets/stop-label.worker-DIrQJh78.js",import.meta.url),{type:"module"}),e,[],t)}),Ut=le.cancel;function Et(e){const t=_.findIndex(n=>{var a;return((a=n==null?void 0:n.shelter)==null?void 0:a.display)&&wt(n)===e});t<0||I!=null&&I.fresh.has(t)||(_e(t,_[t]),L.addLayerUpdate(t),L.needsUpdate=!0)}function _e(e,t){var s;const n=le.get(t),a=e*y.pixels;n?y.restore(ie,a,n.layer,n.palette):L.image.data.set(Gt(Ae,t),e*y.bytes);const o=(s=xt.read(t))==null?void 0:s.lines;o&&Pt(ie.subarray(a,a+y.pixels),o)}const jt=165,qe=8;function Vt(e,t,n){const{angle:a,shelter:o}=e,s=Math.cos(a),i=Math.sin(a);if(ye(Z.pole(e),e,t,a,s,i,n),!o)return;const c=re.covers(o.x,o.z);c&&(ce=!0),ye(Z.shelter(o,c),o,t,a,s,i,n)}function ye(e,{x:t,z:n},a,o,s,i,c){const l=Ie(t,n,s,i)+ke(t,n),f=Math.abs(Math.round(t*7+n*13))%15;for(const{batch:r,x:v,y:u,z:d,w:x,h:F,d:h,hex:p,kind:g,turn:w,fine:C}of e){if(C&&!c)continue;const b=J[r],S=b.count++,P=w?Math.cos(w-o):s,R=w?Math.sin(w-o):-i,k=b.instanceMatrix.array,M=S*16;k[M]=P*x,k[M+2]=-R*x,k[M+5]=F,k[M+8]=R*h,k[M+10]=P*h,k[M+12]=t+v*s-d*i,k[M+13]=l+u,k[M+14]=n+v*i+d*s;let A=ge.get(p);A||(A=new Me(p).convertLinearToSRGB(),ge.set(p,A)),b.setColorAt(S,A),b.geometry.attributes.kind.setXY(S,g,g===m.poster?f:a)}}function Pe(e){!ce||ne||typeof Image>"u"||e>900&&te()||(ne=!0,lt("/stop-map.webp",!0,t=>{$.visible||V==null||V.initTexture(t),B.value=t,Fe.value=!0},4,te()?re.width/2:void 0))}function Bt(e,t,n,a){return!z.count||!J||$.visible?!1:(V=e,Te(t,n,a,{warm:!0}),B.value&&e.initTexture(B.value),e.initTexture(L),$)}let xe=!1;function Te(e,t,n,a){if(!J)return;const o=!!(a!=null&&a.warm);z.prepare(e,t),le.prepare(e,t,n,o),st(e,t,n);const s=nt(n,ee,$.visible,55);if($.visible!==s&&Ce(!0),$.visible=s,ne||Pe(n),!$.visible&&!o){if(!a||!z.count)return;const{renderer:u,camera:d}=a;if(!I&&L.layerUpdates.size){u.initTexture(L);return}if(!xe&&d&&N.length&&!I){xe=at(u,d,$.children);return}}const i=ve===z.revision?Math.hypot(oe-e,be-t):1/0;if(!o&&(!I||N.length)&&ot()&&i<245)return;if(I&&i<ue){if(we(o?1/0:me),I)return;$e(e,t,n);return}if(i<ue){Le(N,e,t,n,_);return}oe=e,be=t,ve=z.revision;const c=z.nearest(e,t).slice(0,D),l=new Set(c),f=new Set(_),r=new Map,v=c.filter(u=>!f.has(u));for(let u=0;u<D;u++)l.has(_[u])||r.set(u,v.pop());I={next:c,fresh:r,waiting:[...r.keys()].filter(u=>r.get(u))},we(o?1/0:me),I||$e(e,t,n)}function we(e){const{next:t,fresh:n,waiting:a}=I,o=performance.now();for(;a.length;){const s=a.pop();if(_e(s,n.get(s)),a.length&&performance.now()-o>e)return}for(const[s,i]of n)_[s]=i,i&&(L.addLayerUpdate(s),L.needsUpdate=!0);N=t,I=void 0}function $e(e,t,n){var o;Le(N,e,t,n,_);const a=[];for(const{angle:s,shelter:i}of N){if(!i)continue;const{x:c,z:l}=i,f=Math.cos(s),r=Math.sin(s),v=Ie(c,l,f,r)+ke(c,l);for(const u of[-1,1])for(const d of H.panes)d.poster||a.push(kt(c+d.x*f-d.z*r,l+d.x*r+d.z*f,(d.side?f:-r)*u,(d.side?r:f)*u,d.width,v+H.bottom,v+H.top,d.density))}Ct($,a),ae.clear();for(const s of $.children)s.count=0;ce=!1;for(const s of N)Vt(s,_.indexOf(s),Math.hypot(s.x-e,s.z-t)<jt),(o=s.shelter)!=null&&o.bench&&ae.add(s.code);Pe(n),Ce(!0);for(const s of $.children)s.visible=s.count>0,s.count&&(s.userData.fit(ht(s,qe)),X(s.instanceMatrix,s.count),X(s.instanceColor,s.count),X(s.geometry.attributes.kind,s.count))}const ns=Object.freeze(Object.defineProperty({__proto__:null,benchVisible:zt,cancelStopLabels:Ut,installStops:Ot,primeStops:Bt,refreshStopBoard:Et,updateStops:Te},Symbol.toStringTag,{value:"Module"}));export{ts as a,m as f,ss as p,Et as r,ns as s};
