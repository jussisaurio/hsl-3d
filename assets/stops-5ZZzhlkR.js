const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stop-furniture-DZyXox-u.js","assets/index-DOAbI_DR.js","assets/core-ChOuTcgi.js","assets/broad-list-C_Dn5mp3.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-DJK6V4Qk.js","assets/three-CDJVdr04.js","assets/carriage-materials-pilaA_pG.js","assets/index-CXU-7X4V.css","assets/poster-art-DbMw-dpu.js","assets/departure-signs-CyGztqs9.js","assets/stop-reference-4g8QcdtJ.js","assets/boards-BpxtCGTb.js","assets/glazing-DrFLBjHz.js"])))=>i.map(i=>d[i]);
import{cr as De,ci as Ue,b4 as X,ct as Ee,b2 as Oe,bR as je,m as Ve,$ as Be,cn as Je,af as Ze,D as Qe,cp as We,C as we}from"./core-ChOuTcgi.js";import{X as $e,cR as Xe,cS as Ke,cT as ee,cU as Ye,cV as He,bJ as G,cW as et,bk as tt,cX as st,cY as ue,cI as Me,m as nt,i as at,aj as ot,O as it,cZ as rt}from"./index-DOAbI_DR.js";import{af as ct,F as lt,N as ft,Q as Se,T as ke,g as ut,b as pt,d as dt,e as ht,f as vt,G as mt}from"./kauppatori-DJK6V4Qk.js";import{d as bt}from"./departure-signs-CyGztqs9.js";import{s as gt}from"./stop-reference-4g8QcdtJ.js";import{p as yt,u as Ce,b as xt}from"./boards-BpxtCGTb.js";import{u as K}from"./broad-list-C_Dn5mp3.js";import{b as wt,c as te}from"./three-CDJVdr04.js";import{facade as $t,setGlass as Mt}from"./glazing-DrFLBjHz.js";function St({width:e,height:t,left:n,top:a,mapWidth:o,mapHeight:s,scale:i,centreX:c=0,centreZ:l=0,insetX:r,insetY:p}){if(![e,t,n,a,o,s,i,c,l,r,p].every(Number.isFinite)||i<=0||n<0||a<0||n+o>e||a+s>t||r<0||p<0||2*r>=o||2*p>=s)throw new RangeError("Invalid shelter poster");const f=ct(c-o/(2*i),l-s/(2*i),o/i,s/i),y=x=>n+f.u(x)*o,d=x=>a+f.v(x)*s;return Object.freeze({width:e,height:t,left:n,top:a,mapWidth:o,mapHeight:s,scale:i,frame:f,x:y,y:d,covers(x,F){return y(x)>n+r&&y(x)<n+o-r&&d(F)>a+p&&d(F)<a+s-p}})}const re=St({width:1024,height:1536,left:26,top:144,mapWidth:972,mapHeight:1280,scale:.4,insetX:18,insetY:20}),v=Object.freeze({frame:0,light:1,pole:2,departure:3,rearGlass:4,contact:5,map:6,timetable:7,header:8,benchFloor:9,sideGlass:10,floor:11,poster:12,pool:13,wood:14}),{slab:Y,bench:N}=$e,Yt=`
if((surface.x==${v.benchFloor}.||surface.x==${v.floor}.)&&N.y>.9){
vec2 q=(st-.5)*vec2(${Y.length},-${Y.depth});
float seam=abs(fract(q.x/${Y.length/4}+.5)-.5);
float fine=1.-smoothstep(.007,.009+.6*fwidth(q.x),seam);
float grit=fract(52.982*fract(dot(floor(q*245.),vec2(.06711,.00584))))-.5;
float cover=0.,feet=1.;
if(surface.x==${v.benchFloor}.){
cover=exp(-max(0.,abs(q.x-${N.x})-${N.length/2-.06})*6.-abs(q.y-${N.supportZ})*3.);
          ${N.supports.map(e=>`
          feet=min(feet,length(max(abs(q-vec2(${e},${N.supportZ}))-vec2(${N.supportWidth/2},${N.supportDepth/2}),0.)));`).join("")}
}
base*=1.-.23*fine-.37*cover-.27*exp(-9.*feet)+grit*.17*(1.-smoothstep(.003,.012,fwidth(q.x)));
if(!daylight)base+=vec3(.40,.345,.255)*(1.-.75*cover)*(.85+.15*cos(q.x*1.5));
}`,T=re,Ht=`(uv*vec2(${T.width},${T.height})-vec2(${T.x(0)},${T.height-T.y(0)}))-world.xz*vec2(${T.scale},-${T.scale})`,Ie=700,kt=15e3,pe=(e,t,n)=>e&&(t-e.x)**2+(n-e.z)**2<Ie**2;function Ct({registry:e,compact:t,available:n,idle:a,paint:o,host:s=globalThis,now:i=()=>performance.now()}){const c=new Map;let l,r,p=!1,f=0;function y(h){const u=c.get(h.code);if(u&&u.name===h.name&&u.mode===h.mode&&u.lines===h.lines)return u}function d(){var u;const h=l;h&&(l=void 0,h.ticket!==void 0&&((u=s.cancelIdleCallback)==null||u.call(s,h.ticket)),h.controller.abort())}function x(h,u,b,w){if(b>Xe||!e.count)return d();if(l&&!pe(l,h,u)&&d(),l||(r==null?void 0:r.revision)===e.revision&&pe(r,h,u)||!s.requestIdleCallback||!n()||i()<f)return;const C=t();if(p||(p=w||b<ee),C&&!p||!a())return;const m=l={x:h,z:u,controller:new AbortController};m.ticket=s.requestIdleCallback(()=>F(m,C))}async function F(h,u){if(l===h){h.ticket=void 0;try{if(!a())return;const{x:b,z:w}=h,C=e.revision,m=!u&&b*b+w*w<900**2,S=m?Ke+ee:2*Ie,P=m?0:b,I=m?0:w,k=u?128:448,$=Ye(e.candidates(P,I,S),P,I,S).slice(0,k),A=$.filter(Q=>!y(Q));if(A.length){const{layers:Q,palette:Pe}=await o(A,h.controller.signal);if(l!==h||C!==e.revision)return;const fe=new Map(Q);if(A.some(O=>!fe.has(O.code)))throw Error("Incomplete stop labels");for(const O of $){const{code:W,name:Ne,mode:Te,lines:Ge}=O,ze=y(O)??{name:Ne,mode:Te,lines:Ge,layer:fe.get(W),palette:Pe};c.delete(W),c.set(W,ze)}for(;c.size>k;)c.delete(c.keys().next().value)}r={x:b,z:w,revision:C}}catch{l===h&&(f=i()+kt)}finally{l===h&&(l=void 0)}}}return{get:y,prepare:x,cancel:d}}function It({width:e,height:t,headerEnd:n,displayStart:a}){const o=e*t,s=Math.ceil(Math.log2(o));if(![e,t,n,a].every(Number.isSafeInteger)||!(s<32))throw new RangeError("Invalid stop card dimensions");const i=[0,n*e,a*e,o],c=i.length-1,l=2**s-1,r=2**(32-s),p=o*Uint32Array.BYTES_PER_ELEMENT;function f(u){if(u.byteLength!==p)throw new RangeError("Invalid stop card size");return new Uint32Array(u.buffer,u.byteOffset,o)}function y(){return new Uint32Array(c+o)}function d(u,b,w){const C=f(u);let m=c;for(let S=0;S<c;S++){const P=w[S]=C[i[S]];for(let I=i[S];I<i[S+1];I++){const k=C[I];if(k===P)continue;let $=b.get(k);if($===void 0){if($=b.size,$>=r)throw Error("Stop label palette overflow");b.set(k,$)}w[m++]=$<<s|I}}return w.slice(0,m)}function x(u,b,w,C){for(let m=0;m<c;m++)u.fill(w[m],b+i[m],b+i[m+1]);for(let m=c;m<w.length;m++){const S=w[m];u[b+(S&l)]=C[S>>>s]}}function F(u,b){return{firstRow:Math.ceil(u*t),endRow:Math.floor(b*t),origin:"vec2(0.02,"+(1-b).toFixed(6)+")",scale:"vec2(0.96,"+(b-u).toFixed(6)+")"}}const h=a/t;return{width:e,height:t,headerEnd:n,displayStart:a,pixels:o,bytes:p,words:f,scratch:y,pack:d,restore:x,plate:F(.02,h-.03),display:F(h+.05,.94)}}const g=It({width:128,height:128,headerEnd:21,displayStart:64}),{width:D,displayStart:se}=g,de=5,q={A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[3,4,120,4,3],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[98,81,73,73,70],3:[34,65,73,73,54],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0],"-":[8,8,8,8],"(":[28,34,65],")":[65,34,28],"/":[32,16,8,4,2],".":[96,96],",":[64,32],"´":[2,1],":":[36,36],"?":[2,1,81,9,6]},j=3;for(const e of Object.values(q))for(let t=0;t<e.length;t++)e[t]<<=j;for(const[e,t,n]of[["Ä","A",[0,2,0,2,0]],["Ö","O",[0,2,0,2,0]],["Å","A",[0,2,5,2,0]],["É","E",[0,0,2,1,0]]])q[e]=q[t].map((a,o)=>a|n[o]);function Ft(e){let t=-1;for(let n=0;n<e.length;n++)t+=(q[e[n]]??q["?"]).length+1;return t}function U(e,t,n,a){t=t.toUpperCase();const o=Math.min(a,(D-2*de)/Ft(t));let s=0;for(let i=0;i<t.length;i++){const c=q[t[i]]??q["?"];for(let l=0;l<c.length;l++,s++){const r=Math.round(s*o),p=Math.max(1,Math.round((s+1)*o)-r);for(let f=c[l],y=(se+n)*D+de+r;f;f>>=1,y+=D*a)if(f&1)for(let d=0;d<a;d++){const x=y+D*d;e[x]=4294967295,p>1&&(e[x+1]=4293783021),p>2&&(e[x+2]=4290624957)}}s++}}function Lt(e){if(e.length<=17)return-1;const t=e.length/2,n=e.lastIndexOf(" ",t),a=e.indexOf(" ",t);return n<0||a>=0&&a-t<t-n?a:n}function Rt(e,t,n){U(e,t,6,2);const a=Lt(n);a<0?U(e,n,24,3):(U(e,n.slice(0,a),21,2),U(e,n.slice(a+1),36,2))}function At(e,t){var i;e.fill(4278190080,se*D);const{firstRow:n,endRow:a}=g.display,o=2,s=(a-n)/o;for(let c=0;c<Math.min(o,t.length);c++){const l=t[c].toUpperCase();let r=!1;for(const d of l)if((i=q[d])!=null&&i.some(x=>x&(1<<j)-1)){r=!0;break}const p=7+(r?j:0),f=Math.min(3,Math.floor((s-2)/p)),y=n+Math.floor(c*s+(s-p*f)/2);U(e,l,y-se-(r?0:j*f),f)}}function _t(e){return yt(e).join(" ")}function qt(e,{mode:t,code:n,name:a,lines:o}){const{width:s,height:i,displayStart:c,headerEnd:l}=g;o=_t(o),e.fillStyle="#faf9ed",e.fillRect(0,0,s,c),e.fillStyle=t==="tram"?"#007d59":"#007ac4",e.fillRect(0,0,s,l),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(n,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(a,5,36,117),e.font="bold 18px Arial",e.fillText(o,5,56,117),e.fillStyle="#000",e.fillRect(0,c,s,i-c);const r=e.getImageData(0,0,s,i).data,p=g.words(r);return Rt(p,a,o),r}const{glass:H}=$e,z=64,B={value:null},Fe={value:!1};let ne=!1,ce=!1,V,E=[];const ae=new Set;function Pt(e){return(M==null?void 0:M.visible)&&ae.has(e.code)}let he=-1;const _=new Array(z);let L;const ve=1.5;let oe=1/0,me=1/0,M,R,ie,Le,J,Z;const be=new Map;function Nt({posterArtGLSL:e,floorGLSL:t,posterPinGLSL:n},a,o,s,i){const c=new Je(new Float32Array(s*2),2);o.setAttribute("kind",c);const l=new Ze({uniforms:{daylight:wt,...at,...xt,...ht,labels:{value:R},board:B,printed:Fe},transparent:i,depthWrite:!i,side:Qe,forceSinglePass:!0,vertexShader:`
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
    ${pt}
    ${dt}
    ${nt}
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
}`}),r=new We(o,l,s);return r.name=a,r.setColorAt(0,new we),r.count=0,r.visible=!1,i||r.layers.enable(1),ot(r),r.frustumCulled=!1,r.userData.fit=vt(r,Ae),M.add(r),r}function Tt(){const e=new je(new Uint8Array(z*g.bytes),g.width,g.height,z);return e.generateMipmaps=!0,e.minFilter=Ve,e.magFilter=Be,e.anisotropy=4,e}async function Gt(e){M=new De,M.visible=!1,e.add(M);const t=document.createElement("canvas");t.width=g.width,t.height=g.height,Le=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),R=Tt(),ie=new Uint32Array(R.image.data.buffer);const n=await Ue(()=>import("./stop-furniture-DZyXox-u.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])).catch(o=>{console.warn("Stop furniture unavailable",o)});if(!n)return;J=n.compileStopFurniture();const a=(o,s,i=!1)=>Nt(n,"stop-"+o,s,z*J.capacity[o],i);Z={frame:a("frame",new Oe),poles:a("poles",new Ee(.5,.5,1,10)),glass:a("glass",new X,!0),signs:a("signs",new X),contacts:a("contacts",new X().rotateX(-Math.PI/2),!0)},Promise.all([lt("/islands.json").then(o=>o.json()),ft()]).then(async([o])=>{await He(e,o),oe=1/0}).catch(o=>console.warn("Platform detail unavailable",o))}const le=Ct({registry:G,compact:te,available:()=>globalThis.OffscreenCanvas&&globalThis.Worker,idle:()=>!document.hidden&&!rt(),paint:(e,t)=>mt(()=>new Worker(new URL("/hsl-3d/assets/stop-label.worker-DIrQJh78.js",import.meta.url),{type:"module"}),e,[],t)}),zt=le.cancel;function Dt(e){const t=_.findIndex(n=>{var a;return((a=n==null?void 0:n.shelter)==null?void 0:a.display)&&gt(n)===e});t<0||L!=null&&L.fresh.has(t)||(Re(t,_[t]),R.addLayerUpdate(t),R.needsUpdate=!0)}function Re(e,t){var s;const n=le.get(t),a=e*g.pixels;n?g.restore(ie,a,n.layer,n.palette):R.image.data.set(qt(Le,t),e*g.bytes);const o=(s=bt.read(t))==null?void 0:s.lines;o&&At(ie.subarray(a,a+g.pixels),o)}const Ut=165,Ae=8;function Et(e,t,n){const{angle:a,shelter:o}=e,s=Math.cos(a),i=Math.sin(a);if(ge(J.pole(e),e,t,a,s,i,n),!o)return;const c=re.covers(o.x,o.z);c&&(ce=!0),ge(J.shelter(o,c),o,t,a,s,i,n)}function ge(e,{x:t,z:n},a,o,s,i,c){const l=ke(t,n,s,i)+Me(t,n),r=Math.abs(Math.round(t*7+n*13))%15;for(const{batch:p,x:f,y,z:d,w:x,h:F,d:h,hex:u,kind:b,turn:w,fine:C}of e){if(C&&!c)continue;const m=Z[p],S=m.count++,P=w?Math.cos(w-o):s,I=w?Math.sin(w-o):-i,k=m.instanceMatrix.array,$=S*16;k[$]=P*x,k[$+2]=-I*x,k[$+5]=F,k[$+8]=I*h,k[$+10]=P*h,k[$+12]=t+f*s-d*i,k[$+13]=l+y,k[$+14]=n+f*i+d*s;let A=be.get(u);A||(A=new we(u).convertLinearToSRGB(),be.set(u,A)),m.setColorAt(S,A),m.geometry.attributes.kind.setXY(S,b,b===v.poster?r:a)}}function _e(e){!ce||ne||typeof Image>"u"||e>900&&te()||(ne=!0,it("/stop-map.webp",!0,t=>{M.visible||V==null||V.initTexture(t),B.value=t,Fe.value=!0},4,te()?re.width/2:void 0))}function Ot(e,t,n,a){return!G.count||!Z||M.visible?!1:(V=e,qe(t,n,a,!0),B.value&&e.initTexture(B.value),e.initTexture(R),M)}function qe(e,t,n,a=!1){if(!Z)return;G.prepare(e,t),le.prepare(e,t,n,a),et(e,t,n);const o=tt(n,ee,M.visible,55);if(M.visible!==o&&Se(!0),M.visible=o,ne||_e(n),!M.visible&&!a)return;const s=he===G.revision?Math.hypot(oe-e,me-t):1/0;if(!a&&st()&&s<245)return;if(L&&s<ue){if(ye(a?1/0:ve),L)return;xe(e,t,n);return}if(s<ue){Ce(E,e,t,n,_);return}oe=e,me=t,he=G.revision;const i=G.nearest(e,t).slice(0,z),c=new Set(i),l=new Set(_),r=new Map,p=i.filter(f=>!l.has(f));for(let f=0;f<z;f++)c.has(_[f])||r.set(f,p.pop());L={next:i,fresh:r,waiting:[...r.keys()].filter(f=>r.get(f))},ye(a?1/0:ve),L||xe(e,t,n)}function ye(e){const{next:t,fresh:n,waiting:a}=L,o=performance.now();for(;a.length;){const s=a.pop();if(Re(s,n.get(s)),a.length&&performance.now()-o>e)return}for(const[s,i]of n)_[s]=i,i&&(R.addLayerUpdate(s),R.needsUpdate=!0);E=t,L=void 0}function xe(e,t,n){var o;Ce(E,e,t,n,_);const a=[];for(const{angle:s,shelter:i}of E){if(!i)continue;const{x:c,z:l}=i,r=Math.cos(s),p=Math.sin(s),f=ke(c,l,r,p)+Me(c,l);for(const y of[-1,1])for(const d of H.panes)d.poster||a.push($t(c+d.x*r-d.z*p,l+d.x*p+d.z*r,(d.side?r:-p)*y,(d.side?p:r)*y,d.width,f+H.bottom,f+H.top,d.density))}Mt(M,a),ae.clear();for(const s of M.children)s.count=0;ce=!1;for(const s of E)Et(s,_.indexOf(s),Math.hypot(s.x-e,s.z-t)<Ut),(o=s.shelter)!=null&&o.bench&&ae.add(s.code);_e(n),Se(!0);for(const s of M.children)s.visible=s.count>0,s.count&&(s.userData.fit(ut(s,Ae)),K(s.instanceMatrix,s.count),K(s.instanceColor,s.count),K(s.geometry.attributes.kind,s.count))}const es=Object.freeze(Object.defineProperty({__proto__:null,benchVisible:Pt,cancelStopLabels:zt,installStops:Gt,primeStops:Ot,refreshStopBoard:Dt,updateStops:qe},Symbol.toStringTag,{value:"Module"}));export{Yt as a,v as f,Ht as p,Dt as r,es as s};
