const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stop-furniture-DLH2gHoW.js","assets/index-DYjnco3q.js","assets/core-sJdwnwAa.js","assets/broad-list-WBJQaGF2.js","assets/card-only-B54GPs4d.js","assets/vehicle-datum-C00wjl4s.js","assets/kauppatori-juChQ8wW.js","assets/three-yaHE6_Ww.js","assets/portrait-sheet-D5909WJT.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/poster-art-DbMw-dpu.js","assets/departure-signs-CyGztqs9.js","assets/stop-reference-4g8QcdtJ.js","assets/boards-Dt_AE7HI.js"])))=>i.map(i=>d[i]);
import{cq as Ge,ci as Ue,b4 as Q,cs as Ee,b2 as Oe,bR as je,m as Ve,$ as Be,cm as Je,af as We,D as Ze,co as Ke,C as we}from"./core-sJdwnwAa.js";import{V as $e,di as Qe,dj as Ye,dk as ee,dl as Xe,dm as He,bL as T,dn as et,bk as tt,dp as st,dq as ue,d8 as Me,a0 as nt,$ as at,Y as ot,W as it,ao as rt,K as lt,dr as ct}from"./index-DYjnco3q.js";import{ai as ft,H as ut,P as dt,T as Se,W as ke,g as pt,b as ht,d as vt,e as mt,f as bt,F as gt}from"./kauppatori-juChQ8wW.js";import{d as yt}from"./departure-signs-CyGztqs9.js";import{s as xt}from"./stop-reference-4g8QcdtJ.js";import{p as wt,u as Ce,b as $t}from"./boards-Dt_AE7HI.js";import{u as Y}from"./broad-list-WBJQaGF2.js";import{b as Mt,z as te}from"./three-yaHE6_Ww.js";function St({width:e,height:t,left:n,top:a,mapWidth:o,mapHeight:s,scale:i,centreX:l=0,centreZ:c=0,insetX:r,insetY:d}){if(![e,t,n,a,o,s,i,l,c,r,d].every(Number.isFinite)||i<=0||n<0||a<0||n+o>e||a+s>t||r<0||d<0||2*r>=o||2*d>=s)throw new RangeError("Invalid shelter poster");const f=ft(l-o/(2*i),c-s/(2*i),o/i,s/i),y=x=>n+f.u(x)*o,p=x=>a+f.v(x)*s;return Object.freeze({width:e,height:t,left:n,top:a,mapWidth:o,mapHeight:s,scale:i,frame:f,x:y,y:p,covers(x,F){return y(x)>n+r&&y(x)<n+o-r&&p(F)>a+d&&p(F)<a+s-d}})}const re=St({width:1024,height:1536,left:26,top:144,mapWidth:972,mapHeight:1280,scale:.4,insetX:18,insetY:20}),v=Object.freeze({frame:0,light:1,pole:2,departure:3,rearGlass:4,contact:5,map:6,timetable:7,header:8,benchFloor:9,sideGlass:10,floor:11,poster:12,pool:13,wood:14}),{slab:X,bench:z}=$e,Yt=`
if((surface.x==${v.benchFloor}.||surface.x==${v.floor}.)&&N.y>.9){
vec2 q=(st-.5)*vec2(${X.length},-${X.depth});
float seam=abs(fract(q.x/${X.length/4}+.5)-.5);
float fine=1.-smoothstep(.007,.009+.6*fwidth(q.x),seam);
float grit=fract(52.982*fract(dot(floor(q*245.),vec2(.06711,.00584))))-.5;
float cover=0.,feet=1.;
if(surface.x==${v.benchFloor}.){
cover=exp(-max(0.,abs(q.x-${z.x})-${z.length/2-.06})*6.-abs(q.y-${z.supportZ})*3.);
          ${z.supports.map(e=>`
          feet=min(feet,length(max(abs(q-vec2(${e},${z.supportZ}))-vec2(${z.supportWidth/2},${z.supportDepth/2}),0.)));`).join("")}
}
base*=1.-.23*fine-.37*cover-.27*exp(-9.*feet)+grit*.17*(1.-smoothstep(.003,.012,fwidth(q.x)));
if(!daylight)base+=vec3(.40,.345,.255)*(1.-.75*cover)*(.85+.15*cos(q.x*1.5));
}`,N=re,Xt=`(uv*vec2(${N.width},${N.height})-vec2(${N.x(0)},${N.height-N.y(0)}))-world.xz*vec2(${N.scale},-${N.scale})`,Le=700,kt=15e3,de=(e,t,n)=>e&&(t-e.x)**2+(n-e.z)**2<Le**2;function Ct({registry:e,compact:t,available:n,idle:a,paint:o,host:s=globalThis,now:i=()=>performance.now()}){const l=new Map;let c,r,d=!1,f=0;function y(h){const u=l.get(h.code);if(u&&u.name===h.name&&u.mode===h.mode&&u.lines===h.lines)return u}function p(){var u;const h=c;h&&(c=void 0,h.ticket!==void 0&&((u=s.cancelIdleCallback)==null||u.call(s,h.ticket)),h.controller.abort())}function x(h,u,b,w){if(b>Qe||!e.count)return p();if(c&&!de(c,h,u)&&p(),c||(r==null?void 0:r.revision)===e.revision&&de(r,h,u)||!s.requestIdleCallback||!n()||i()<f)return;const C=t();if(d||(d=w||b<ee),C&&!d||!a())return;const m=c={x:h,z:u,controller:new AbortController};m.ticket=s.requestIdleCallback(()=>F(m,C))}async function F(h,u){if(c===h){h.ticket=void 0;try{if(!a())return;const{x:b,z:w}=h,C=e.revision,m=!u&&b*b+w*w<900**2,S=m?Ye+ee:2*Le,_=m?0:b,L=m?0:w,k=u?128:448,$=Xe(e.candidates(_,L,S),_,L,S).slice(0,k),A=$.filter(Z=>!y(Z));if(A.length){const{layers:Z,palette:_e}=await o(A,h.controller.signal);if(c!==h||C!==e.revision)return;const fe=new Map(Z);if(A.some(O=>!fe.has(O.code)))throw Error("Incomplete stop labels");for(const O of $){const{code:K,name:ze,mode:Ne,lines:Te}=O,De=y(O)??{name:ze,mode:Ne,lines:Te,layer:fe.get(K),palette:_e};l.delete(K),l.set(K,De)}for(;l.size>k;)l.delete(l.keys().next().value)}r={x:b,z:w,revision:C}}catch{c===h&&(f=i()+kt)}finally{c===h&&(c=void 0)}}}return{get:y,prepare:x,cancel:p}}function Lt({width:e,height:t,headerEnd:n,displayStart:a}){const o=e*t,s=Math.ceil(Math.log2(o));if(![e,t,n,a].every(Number.isSafeInteger)||!(s<32))throw new RangeError("Invalid stop card dimensions");const i=[0,n*e,a*e,o],l=i.length-1,c=2**s-1,r=2**(32-s),d=o*Uint32Array.BYTES_PER_ELEMENT;function f(u){if(u.byteLength!==d)throw new RangeError("Invalid stop card size");return new Uint32Array(u.buffer,u.byteOffset,o)}function y(){return new Uint32Array(l+o)}function p(u,b,w){const C=f(u);let m=l;for(let S=0;S<l;S++){const _=w[S]=C[i[S]];for(let L=i[S];L<i[S+1];L++){const k=C[L];if(k===_)continue;let $=b.get(k);if($===void 0){if($=b.size,$>=r)throw Error("Stop label palette overflow");b.set(k,$)}w[m++]=$<<s|L}}return w.slice(0,m)}function x(u,b,w,C){for(let m=0;m<l;m++)u.fill(w[m],b+i[m],b+i[m+1]);for(let m=l;m<w.length;m++){const S=w[m];u[b+(S&c)]=C[S>>>s]}}function F(u,b){return{firstRow:Math.ceil(u*t),endRow:Math.floor(b*t),origin:"vec2(0.02,"+(1-b).toFixed(6)+")",scale:"vec2(0.96,"+(b-u).toFixed(6)+")"}}const h=a/t;return{width:e,height:t,headerEnd:n,displayStart:a,pixels:o,bytes:d,words:f,scratch:y,pack:p,restore:x,plate:F(.02,h-.03),display:F(h+.05,.94)}}const g=Lt({width:128,height:128,headerEnd:21,displayStart:64}),{width:G,displayStart:se}=g,pe=5,P={A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[3,4,120,4,3],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[98,81,73,73,70],3:[34,65,73,73,54],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0],"-":[8,8,8,8],"(":[28,34,65],")":[65,34,28],"/":[32,16,8,4,2],".":[96,96],",":[64,32],"´":[2,1],":":[36,36],"?":[2,1,81,9,6]},j=3;for(const e of Object.values(P))for(let t=0;t<e.length;t++)e[t]<<=j;for(const[e,t,n]of[["Ä","A",[0,2,0,2,0]],["Ö","O",[0,2,0,2,0]],["Å","A",[0,2,5,2,0]],["É","E",[0,0,2,1,0]]])P[e]=P[t].map((a,o)=>a|n[o]);function Ft(e){let t=-1;for(let n=0;n<e.length;n++)t+=(P[e[n]]??P["?"]).length+1;return t}function U(e,t,n,a){t=t.toUpperCase();const o=Math.min(a,(G-2*pe)/Ft(t));let s=0;for(let i=0;i<t.length;i++){const l=P[t[i]]??P["?"];for(let c=0;c<l.length;c++,s++){const r=Math.round(s*o),d=Math.max(1,Math.round((s+1)*o)-r);for(let f=l[c],y=(se+n)*G+pe+r;f;f>>=1,y+=G*a)if(f&1)for(let p=0;p<a;p++){const x=y+G*p;e[x]=4294967295,d>1&&(e[x+1]=4293783021),d>2&&(e[x+2]=4290624957)}}s++}}function It(e){if(e.length<=17)return-1;const t=e.length/2,n=e.lastIndexOf(" ",t),a=e.indexOf(" ",t);return n<0||a>=0&&a-t<t-n?a:n}function Rt(e,t,n){U(e,t,6,2);const a=It(n);a<0?U(e,n,24,3):(U(e,n.slice(0,a),21,2),U(e,n.slice(a+1),36,2))}function At(e,t){var i;e.fill(4278190080,se*G);const{firstRow:n,endRow:a}=g.display,o=2,s=(a-n)/o;for(let l=0;l<Math.min(o,t.length);l++){const c=t[l].toUpperCase();let r=!1;for(const p of c)if((i=P[p])!=null&&i.some(x=>x&(1<<j)-1)){r=!0;break}const d=7+(r?j:0),f=Math.min(3,Math.floor((s-2)/d)),y=n+Math.floor(l*s+(s-d*f)/2);U(e,c,y-se-(r?0:j*f),f)}}function qt(e){return wt(e).join(" ")}function Pt(e,{mode:t,code:n,name:a,lines:o}){const{width:s,height:i,displayStart:l,headerEnd:c}=g;o=qt(o),e.fillStyle="#faf9ed",e.fillRect(0,0,s,l),e.fillStyle=t==="tram"?"#007d59":"#007ac4",e.fillRect(0,0,s,c),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(n,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(a,5,36,117),e.font="bold 18px Arial",e.fillText(o,5,56,117),e.fillStyle="#000",e.fillRect(0,l,s,i-l);const r=e.getImageData(0,0,s,i).data,d=g.words(r);return Rt(d,a,o),r}const{glass:H}=$e,D=64,B={value:null},Fe={value:!1};let ne=!1,le=!1,V,E=[];const ae=new Set;function _t(e){return(M==null?void 0:M.visible)&&ae.has(e.code)}let he=-1;const q=new Array(D);let I;const ve=1.5;let oe=1/0,me=1/0,M,R,ie,Ie,J,W;const be=new Map;function zt({posterArtGLSL:e,floorGLSL:t,posterPinGLSL:n},a,o,s,i){const l=new Je(new Float32Array(s*2),2);o.setAttribute("kind",l);const c=new We({uniforms:{daylight:Mt,...it,...$t,...mt,labels:{value:R},board:B,printed:Fe},transparent:i,depthWrite:!i,side:Ze,forceSinglePass:!0,vertexShader:`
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


float pull=kind.x==${v.pool}.?.4:kind.x==${v.floor}.||kind.x==${v.benchFloor}.?.16:kind.x==${v.contact}.?.18:0.;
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
    ${ht}
    ${vt}
    ${ot}
    ${e}
void main(){
vec3 eye=cameraPosition-world;
vec3 view=normalize(eye);
vec3 N=gl_FrontFacing?n:-n;
float sun=max(0.,dot(N,sunVector));
if(daylight && sun>0.)sun*=exposureAt(world,N,1.);
vec3 halfVector=normalize(view+sunVector);
float glint=pow(max(0.,dot(N,halfVector)),29.);
vec3 light=daylight ? vec3(.638,.705,.79)+vec3(.69,.57,.45)*sun : vec3(.38,.44,.54)+max(0.,-N.y)*vec3(.30,.20,.11)+max(0.,N.y)*vec3(.44,.35,.22);
vec3 base=tint*light+.16*glint;
float alpha=1.;
if(surface.x==${v.light}.)base=tint*(daylight?.93:1.75);
if(surface.x==${v.wood}.){
float grain=sin(st.x*39.+5.*sin(st.y*7.+st.x*3.))*sin(st.y*41.);
base*=.95+.07*grain*(1.-smoothstep(.2,1.,fwidth(st.y*41.)));
}
if(surface.x==${v.poster}.){
vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);

vec2 q=uv-.5;
float lit=1.-.55*dot(q,q);
vec3 room=reflect(-view,N);
base=posterArt(uv,surface.y)*lit*(daylight?vec3(.90,.92,.94)+.10*sun:vec3(1.26,1.20,1.08));
base+=daylight?.10*horizonColor(room)*pow(1.-abs(dot(N,view)),2.):vec3(0.);
base+=.10*glint;
}
if(surface.x==${v.pole}.||surface.x==${v.departure}.){
vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);
vec2 custom=surface.x==${v.pole}.?${g.plate.origin}+uv*${g.plate.scale}:${g.display.origin}+uv*${g.display.scale};
base=texture(labels,vec3(custom.x,1.-custom.y,surface.y)).rgb;
if(surface.x==${v.departure}.){

vec2 dots=custom*${g.width}.;
float seen=1.-smoothstep(.25,.6,fwidth(dots.y));
float diode=1.-smoothstep(.22,.52,length(fract(dots)-.5));
float lit=base.r*mix(1.,.35+1.25*diode,seen);
base=vec3(.022,.024,.026)+vec3(.045,.028,.008)*diode*seen
+vec3(1.55,.80,.09)*lit*(daylight?1.:1.35)
+(daylight?.05:.02)*horizonColor(reflect(-view,N));
}
else if(!daylight)base*=.84;
}
if(surface.x==${v.timetable}.||surface.x==${v.header}.){
vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
bool strip=surface.x==${v.header}.;
vec2 custom=${g.plate.origin}+vec2(uv.x,strip?uv.y:clamp(uv.y*3.-2.,0.,1.))*${g.plate.scale};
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
if(surface.x==${v.rearGlass}.||surface.x==${v.sideGlass}.){
vec3 r=reflect(-view,N);
float edge=pow(1.-abs(dot(N,view)),3.);

vec2 motif=vec2((st.x-.5)*(surface.x==${v.sideGlass}.?15.:51.),(st.y-.32)*61.);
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
if(surface.x==${v.map}.){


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
if(surface.x==${v.contact}.){
vec2 q=abs(st*2.-1.);
alpha=(1.-smoothstep(.52,1.,max(q.x,q.y)))*.5;
base=vec3(.01,.022,.035);
}
if(surface.x==${v.pool}.){
vec2 q=(st*2.-1.)*vec2(1.,1.04);
float reach=1.-smoothstep(.1,1.,length(q));
alpha=daylight?0.:.30*reach*reach;
base=vec3(1.,.80,.52);
}
#ifdef SNOW
if(alpha==1.&&surface.x==${v.frame}.)base=snowCap(base,eye);
#endif
gl_FragColor=vec4(airlight(eye,base),alpha);
}`}),r=new Ke(o,c,s);return r.name=a,r.setColorAt(0,new we),r.count=0,r.visible=!1,i||r.layers.enable(1),rt(r),r.frustumCulled=!1,r.userData.fit=bt(r,Ae),M.add(r),r}function Nt(){const e=new je(new Uint8Array(D*g.bytes),g.width,g.height,D);return e.generateMipmaps=!0,e.minFilter=Ve,e.magFilter=Be,e.anisotropy=4,e}async function Tt(e){M=new Ge,M.visible=!1,e.add(M);const t=document.createElement("canvas");t.width=g.width,t.height=g.height,Ie=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),R=Nt(),ie=new Uint32Array(R.image.data.buffer);const n=await Ue(()=>import("./stop-furniture-DLH2gHoW.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])).catch(o=>{console.warn("Stop furniture unavailable",o)});if(!n)return;J=n.compileStopFurniture();const a=(o,s,i=!1)=>zt(n,"stop-"+o,s,D*J.capacity[o],i);W={frame:a("frame",new Oe),poles:a("poles",new Ee(.5,.5,1,10)),glass:a("glass",new Q,!0),signs:a("signs",new Q),contacts:a("contacts",new Q().rotateX(-Math.PI/2),!0)},Promise.all([ut("/islands.json").then(o=>o.json()),dt()]).then(async([o])=>{await He(e,o),oe=1/0}).catch(o=>console.warn("Platform detail unavailable",o))}const ce=Ct({registry:T,compact:te,available:()=>globalThis.OffscreenCanvas&&globalThis.Worker,idle:()=>!document.hidden&&!ct(),paint:(e,t)=>gt(()=>new Worker(new URL("/hsl-3d/assets/stop-label.worker-DIrQJh78.js",import.meta.url),{type:"module"}),e,[],t)}),Dt=ce.cancel;function Gt(e){const t=q.findIndex(n=>{var a;return((a=n==null?void 0:n.shelter)==null?void 0:a.display)&&xt(n)===e});t<0||I!=null&&I.fresh.has(t)||(Re(t,q[t]),R.addLayerUpdate(t),R.needsUpdate=!0)}function Re(e,t){var s;const n=ce.get(t),a=e*g.pixels;n?g.restore(ie,a,n.layer,n.palette):R.image.data.set(Pt(Ie,t),e*g.bytes);const o=(s=yt.read(t))==null?void 0:s.lines;o&&At(ie.subarray(a,a+g.pixels),o)}const Ut=165,Ae=8;function Et(e,t,n){const{angle:a,shelter:o}=e,s=Math.cos(a),i=Math.sin(a);if(ge(J.pole(e),e,t,a,s,i,n),!o)return;const l=re.covers(o.x,o.z);l&&(le=!0),ge(J.shelter(o,l),o,t,a,s,i,n)}function ge(e,{x:t,z:n},a,o,s,i,l){const c=ke(t,n,s,i)+Me(t,n),r=Math.abs(Math.round(t*7+n*13))%15;for(const{batch:d,x:f,y,z:p,w:x,h:F,d:h,hex:u,kind:b,turn:w,fine:C}of e){if(C&&!l)continue;const m=W[d],S=m.count++,_=w?Math.cos(w-o):s,L=w?Math.sin(w-o):-i,k=m.instanceMatrix.array,$=S*16;k[$]=_*x,k[$+2]=-L*x,k[$+5]=F,k[$+8]=L*h,k[$+10]=_*h,k[$+12]=t+f*s-p*i,k[$+13]=c+y,k[$+14]=n+f*i+p*s;let A=be.get(u);A||(A=new we(u).convertLinearToSRGB(),be.set(u,A)),m.setColorAt(S,A),m.geometry.attributes.kind.setXY(S,b,b===v.poster?r:a)}}function qe(e){!le||ne||typeof Image>"u"||e>900&&te()||(ne=!0,lt("/stop-map.webp",!0,t=>{M.visible||V==null||V.initTexture(t),B.value=t,Fe.value=!0},4,te()?re.width/2:void 0))}function Ot(e,t,n,a){return!T.count||!W||M.visible?!1:(V=e,Pe(t,n,a,!0),B.value&&e.initTexture(B.value),e.initTexture(R),M)}function Pe(e,t,n,a=!1){if(!W)return;T.prepare(e,t),ce.prepare(e,t,n,a),et(e,t,n);const o=tt(n,ee,M.visible,55);if(M.visible!==o&&Se(!0),M.visible=o,ne||qe(n),!M.visible&&!a)return;const s=he===T.revision?Math.hypot(oe-e,me-t):1/0;if(!a&&st()&&s<245)return;if(I&&s<ue){if(ye(a?1/0:ve),I)return;xe(e,t,n);return}if(s<ue){Ce(E,e,t,n,q);return}oe=e,me=t,he=T.revision;const i=T.nearest(e,t).slice(0,D),l=new Set(i),c=new Set(q),r=new Map,d=i.filter(f=>!c.has(f));for(let f=0;f<D;f++)l.has(q[f])||r.set(f,d.pop());I={next:i,fresh:r,waiting:[...r.keys()].filter(f=>r.get(f))},ye(a?1/0:ve),I||xe(e,t,n)}function ye(e){const{next:t,fresh:n,waiting:a}=I,o=performance.now();for(;a.length;){const s=a.pop();if(Re(s,n.get(s)),a.length&&performance.now()-o>e)return}for(const[s,i]of n)q[s]=i,i&&(R.addLayerUpdate(s),R.needsUpdate=!0);E=t,I=void 0}function xe(e,t,n){var o;Ce(E,e,t,n,q);const a=[];for(const{angle:s,shelter:i}of E){if(!i)continue;const{x:l,z:c}=i,r=Math.cos(s),d=Math.sin(s),f=ke(l,c,r,d)+Me(l,c);for(const y of[-1,1])for(const p of H.panes)p.poster||a.push(nt(l+p.x*r-p.z*d,c+p.x*d+p.z*r,(p.side?r:-d)*y,(p.side?d:r)*y,p.width,f+H.bottom,f+H.top,p.density))}at(M,a),ae.clear();for(const s of M.children)s.count=0;le=!1;for(const s of E)Et(s,q.indexOf(s),Math.hypot(s.x-e,s.z-t)<Ut),(o=s.shelter)!=null&&o.bench&&ae.add(s.code);qe(n),Se(!0);for(const s of M.children)s.visible=s.count>0,s.count&&(s.userData.fit(pt(s,Ae)),Y(s.instanceMatrix,s.count),Y(s.instanceColor,s.count),Y(s.geometry.attributes.kind,s.count))}const Ht=Object.freeze(Object.defineProperty({__proto__:null,benchVisible:_t,cancelStopLabels:Dt,installStops:Tt,primeStops:Ot,refreshStopBoard:Gt,updateStops:Pe},Symbol.toStringTag,{value:"Module"}));export{Yt as a,v as f,Xt as p,Gt as r,Ht as s};
