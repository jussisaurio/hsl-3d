const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stop-furniture-Bsk07fFM.js","assets/index-C5yoStiM.js","assets/core-ChOuTcgi.js","assets/broad-list-uRrbIZsR.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-B_cxbPGx.js","assets/three-Bvh_oYfR.js","assets/carriage-materials-DwkqJ94K.js","assets/stream-prefix-T_fmCed_.js","assets/index-CXU-7X4V.css","assets/poster-art-DbMw-dpu.js","assets/departure-signs-CyGztqs9.js","assets/stop-reference-4g8QcdtJ.js","assets/boards-Dc7UhI2X.js","assets/glazing-Bel8la3g.js"])))=>i.map(i=>d[i]);
import{cr as Ee,ci as je,b4 as X,ct as Ve,b2 as Be,bR as Ze,m as Je,$ as Qe,cn as Ke,af as We,D as Xe,cp as Ye,C as ke}from"./core-ChOuTcgi.js";import{_ as Ce,cX as He,cY as et,cZ as te,c_ as tt,c$ as st,bk as N,d0 as nt,bi as at,d1 as ot,d2 as it,d3 as pe,m as rt,i as ct,ap as lt,cy as Ie,S as ft,d4 as ut}from"./index-C5yoStiM.js";import{aj as dt,d as he,I as pt,O as ht,R as se,b as vt,e as mt,f as bt,g as gt,V as Le,i as yt,G as xt}from"./kauppatori-B_cxbPGx.js";import{d as wt}from"./departure-signs-CyGztqs9.js";import{s as $t}from"./stop-reference-4g8QcdtJ.js";import{p as St,u as Re,b as Mt}from"./boards-Dc7UhI2X.js";import{u as Y}from"./broad-list-uRrbIZsR.js";import{b as kt,c as ne}from"./three-Bvh_oYfR.js";import{facade as Ct,setGlass as It}from"./glazing-Bel8la3g.js";function Lt({width:e,height:t,left:n,top:a,mapWidth:o,mapHeight:s,scale:i,centreX:r=0,centreZ:f=0,insetX:l,insetY:c}){if(![e,t,n,a,o,s,i,r,f,l,c].every(Number.isFinite)||i<=0||n<0||a<0||n+o>e||a+s>t||l<0||c<0||2*l>=o||2*c>=s)throw new RangeError("Invalid shelter poster");const u=dt(r-o/(2*i),f-s/(2*i),o/i,s/i),y=x=>n+u.u(x)*o,p=x=>a+u.v(x)*s;return Object.freeze({width:e,height:t,left:n,top:a,mapWidth:o,mapHeight:s,scale:i,frame:u,x:y,y:p,covers(x,F){return y(x)>n+l&&y(x)<n+o-l&&p(F)>a+c&&p(F)<a+s-c}})}const le=Lt({width:1024,height:1536,left:26,top:144,mapWidth:972,mapHeight:1280,scale:.4,insetX:18,insetY:20}),v=Object.freeze({frame:0,light:1,pole:2,departure:3,rearGlass:4,contact:5,map:6,timetable:7,header:8,benchFloor:9,sideGlass:10,floor:11,poster:12,pool:13,wood:14}),{slab:H,bench:T}=Ce,ns=`
if((surface.x==${v.benchFloor}.||surface.x==${v.floor}.)&&N.y>.9){
vec2 q=(st-.5)*vec2(${H.length},-${H.depth});
float seam=abs(fract(q.x/${H.length/4}+.5)-.5);
float fine=1.-smoothstep(.007,.009+.6*fwidth(q.x),seam);
float grit=fract(52.982*fract(dot(floor(q*245.),vec2(.06711,.00584))))-.5;
float cover=0.,feet=1.;
if(surface.x==${v.benchFloor}.){
cover=exp(-max(0.,abs(q.x-${T.x})-${T.length/2-.06})*6.-abs(q.y-${T.supportZ})*3.);
          ${T.supports.map(e=>`
          feet=min(feet,length(max(abs(q-vec2(${e},${T.supportZ}))-vec2(${T.supportWidth/2},${T.supportDepth/2}),0.)));`).join("")}
}
base*=1.-.23*fine-.37*cover-.27*exp(-9.*feet)+grit*.17*(1.-smoothstep(.003,.012,fwidth(q.x)));
if(!daylight)base+=vec3(.40,.345,.255)*(1.-.75*cover)*(.85+.15*cos(q.x*1.5));
}`,G=le,as=`(uv*vec2(${G.width},${G.height})-vec2(${G.x(0)},${G.height-G.y(0)}))-world.xz*vec2(${G.scale},-${G.scale})`,Fe=700,Rt=15e3,ve=(e,t,n)=>e&&(t-e.x)**2+(n-e.z)**2<Fe**2;function Ft({registry:e,compact:t,available:n,idle:a,paint:o,host:s=globalThis,now:i=()=>performance.now()}){const r=new Map;let f,l,c=!1,u=0;function y(h){const d=r.get(h.code);if(d&&d.name===h.name&&d.mode===h.mode&&d.lines===h.lines)return d}function p(){var d;const h=f;h&&(f=void 0,h.ticket!==void 0&&((d=s.cancelIdleCallback)==null||d.call(s,h.ticket)),h.controller.abort())}function x(h,d,b,w){if(b>He||!e.count)return p();if(f&&!ve(f,h,d)&&p(),f||(l==null?void 0:l.revision)===e.revision&&ve(l,h,d)||!s.requestIdleCallback||!n()||i()<u)return;const C=t();if(c||(c=w||b<te),C&&!c||!a())return;const m=f={x:h,z:d,controller:new AbortController};m.ticket=s.requestIdleCallback(()=>F(m,C))}async function F(h,d){if(f===h){h.ticket=void 0;try{if(!a())return;const{x:b,z:w}=h,C=e.revision,m=!d&&b*b+w*w<900**2,M=m?et+te:2*Fe,P=m?0:b,R=m?0:w,k=d?128:448,S=tt(e.candidates(P,R,M),P,R,M).slice(0,k),_=S.filter(K=>!y(K));if(_.length){const{layers:K,palette:ze}=await o(_,h.controller.signal);if(f!==h||C!==e.revision)return;const de=new Map(K);if(_.some(j=>!de.has(j.code)))throw Error("Incomplete stop labels");for(const j of S){const{code:W,name:Ne,mode:De,lines:Oe}=j,Ue=y(j)??{name:Ne,mode:De,lines:Oe,layer:de.get(W),palette:ze};r.delete(W),r.set(W,Ue)}for(;r.size>k;)r.delete(r.keys().next().value)}l={x:b,z:w,revision:C}}catch{f===h&&(u=i()+Rt)}finally{f===h&&(f=void 0)}}}return{get:y,prepare:x,cancel:p}}function At({width:e,height:t,headerEnd:n,displayStart:a}){const o=e*t,s=Math.ceil(Math.log2(o));if(![e,t,n,a].every(Number.isSafeInteger)||!(s<32))throw new RangeError("Invalid stop card dimensions");const i=[0,n*e,a*e,o],r=i.length-1,f=2**s-1,l=2**(32-s),c=o*Uint32Array.BYTES_PER_ELEMENT;function u(d){if(d.byteLength!==c)throw new RangeError("Invalid stop card size");return new Uint32Array(d.buffer,d.byteOffset,o)}function y(){return new Uint32Array(r+o)}function p(d,b,w){const C=u(d);let m=r;for(let M=0;M<r;M++){const P=w[M]=C[i[M]];for(let R=i[M];R<i[M+1];R++){const k=C[R];if(k===P)continue;let S=b.get(k);if(S===void 0){if(S=b.size,S>=l)throw Error("Stop label palette overflow");b.set(k,S)}w[m++]=S<<s|R}}return w.slice(0,m)}function x(d,b,w,C){for(let m=0;m<r;m++)d.fill(w[m],b+i[m],b+i[m+1]);for(let m=r;m<w.length;m++){const M=w[m];d[b+(M&f)]=C[M>>>s]}}function F(d,b){return{firstRow:Math.ceil(d*t),endRow:Math.floor(b*t),origin:"vec2(0.02,"+(1-b).toFixed(6)+")",scale:"vec2(0.96,"+(b-d).toFixed(6)+")"}}const h=a/t;return{width:e,height:t,headerEnd:n,displayStart:a,pixels:o,bytes:c,words:u,scratch:y,pack:p,restore:x,plate:F(.02,h-.03),display:F(h+.05,.94)}}const g=At({width:128,height:128,headerEnd:21,displayStart:64}),{width:U,displayStart:ae}=g,me=5,q={A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[3,4,120,4,3],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[98,81,73,73,70],3:[34,65,73,73,54],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0],"-":[8,8,8,8],"(":[28,34,65],")":[65,34,28],"/":[32,16,8,4,2],".":[96,96],",":[64,32],"´":[2,1],":":[36,36],"?":[2,1,81,9,6]},V=3;for(const e of Object.values(q))for(let t=0;t<e.length;t++)e[t]<<=V;for(const[e,t,n]of[["Ä","A",[0,2,0,2,0]],["Ö","O",[0,2,0,2,0]],["Å","A",[0,2,5,2,0]],["É","E",[0,0,2,1,0]]])q[e]=q[t].map((a,o)=>a|n[o]);function _t(e){let t=-1;for(let n=0;n<e.length;n++)t+=(q[e[n]]??q["?"]).length+1;return t}function E(e,t,n,a){t=t.toUpperCase();const o=Math.min(a,(U-2*me)/_t(t));let s=0;for(let i=0;i<t.length;i++){const r=q[t[i]]??q["?"];for(let f=0;f<r.length;f++,s++){const l=Math.round(s*o),c=Math.max(1,Math.round((s+1)*o)-l);for(let u=r[f],y=(ae+n)*U+me+l;u;u>>=1,y+=U*a)if(u&1)for(let p=0;p<a;p++){const x=y+U*p;e[x]=4294967295,c>1&&(e[x+1]=4293783021),c>2&&(e[x+2]=4290624957)}}s++}}function qt(e){if(e.length<=17)return-1;const t=e.length/2,n=e.lastIndexOf(" ",t),a=e.indexOf(" ",t);return n<0||a>=0&&a-t<t-n?a:n}function Pt(e,t,n){E(e,t,6,2);const a=qt(n);a<0?E(e,n,24,3):(E(e,n.slice(0,a),21,2),E(e,n.slice(a+1),36,2))}function Tt(e,t){var i;e.fill(4278190080,ae*U);const{firstRow:n,endRow:a}=g.display,o=2,s=(a-n)/o;for(let r=0;r<Math.min(o,t.length);r++){const f=t[r].toUpperCase();let l=!1;for(const p of f)if((i=q[p])!=null&&i.some(x=>x&(1<<V)-1)){l=!0;break}const c=7+(l?V:0),u=Math.min(3,Math.floor((s-2)/c)),y=n+Math.floor(r*s+(s-c*u)/2);E(e,f,y-ae-(l?0:V*u),u)}}function Gt(e){return St(e).join(" ")}function zt(e,{mode:t,code:n,name:a,lines:o}){const{width:s,height:i,displayStart:r,headerEnd:f}=g;o=Gt(o),e.fillStyle="#faf9ed",e.fillRect(0,0,s,r),e.fillStyle=t==="tram"?"#007d59":"#007ac4",e.fillRect(0,0,s,f),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(n,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(a,5,36,117),e.font="bold 18px Arial",e.fillText(o,5,56,117),e.fillStyle="#000",e.fillRect(0,r,s,i-r);const l=e.getImageData(0,0,s,i).data,c=g.words(l);return Pt(c,a,o),l}const{glass:ee}=Ce,O=64,Z={value:null},Ae={value:!1};let oe=!1,fe=!1,B,D=[];const ie=new Set;function Nt(e){return($==null?void 0:$.visible)&&ie.has(e.code)}let be=-1;const A=new Array(O);let I;const ge=1.5;let re=1/0,ye=1/0,$,L,ce,_e,J,Q;const xe=new Map;function Dt({posterArtGLSL:e,floorGLSL:t,posterPinGLSL:n},a,o,s,i){const r=i!==void 0,f=new Ke(new Float32Array(s*2),2);o.setAttribute("kind",f);const l=new We({uniforms:{daylight:kt,...ct,...Mt,...bt,labels:{value:L},board:Z,printed:Ae},transparent:r,depthWrite:!r,side:Xe,forceSinglePass:!0,vertexShader:`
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
    ${vt}
    ${mt}
    ${rt}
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
}`}),c=new Ye(o,l,s);return c.name=a,c.setColorAt(0,new ke),c.count=0,c.visible=!1,r?c.renderOrder=i:c.layers.enable(1),lt(c),c.frustumCulled=!1,c.userData.fit=gt(c,Pe),$.add(c),c}function Ot(){const e=new Ze(new Uint8Array(O*g.bytes),g.width,g.height,O);return e.generateMipmaps=!0,e.minFilter=Je,e.magFilter=Qe,e.anisotropy=4,e}async function Ut(e){$=new Ee,$.visible=!1,e.add($);const t=document.createElement("canvas");t.width=g.width,t.height=g.height,_e=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),L=Ot(),ce=new Uint32Array(L.image.data.buffer);const n=await je(()=>import("./stop-furniture-Bsk07fFM.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])).catch(o=>{console.warn("Stop furniture unavailable",o)});if(!n)return;J=n.compileStopFurniture();const a=(o,s,i)=>Dt(n,"stop-"+o,s,O*J.capacity[o],i);Q={frame:a("frame",new Be),poles:a("poles",new Ve(.5,.5,1,10)),glass:a("glass",new X,he.stopGlass),signs:a("signs",new X),contacts:a("contacts",new X().rotateX(-Math.PI/2),he.stopShade)},Promise.all([pt("/islands.json").then(o=>o.json()),ht()]).then(async([o])=>{await st(e,o),re=1/0}).catch(o=>console.warn("Platform detail unavailable",o))}const ue=Ft({registry:N,compact:ne,available:()=>globalThis.OffscreenCanvas&&globalThis.Worker,idle:()=>!document.hidden&&!ut(),paint:(e,t)=>xt(()=>new Worker(new URL("/hsl-3d/assets/stop-label.worker-DIrQJh78.js",import.meta.url),{type:"module"}),e,[],t)}),Et=ue.cancel;function jt(e){const t=A.findIndex(n=>{var a;return((a=n==null?void 0:n.shelter)==null?void 0:a.display)&&$t(n)===e});t<0||I!=null&&I.fresh.has(t)||(qe(t,A[t]),L.addLayerUpdate(t),L.needsUpdate=!0)}function qe(e,t){var s;const n=ue.get(t),a=e*g.pixels;n?g.restore(ce,a,n.layer,n.palette):L.image.data.set(zt(_e,t),e*g.bytes);const o=(s=wt.read(t))==null?void 0:s.lines;o&&Tt(ce.subarray(a,a+g.pixels),o)}const Vt=165,Pe=8;function Bt(e,t,n){const{angle:a,shelter:o}=e,s=Math.cos(a),i=Math.sin(a);if(we(J.pole(e),e,t,a,s,i,n),!o)return;const r=le.covers(o.x,o.z);r&&(fe=!0),we(J.shelter(o,r),o,t,a,s,i,n)}function we(e,{x:t,z:n},a,o,s,i,r){const f=Le(t,n,s,i)+Ie(t,n),l=Math.abs(Math.round(t*7+n*13))%15;for(const{batch:c,x:u,y,z:p,w:x,h:F,d:h,hex:d,kind:b,turn:w,fine:C}of e){if(C&&!r)continue;const m=Q[c],M=m.count++,P=w?Math.cos(w-o):s,R=w?Math.sin(w-o):-i,k=m.instanceMatrix.array,S=M*16;k[S]=P*x,k[S+2]=-R*x,k[S+5]=F,k[S+8]=R*h,k[S+10]=P*h,k[S+12]=t+u*s-p*i,k[S+13]=f+y,k[S+14]=n+u*i+p*s;let _=xe.get(d);_||(_=new ke(d).convertLinearToSRGB(),xe.set(d,_)),m.setColorAt(M,_),m.geometry.attributes.kind.setXY(M,b,b===v.poster?l:a)}}function Te(e){!fe||oe||typeof Image>"u"||e>900&&ne()||(oe=!0,ft("/stop-map.webp",!0,t=>{$.visible||B==null||B.initTexture(t),Z.value=t,Ae.value=!0},4,ne()?le.width/2:void 0))}let $e=!1,z=!1;function Zt(e,t,n,a){return!N.count||!Q||z?!1:(B=e,Ge(t,n,a,{warm:!0}),Z.value&&e.initTexture(Z.value),e.initTexture(L),$)}function Ge(e,t,n,a){if(!Q)return;const o=!!(a!=null&&a.warm);if(N.prepare(e,t),ue.prepare(e,t,n,o),nt(e,t,n),z=at(n,te,z,55),!z&&$.visible&&($.visible=!1,se(!0)),oe||Te(n),!z&&!o){if(!a||!N.count)return;const{renderer:s,camera:i}=a;if(!I&&L.layerUpdates.size){s.initTexture(L);return}if(!$e&&i&&D.length&&!I){$e=ot(s,i,$.children);return}}Jt(e,t,n,o),z&&!$.visible&&!I&&($.visible=!0,se(!0))}function Jt(e,t,n,a){const o=be===N.revision?Math.hypot(re-e,ye-t):1/0,s=z&&!$.visible;if(!a&&!s&&D.length&&it()&&o<245)return;if(I&&o<pe){if(Se(a?1/0:ge),I)return;Me(e,t,n);return}if(o<pe){Re(D,e,t,n,A);return}re=e,ye=t,be=N.revision;const i=N.nearest(e,t).slice(0,O),r=new Set(i),f=new Set(A),l=new Map,c=i.filter(u=>!f.has(u));for(let u=0;u<O;u++)r.has(A[u])||l.set(u,c.pop());I={next:i,fresh:l,waiting:[...l.keys()].filter(u=>l.get(u))},Se(a?1/0:ge),I||Me(e,t,n)}function Se(e){const{next:t,fresh:n,waiting:a}=I,o=performance.now();for(;a.length;){const s=a.pop();if(qe(s,n.get(s)),A[s]=void 0,a.length&&performance.now()-o>e)return}for(const[s,i]of n)A[s]=i,i&&(L.addLayerUpdate(s),L.needsUpdate=!0);D=t,I=void 0}function Me(e,t,n){var o;Re(D,e,t,n,A);const a=[];for(const{angle:s,shelter:i}of D){if(!i)continue;const{x:r,z:f}=i,l=Math.cos(s),c=Math.sin(s),u=Le(r,f,l,c)+Ie(r,f);for(const y of[-1,1])for(const p of ee.panes)p.poster||a.push(Ct(r+p.x*l-p.z*c,f+p.x*c+p.z*l,(p.side?l:-c)*y,(p.side?c:l)*y,p.width,u+ee.bottom,u+ee.top,p.density))}It($,a),ie.clear();for(const s of $.children)s.count=0;fe=!1;for(const s of D)Bt(s,A.indexOf(s),Math.hypot(s.x-e,s.z-t)<Vt),(o=s.shelter)!=null&&o.bench&&ie.add(s.code);Te(n),se(!0);for(const s of $.children)s.visible=s.count>0,s.count&&(s.userData.fit(yt(s,Pe)),Y(s.instanceMatrix,s.count),Y(s.instanceColor,s.count),Y(s.geometry.attributes.kind,s.count))}const os=Object.freeze(Object.defineProperty({__proto__:null,benchVisible:Nt,cancelStopLabels:Et,installStops:Ut,primeStops:Zt,refreshStopBoard:jt,updateStops:Ge},Symbol.toStringTag,{value:"Module"}));export{ns as a,v as f,as as p,jt as r,os as s};
