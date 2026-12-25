const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stop-furniture-DzLBdPim.js","assets/index-CbhdJavN.js","assets/three-D27np0W2.js","assets/core-DPoXBQoV.js","assets/fleet-buffers-B-eanUoG.js","assets/coach-BiUMDt1y.js","assets/vehicle-datum-DvWVyh1k.js","assets/kauppatori-CsaEIkZe.js","assets/road-car-BxvHQ4fO.js","assets/carriage-materials-CEh-HBKL.js","assets/index-B5sukK0b.css","assets/poster-art-DbMw-dpu.js","assets/departure-signs-CyGztqs9.js","assets/stop-reference-4g8QcdtJ.js","assets/boards-BUdZw7P8.js"])))=>i.map(i=>d[i]);
import{_ as Pe,q as be,b as Ne}from"./three-D27np0W2.js";import{P as ge,cq as ze,cr as Ge,cs as H,ct as Te,cu as Ee,bs as T,cv as Ue,aQ as De,cw as Oe,cx as je,cj as ye,W as Ve,V as Be,i as Qe,S as Je,Q as Ze,aP as Ke,cy as We}from"./index-CbhdJavN.js";import{a0 as Xe,b as Ye,l as He,i as le,o as xe,e as et,f as tt,k as st,w as at}from"./kauppatori-CsaEIkZe.js";import{d as nt}from"./departure-signs-CyGztqs9.js";import{s as ot}from"./stop-reference-4g8QcdtJ.js";import{p as it,u as ce,b as rt}from"./boards-BUdZw7P8.js";import{u as K}from"./fleet-buffers-B-eanUoG.js";import{bN as lt,L as ct,K as ft,ck as ut,b0 as W,cq as dt,a_ as pt,cm as vt,a8 as ht,D as mt,cl as bt,C as we}from"./core-DPoXBQoV.js";function gt({width:e,height:t,left:s,top:a,mapWidth:i,mapHeight:n,scale:r,centreX:l=0,centreZ:d=0,insetX:c,insetY:m}){if(![e,t,s,a,i,n,r,l,d,c,m].every(Number.isFinite)||r<=0||s<0||a<0||s+i>e||a+n>t||c<0||m<0||2*c>=i||2*m>=n)throw new RangeError("Invalid shelter poster");const o=Xe(l-i/(2*r),d-n/(2*r),i/r,n/r),w=g=>s+o.u(g)*i,y=g=>a+o.v(g)*n;return Object.freeze({width:e,height:t,left:s,top:a,mapWidth:i,mapHeight:n,scale:r,frame:o,x:w,y,covers(g,k){return w(g)>s+c&&w(g)<s+i-c&&y(k)>a+m&&y(k)<a+n-m}})}const $e=gt({width:1024,height:1536,left:26,top:144,mapWidth:972,mapHeight:1280,scale:.4,insetX:18,insetY:20}),h=Object.freeze({frame:0,light:1,pole:2,departure:3,rearGlass:4,contact:5,map:6,timetable:7,header:8,benchFloor:9,sideGlass:10,floor:11,poster:12,pool:13,wood:14}),{slab:X,bench:P}=ge,Vt=`
if((surface.x==${h.benchFloor}.||surface.x==${h.floor}.)&&N.y>.9){
vec2 q=(st-.5)*vec2(${X.length},-${X.depth});
float seam=abs(fract(q.x/${X.length/4}+.5)-.5);
float fine=1.-smoothstep(.007,.009+.6*fwidth(q.x),seam);
float grit=fract(52.982*fract(dot(floor(q*245.),vec2(.06711,.00584))))-.5;
float cover=0.,feet=1.;
if(surface.x==${h.benchFloor}.){
cover=exp(-max(0.,abs(q.x-${P.x})-${P.length/2-.06})*6.-abs(q.y-${P.supportZ})*3.);
          ${P.supports.map(e=>`
          feet=min(feet,length(max(abs(q-vec2(${e},${P.supportZ}))-vec2(${P.supportWidth/2},${P.supportDepth/2}),0.)));`).join("")}
}
base*=1.-.23*fine-.37*cover-.27*exp(-9.*feet)+grit*.17*(1.-smoothstep(.003,.012,fwidth(q.x)));
if(!daylight)base+=vec3(.40,.345,.255)*(1.-.75*cover)*(.85+.15*cos(q.x*1.5));
}`,N=$e,Bt=`(uv*vec2(${N.width},${N.height})-vec2(${N.x(0)},${N.height-N.y(0)}))-world.xz*vec2(${N.scale},-${N.scale})`,Me=700,yt=15e3,fe=(e,t,s)=>e&&(t-e.x)**2+(s-e.z)**2<Me**2;function xt({registry:e,compact:t,available:s,idle:a,paint:i,host:n=globalThis,now:r=()=>performance.now()}){const l=new Map;let d,c,m=!1,o=0;function w(u){const f=l.get(u.code);if(f&&f.name===u.name&&f.mode===u.mode&&f.lines===u.lines)return f}function y(){var f;const u=d;u&&(d=void 0,u.ticket!==void 0&&((f=n.cancelIdleCallback)==null||f.call(n,u.ticket)),u.controller.abort())}function g(u,f,v,p){if(v>ze||!e.count)return y();if(d&&!fe(d,u,f)&&y(),d||(c==null?void 0:c.revision)===e.revision&&fe(c,u,f)||!n.requestIdleCallback||!s()||r()<o)return;const F=t();if(m||(m=p||v<H),F&&!m||!a())return;const b=d={x:u,z:f,controller:new AbortController};b.ticket=n.requestIdleCallback(()=>k(b,F))}async function k(u,f){if(d===u){u.ticket=void 0;try{if(!a())return;const{x:v,z:p}=u,F=e.revision,b=!f&&v*v+p*p<900**2,S=b?Ge+H:2*Me,_=b?0:v,I=b?0:p,L=f?128:448,$=Te(e.candidates(_,I,S),_,I,S).slice(0,L),R=$.filter(J=>!w(J));if(R.length){const{layers:J,palette:Ce}=await i(R,u.controller.signal);if(d!==u||F!==e.revision)return;const re=new Map(J);if(R.some(D=>!re.has(D.code)))throw Error("Incomplete stop labels");for(const D of $){const{code:Z,name:Re,mode:Ae,lines:qe}=D,_e=w(D)??{name:Re,mode:Ae,lines:qe,layer:re.get(Z),palette:Ce};l.delete(Z),l.set(Z,_e)}for(;l.size>L;)l.delete(l.keys().next().value)}c={x:v,z:p,revision:F}}catch{d===u&&(o=r()+yt)}finally{d===u&&(d=void 0)}}}return{get:w,prepare:g,cancel:y}}function wt({width:e,height:t,headerEnd:s,displayStart:a}){const i=e*t,n=Math.ceil(Math.log2(i));if(![e,t,s,a].every(Number.isSafeInteger)||!(n<32))throw new RangeError("Invalid stop card dimensions");const r=[0,s*e,a*e,i],l=r.length-1,d=2**n-1,c=2**(32-n),m=i*Uint32Array.BYTES_PER_ELEMENT;function o(f){if(f.byteLength!==m)throw new RangeError("Invalid stop card size");return new Uint32Array(f.buffer,f.byteOffset,i)}function w(){return new Uint32Array(l+i)}function y(f,v,p){const F=o(f);let b=l;for(let S=0;S<l;S++){const _=p[S]=F[r[S]];for(let I=r[S];I<r[S+1];I++){const L=F[I];if(L===_)continue;let $=v.get(L);if($===void 0){if($=v.size,$>=c)throw Error("Stop label palette overflow");v.set(L,$)}p[b++]=$<<n|I}}return p.slice(0,b)}function g(f,v,p,F){for(let b=0;b<l;b++)f.fill(p[b],v+r[b],v+r[b+1]);for(let b=l;b<p.length;b++){const S=p[b];f[v+(S&d)]=F[S>>>n]}}function k(f,v){return{firstRow:Math.ceil(f*t),endRow:Math.floor(v*t),origin:"vec2(0.02,"+(1-v).toFixed(6)+")",scale:"vec2(0.96,"+(v-f).toFixed(6)+")"}}const u=a/t;return{width:e,height:t,headerEnd:s,displayStart:a,pixels:i,bytes:m,words:o,scratch:w,pack:y,restore:g,plate:k(.02,u-.03),display:k(u+.05,.94)}}const x=wt({width:128,height:128,headerEnd:21,displayStart:64}),{width:E,displayStart:ee}=x,ue=5,A={A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[3,4,120,4,3],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[98,81,73,73,70],3:[34,65,73,73,54],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0],"-":[8,8,8,8],"(":[28,34,65],")":[65,34,28],"/":[32,16,8,4,2],".":[96,96],",":[64,32],"´":[2,1],":":[36,36],"?":[2,1,81,9,6]},O=3;for(const e of Object.values(A))for(let t=0;t<e.length;t++)e[t]<<=O;for(const[e,t,s]of[["Ä","A",[0,2,0,2,0]],["Ö","O",[0,2,0,2,0]],["Å","A",[0,2,5,2,0]],["É","E",[0,0,2,1,0]]])A[e]=A[t].map((a,i)=>a|s[i]);function $t(e){let t=-1;for(let s=0;s<e.length;s++)t+=(A[e[s]]??A["?"]).length+1;return t}function U(e,t,s,a){t=t.toUpperCase();const i=Math.min(a,(E-2*ue)/$t(t));let n=0;for(let r=0;r<t.length;r++){const l=A[t[r]]??A["?"];for(let d=0;d<l.length;d++,n++){const c=Math.round(n*i),m=Math.max(1,Math.round((n+1)*i)-c);for(let o=l[d],w=(ee+s)*E+ue+c;o;o>>=1,w+=E*a)if(o&1)for(let y=0;y<a;y++){const g=w+E*y;e[g]=4294967295,m>1&&(e[g+1]=4293783021),m>2&&(e[g+2]=4290624957)}}n++}}function Mt(e){if(e.length<=17)return-1;const t=e.length/2,s=e.lastIndexOf(" ",t),a=e.indexOf(" ",t);return s<0||a>=0&&a-t<t-s?a:s}function St(e,t,s){U(e,t,6,2);const a=Mt(s);a<0?U(e,s,24,3):(U(e,s.slice(0,a),21,2),U(e,s.slice(a+1),36,2))}function kt(e,t){var r;e.fill(4278190080,ee*E);const{firstRow:s,endRow:a}=x.display,i=2,n=(a-s)/i;for(let l=0;l<Math.min(i,t.length);l++){const d=t[l].toUpperCase();let c=!1;for(const y of d)if((r=A[y])!=null&&r.some(g=>g&(1<<O)-1)){c=!0;break}const m=7+(c?O:0),o=Math.min(3,Math.floor((n-2)/m)),w=s+Math.floor(l*n+(n-m*o)/2);U(e,d,w-ee-(c?0:O*o),o)}}function Lt(e){return it(e).join(" ")}function Ft(e,{mode:t,code:s,name:a,lines:i}){const{width:n,height:r,displayStart:l,headerEnd:d}=x;i=Lt(i),e.fillStyle="#faf9ed",e.fillRect(0,0,n,l),e.fillStyle=t==="tram"?"#007d59":"#007ac4",e.fillRect(0,0,n,d),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(s,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(a,5,36,117),e.font="bold 18px Arial",e.fillText(i,5,56,117),e.fillStyle="#000",e.fillRect(0,l,n,r-l);const c=e.getImageData(0,0,n,r).data,m=x.words(c);return St(m,a,i),c}const{glass:Y}=ge,G=64,V={value:null},Se={value:!1};let te=!1,oe=!1,j,z=[];const se=new Set;function It(e){return(M==null?void 0:M.visible)&&se.has(e.code)}let de=-1;const C=new Array(G);let ae=1/0,pe=1/0,M,q,ne,ke,B,Q;const ve=new Map;function Ct({posterArtGLSL:e,floorGLSL:t,posterPinGLSL:s},a,i,n,r){const l=new vt(new Float32Array(n*2),2);i.setAttribute("kind",l);const d=new ht({uniforms:{daylight:Ne,...Ze,...rt,...st,labels:{value:q},board:V,printed:Se},transparent:r,depthWrite:!r,side:mt,forceSinglePass:!0,vertexShader:`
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


float pull=kind.x==${h.pool}.?.4:kind.x==${h.floor}.||kind.x==${h.benchFloor}.?.16:kind.x==${h.contact}.?.18:0.;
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
    ${et}
    ${tt}
    ${Je}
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
if(surface.x==${h.light}.)base=tint*(daylight?.93:1.75);
if(surface.x==${h.wood}.){
float grain=sin(st.x*39.+5.*sin(st.y*7.+st.x*3.))*sin(st.y*41.);
base*=.95+.07*grain*(1.-smoothstep(.2,1.,fwidth(st.y*41.)));
}
if(surface.x==${h.poster}.){
vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);

vec2 q=uv-.5;
float lit=1.-.55*dot(q,q);
vec3 room=reflect(-view,N);
base=posterArt(uv,surface.y)*lit*(daylight?vec3(.90,.92,.94)+.10*sun:vec3(1.26,1.20,1.08));
base+=daylight?.10*horizonColor(room)*pow(1.-abs(dot(N,view)),2.):vec3(0.);
base+=.10*glint;
}
if(surface.x==${h.pole}.||surface.x==${h.departure}.){
vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);
vec2 custom=surface.x==${h.pole}.?${x.plate.origin}+uv*${x.plate.scale}:${x.display.origin}+uv*${x.display.scale};
base=texture(labels,vec3(custom.x,1.-custom.y,surface.y)).rgb;
if(surface.x==${h.departure}.){

vec2 dots=custom*${x.width}.;
float seen=1.-smoothstep(.25,.6,fwidth(dots.y));
float diode=1.-smoothstep(.22,.52,length(fract(dots)-.5));
float lit=base.r*mix(1.,.35+1.25*diode,seen);
base=vec3(.022,.024,.026)+vec3(.045,.028,.008)*diode*seen
+vec3(1.55,.80,.09)*lit*(daylight?1.:1.35)
+(daylight?.05:.02)*horizonColor(reflect(-view,N));
}
else if(!daylight)base*=.84;
}
if(surface.x==${h.timetable}.||surface.x==${h.header}.){
vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
bool strip=surface.x==${h.header}.;
vec2 custom=${x.plate.origin}+vec2(uv.x,strip?uv.y:clamp(uv.y*3.-2.,0.,1.))*${x.plate.scale};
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
if(surface.x==${h.rearGlass}.||surface.x==${h.sideGlass}.){
vec3 r=reflect(-view,N);
float edge=pow(1.-abs(dot(N,view)),3.);

vec2 motif=vec2((st.x-.5)*(surface.x==${h.sideGlass}.?15.:51.),(st.y-.32)*61.);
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
if(surface.x==${h.map}.){


vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
vec2 pin=${s};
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
if(surface.x==${h.contact}.){
vec2 q=abs(st*2.-1.);
alpha=(1.-smoothstep(.52,1.,max(q.x,q.y)))*.5;
base=vec3(.01,.022,.035);
}
if(surface.x==${h.pool}.){
vec2 q=(st*2.-1.)*vec2(1.,1.04);
float reach=1.-smoothstep(.1,1.,length(q));
alpha=daylight?0.:.30*reach*reach;
if(alpha<.004)discard;
base=vec3(1.,.80,.52);
}
#ifdef SNOW
if(alpha==1.&&surface.x==${h.frame}.)base=snowCap(base,eye);
#endif
gl_FragColor=vec4(airlight(eye,base),alpha);
}`}),c=new bt(i,d,n);return c.name=a,c.setColorAt(0,new we),c.count=0,c.visible=!1,r||c.layers.enable(1),Ke(c),c.frustumCulled=!1,M.add(c),c}function Le(e){const t=new lt(new Uint8Array(G*x.bytes),x.width,x.height,G);return t.generateMipmaps=!0,t.minFilter=ct,t.magFilter=ft,t.anisotropy=4,e==null||e.addEventListener("webglcontextrestored",()=>{for(let s=0;s<G;s++)t.addLayerUpdate(s);t.needsUpdate=!0}),t}async function Rt(e){var i;M=new ut,M.visible=!1,e.add(M);const t=document.createElement("canvas");t.width=x.width,t.height=x.height,ke=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),q=Le((i=document.getElementById)==null?void 0:i.call(document,"city")),ne=new Uint32Array(q.image.data.buffer);const s=await Pe(()=>import("./stop-furniture-DzLBdPim.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])).catch(n=>{console.warn("Stop furniture unavailable",n)});if(!s)return;B=s.compileStopFurniture();const a=(n,r,l=!1)=>Ct(s,"stop-"+n,r,G*B.capacity[n],l);Q={frame:a("frame",new pt),poles:a("poles",new dt(.5,.5,1,10)),glass:a("glass",new W,!0),signs:a("signs",new W),contacts:a("contacts",new W().rotateX(-Math.PI/2),!0)},Promise.all([Ye("/islands.json").then(n=>n.json()),He()]).then(async([n])=>{await Ee(e,n),ae=1/0}).catch(n=>console.warn("Platform detail unavailable",n))}const ie=xt({registry:T,compact:be,available:()=>globalThis.OffscreenCanvas&&globalThis.Worker,idle:()=>!document.hidden&&!We(),paint:(e,t)=>at(()=>new Worker(new URL("/hsl-3d/assets/stop-label.worker-DIrQJh78.js",import.meta.url),{type:"module"}),e,[],t)}),At=ie.cancel;function qt(e){const t=C.findIndex(s=>{var a;return((a=s==null?void 0:s.shelter)==null?void 0:a.display)&&ot(s)===e});t<0||(Fe(t,C[t]),q.needsUpdate=!0)}function Fe(e,t){var n;const s=ie.get(t),a=e*x.pixels;s?x.restore(ne,a,s.layer,s.palette):q.image.data.set(Ft(ke,t),e*x.bytes);const i=(n=nt.read(t))==null?void 0:n.lines;i&&kt(ne.subarray(a,a+x.pixels),i),q.addLayerUpdate(e)}const _t=165;function Pt(e,t,s){const{angle:a,shelter:i}=e,n=Math.cos(a),r=Math.sin(a);if(he(B.pole(e),e,t,a,n,r,s),!i)return;const l=$e.covers(i.x,i.z);l&&(oe=!0),he(B.shelter(i,l),i,t,a,n,r,s)}function he(e,{x:t,z:s},a,i,n,r,l){const d=xe(t,s,n,r)+ye(t,s),c=Math.abs(Math.round(t*7+s*13))%15;for(const{batch:m,x:o,y:w,z:y,w:g,h:k,d:u,hex:f,kind:v,turn:p,fine:F}of e){if(F&&!l)continue;const b=Q[m],S=b.count++,_=p?Math.cos(p-i):n,I=p?Math.sin(p-i):-r,L=b.instanceMatrix.array,$=S*16;L[$]=_*g,L[$+2]=-I*g,L[$+5]=k,L[$+8]=I*u,L[$+10]=_*u,L[$+12]=t+o*n-y*r,L[$+13]=d+w,L[$+14]=s+o*r+y*n;let R=ve.get(f);R||(R=new we(f).convertLinearToSRGB(),ve.set(f,R)),b.setColorAt(S,R),b.geometry.attributes.kind.setXY(S,v,v===h.poster?c:a)}}function me(e){!oe||te||typeof Image>"u"||e>900&&be()||(te=!0,Qe("/stop-map.webp",!0,t=>{M.visible||j==null||j.initTexture(t),V.value=t,Se.value=!0}))}function Nt(e,t,s,a){return!T.count||!Q||M.visible?!1:(j=e,Ie(t,s,a,!0),V.value&&e.initTexture(V.value),e.initTexture(q),M)}function Ie(e,t,s,a=!1){var m;if(!Q)return;T.prepare(e,t),ie.prepare(e,t,s,a),Ue(e,t,s);const i=De(s,H,M.visible,55);if(M.visible!==i&&le(!0),M.visible=i,te||me(s),!M.visible&&!a)return;const n=de===T.revision?Math.hypot(ae-e,pe-t):1/0;if(!a&&Oe()&&n<245)return;if(n<je){ce(z,e,t,s,C);return}ae=e,pe=t,de=T.revision,z=T.nearest(e,t).slice(0,G);const r=new Set(z),l=z.filter(o=>!C.includes(o));let d=!1;for(let o=0;o<G;o++)r.has(C[o])||(C[o]=l.pop(),C[o]&&(Fe(o,C[o]),d=!0));ce(z,e,t,s,C);const c=[];for(const{angle:o,shelter:w}of z){if(!w)continue;const{x:y,z:g}=w,k=Math.cos(o),u=Math.sin(o),f=xe(y,g,k,u)+ye(y,g);for(const v of[-1,1])for(const p of Y.panes)p.poster||c.push(Ve(y+p.x*k-p.z*u,g+p.x*u+p.z*k,(p.side?k:-u)*v,(p.side?u:k)*v,p.width,f+Y.bottom,f+Y.top,p.density))}Be(M,c),se.clear();for(const o of M.children)o.count=0;oe=!1;for(const o of z)Pt(o,C.indexOf(o),Math.hypot(o.x-e,o.z-t)<_t),(m=o.shelter)!=null&&m.bench&&se.add(o.code);me(s),le(!0),d&&(q.needsUpdate=!0);for(const o of M.children)o.visible=o.count>0,o.count&&(K(o.instanceMatrix,o.count),K(o.instanceColor,o.count),K(o.geometry.attributes.kind,o.count))}const Qt=Object.freeze(Object.defineProperty({__proto__:null,benchVisible:It,cancelStopLabels:At,createStopTexture:Le,installStops:Rt,primeStops:Nt,refreshStopBoard:qt,updateStops:Ie},Symbol.toStringTag,{value:"Module"}));export{Vt as a,h as f,Bt as p,qt as r,Qt as s};
