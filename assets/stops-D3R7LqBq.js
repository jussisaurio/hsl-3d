const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stop-furniture-Ch9QO0cg.js","assets/index-CZoDM8_D.js","assets/core-sJdwnwAa.js","assets/large-parts-EDdkbuuV.js","assets/card-only-BB7kUKy5.js","assets/vehicle-datum-BL1Nox2Y.js","assets/kauppatori-Bg1SxNCW.js","assets/three-BCFa43L4.js","assets/portrait-sheet-Ccc1iTSu.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/poster-art-DbMw-dpu.js","assets/departure-signs-CyGztqs9.js","assets/stop-reference-4g8QcdtJ.js","assets/boards-DpMloYvR.js"])))=>i.map(i=>d[i]);
import{cq as qe,ci as Pe,b4 as Q,cs as ze,b2 as Ne,bR as Te,m as Ge,$ as De,cm as Ue,af as Ee,D as Oe,co as je,C as ye}from"./core-sJdwnwAa.js";import{T as xe,dd as Ve,de as Be,df as H,dg as Ze,dh as Je,bK as T,di as Ke,bk as Qe,dj as We,dk as Xe,d0 as we,_ as Ye,Z as He,K as et,W as tt,U as st,am as at,dl as nt}from"./index-CZoDM8_D.js";import{a9 as ot,g as it,L as rt,O as fe,i as $e,b as lt,d as ct,e as ft,F as ut}from"./kauppatori-Bg1SxNCW.js";import{d as dt}from"./departure-signs-CyGztqs9.js";import{s as pt}from"./stop-reference-4g8QcdtJ.js";import{p as vt,u as ue,b as ht}from"./boards-DpMloYvR.js";import{u as W}from"./large-parts-EDdkbuuV.js";import{v as ee,b as mt}from"./three-BCFa43L4.js";function bt({width:e,height:t,left:s,top:a,mapWidth:n,mapHeight:o,scale:r,centreX:c=0,centreZ:d=0,insetX:l,insetY:m}){if(![e,t,s,a,n,o,r,c,d,l,m].every(Number.isFinite)||r<=0||s<0||a<0||s+n>e||a+o>t||l<0||m<0||2*l>=n||2*m>=o)throw new RangeError("Invalid shelter poster");const i=ot(c-n/(2*r),d-o/(2*r),n/r,o/r),w=g=>s+i.u(g)*n,y=g=>a+i.v(g)*o;return Object.freeze({width:e,height:t,left:s,top:a,mapWidth:n,mapHeight:o,scale:r,frame:i,x:w,y,covers(g,k){return w(g)>s+l&&w(g)<s+n-l&&y(k)>a+m&&y(k)<a+o-m}})}const ie=bt({width:1024,height:1536,left:26,top:144,mapWidth:972,mapHeight:1280,scale:.4,insetX:18,insetY:20}),h=Object.freeze({frame:0,light:1,pole:2,departure:3,rearGlass:4,contact:5,map:6,timetable:7,header:8,benchFloor:9,sideGlass:10,floor:11,poster:12,pool:13,wood:14}),{slab:X,bench:P}=xe,Vt=`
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
}`,z=ie,Bt=`(uv*vec2(${z.width},${z.height})-vec2(${z.x(0)},${z.height-z.y(0)}))-world.xz*vec2(${z.scale},-${z.scale})`,Me=700,gt=15e3,de=(e,t,s)=>e&&(t-e.x)**2+(s-e.z)**2<Me**2;function yt({registry:e,compact:t,available:s,idle:a,paint:n,host:o=globalThis,now:r=()=>performance.now()}){const c=new Map;let d,l,m=!1,i=0;function w(u){const f=c.get(u.code);if(f&&f.name===u.name&&f.mode===u.mode&&f.lines===u.lines)return f}function y(){var f;const u=d;u&&(d=void 0,u.ticket!==void 0&&((f=o.cancelIdleCallback)==null||f.call(o,u.ticket)),u.controller.abort())}function g(u,f,v,p){if(v>Ve||!e.count)return y();if(d&&!de(d,u,f)&&y(),d||(l==null?void 0:l.revision)===e.revision&&de(l,u,f)||!o.requestIdleCallback||!s()||r()<i)return;const L=t();if(m||(m=p||v<H),L&&!m||!a())return;const b=d={x:u,z:f,controller:new AbortController};b.ticket=o.requestIdleCallback(()=>k(b,L))}async function k(u,f){if(d===u){u.ticket=void 0;try{if(!a())return;const{x:v,z:p}=u,L=e.revision,b=!f&&v*v+p*p<900**2,S=b?Be+H:2*Me,q=b?0:v,C=b?0:p,F=f?128:448,$=Ze(e.candidates(q,C,S),q,C,S).slice(0,F),R=$.filter(J=>!w(J));if(R.length){const{layers:J,palette:Ce}=await n(R,u.controller.signal);if(d!==u||L!==e.revision)return;const ce=new Map(J);if(R.some(E=>!ce.has(E.code)))throw Error("Incomplete stop labels");for(const E of $){const{code:K,name:Ie,mode:Re,lines:Ae}=E,_e=w(E)??{name:Ie,mode:Re,lines:Ae,layer:ce.get(K),palette:Ce};c.delete(K),c.set(K,_e)}for(;c.size>F;)c.delete(c.keys().next().value)}l={x:v,z:p,revision:L}}catch{d===u&&(i=r()+gt)}finally{d===u&&(d=void 0)}}}return{get:w,prepare:g,cancel:y}}function xt({width:e,height:t,headerEnd:s,displayStart:a}){const n=e*t,o=Math.ceil(Math.log2(n));if(![e,t,s,a].every(Number.isSafeInteger)||!(o<32))throw new RangeError("Invalid stop card dimensions");const r=[0,s*e,a*e,n],c=r.length-1,d=2**o-1,l=2**(32-o),m=n*Uint32Array.BYTES_PER_ELEMENT;function i(f){if(f.byteLength!==m)throw new RangeError("Invalid stop card size");return new Uint32Array(f.buffer,f.byteOffset,n)}function w(){return new Uint32Array(c+n)}function y(f,v,p){const L=i(f);let b=c;for(let S=0;S<c;S++){const q=p[S]=L[r[S]];for(let C=r[S];C<r[S+1];C++){const F=L[C];if(F===q)continue;let $=v.get(F);if($===void 0){if($=v.size,$>=l)throw Error("Stop label palette overflow");v.set(F,$)}p[b++]=$<<o|C}}return p.slice(0,b)}function g(f,v,p,L){for(let b=0;b<c;b++)f.fill(p[b],v+r[b],v+r[b+1]);for(let b=c;b<p.length;b++){const S=p[b];f[v+(S&d)]=L[S>>>o]}}function k(f,v){return{firstRow:Math.ceil(f*t),endRow:Math.floor(v*t),origin:"vec2(0.02,"+(1-v).toFixed(6)+")",scale:"vec2(0.96,"+(v-f).toFixed(6)+")"}}const u=a/t;return{width:e,height:t,headerEnd:s,displayStart:a,pixels:n,bytes:m,words:i,scratch:w,pack:y,restore:g,plate:k(.02,u-.03),display:k(u+.05,.94)}}const x=xt({width:128,height:128,headerEnd:21,displayStart:64}),{width:D,displayStart:te}=x,pe=5,A={A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[3,4,120,4,3],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[98,81,73,73,70],3:[34,65,73,73,54],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0],"-":[8,8,8,8],"(":[28,34,65],")":[65,34,28],"/":[32,16,8,4,2],".":[96,96],",":[64,32],"´":[2,1],":":[36,36],"?":[2,1,81,9,6]},O=3;for(const e of Object.values(A))for(let t=0;t<e.length;t++)e[t]<<=O;for(const[e,t,s]of[["Ä","A",[0,2,0,2,0]],["Ö","O",[0,2,0,2,0]],["Å","A",[0,2,5,2,0]],["É","E",[0,0,2,1,0]]])A[e]=A[t].map((a,n)=>a|s[n]);function wt(e){let t=-1;for(let s=0;s<e.length;s++)t+=(A[e[s]]??A["?"]).length+1;return t}function U(e,t,s,a){t=t.toUpperCase();const n=Math.min(a,(D-2*pe)/wt(t));let o=0;for(let r=0;r<t.length;r++){const c=A[t[r]]??A["?"];for(let d=0;d<c.length;d++,o++){const l=Math.round(o*n),m=Math.max(1,Math.round((o+1)*n)-l);for(let i=c[d],w=(te+s)*D+pe+l;i;i>>=1,w+=D*a)if(i&1)for(let y=0;y<a;y++){const g=w+D*y;e[g]=4294967295,m>1&&(e[g+1]=4293783021),m>2&&(e[g+2]=4290624957)}}o++}}function $t(e){if(e.length<=17)return-1;const t=e.length/2,s=e.lastIndexOf(" ",t),a=e.indexOf(" ",t);return s<0||a>=0&&a-t<t-s?a:s}function Mt(e,t,s){U(e,t,6,2);const a=$t(s);a<0?U(e,s,24,3):(U(e,s.slice(0,a),21,2),U(e,s.slice(a+1),36,2))}function St(e,t){var r;e.fill(4278190080,te*D);const{firstRow:s,endRow:a}=x.display,n=2,o=(a-s)/n;for(let c=0;c<Math.min(n,t.length);c++){const d=t[c].toUpperCase();let l=!1;for(const y of d)if((r=A[y])!=null&&r.some(g=>g&(1<<O)-1)){l=!0;break}const m=7+(l?O:0),i=Math.min(3,Math.floor((o-2)/m)),w=s+Math.floor(c*o+(o-m*i)/2);U(e,d,w-te-(l?0:O*i),i)}}function kt(e){return vt(e).join(" ")}function Ft(e,{mode:t,code:s,name:a,lines:n}){const{width:o,height:r,displayStart:c,headerEnd:d}=x;n=kt(n),e.fillStyle="#faf9ed",e.fillRect(0,0,o,c),e.fillStyle=t==="tram"?"#007d59":"#007ac4",e.fillRect(0,0,o,d),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(s,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(a,5,36,117),e.font="bold 18px Arial",e.fillText(n,5,56,117),e.fillStyle="#000",e.fillRect(0,c,o,r-c);const l=e.getImageData(0,0,o,r).data,m=x.words(l);return Mt(m,a,n),l}const{glass:Y}=xe,G=64,V={value:null},Se={value:!1};let se=!1,re=!1,j,N=[];const ae=new Set;function Lt(e){return(M==null?void 0:M.visible)&&ae.has(e.code)}let ve=-1;const I=new Array(G);let ne=1/0,he=1/0,M,_,oe,ke,B,Z;const me=new Map;function Ct({posterArtGLSL:e,floorGLSL:t,posterPinGLSL:s},a,n,o,r){const c=new Ue(new Float32Array(o*2),2);n.setAttribute("kind",c);const d=new Ee({uniforms:{daylight:mt,...st,...ht,...ft,labels:{value:_},board:V,printed:Se},transparent:r,depthWrite:!r,side:Oe,forceSinglePass:!0,vertexShader:`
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
    ${lt}
    ${ct}
    ${tt}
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
base=vec3(1.,.80,.52);
}
#ifdef SNOW
if(alpha==1.&&surface.x==${h.frame}.)base=snowCap(base,eye);
#endif
gl_FragColor=vec4(airlight(eye,base),alpha);
}`}),l=new je(n,d,o);return l.name=a,l.setColorAt(0,new ye),l.count=0,l.visible=!1,r||l.layers.enable(1),at(l),l.frustumCulled=!1,M.add(l),l}function It(){const e=new Te(new Uint8Array(G*x.bytes),x.width,x.height,G);return e.generateMipmaps=!0,e.minFilter=Ge,e.magFilter=De,e.anisotropy=4,e}async function Rt(e){M=new qe,M.visible=!1,e.add(M);const t=document.createElement("canvas");t.width=x.width,t.height=x.height,ke=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),_=It(),oe=new Uint32Array(_.image.data.buffer);const s=await Pe(()=>import("./stop-furniture-Ch9QO0cg.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])).catch(n=>{console.warn("Stop furniture unavailable",n)});if(!s)return;B=s.compileStopFurniture();const a=(n,o,r=!1)=>Ct(s,"stop-"+n,o,G*B.capacity[n],r);Z={frame:a("frame",new Ne),poles:a("poles",new ze(.5,.5,1,10)),glass:a("glass",new Q,!0),signs:a("signs",new Q),contacts:a("contacts",new Q().rotateX(-Math.PI/2),!0)},Promise.all([it("/islands.json").then(n=>n.json()),rt()]).then(async([n])=>{await Je(e,n),ne=1/0}).catch(n=>console.warn("Platform detail unavailable",n))}const le=yt({registry:T,compact:ee,available:()=>globalThis.OffscreenCanvas&&globalThis.Worker,idle:()=>!document.hidden&&!nt(),paint:(e,t)=>ut(()=>new Worker(new URL("/hsl-3d/assets/stop-label.worker-DIrQJh78.js",import.meta.url),{type:"module"}),e,[],t)}),At=le.cancel;function _t(e){const t=I.findIndex(s=>{var a;return((a=s==null?void 0:s.shelter)==null?void 0:a.display)&&pt(s)===e});t<0||(Fe(t,I[t]),_.needsUpdate=!0)}function Fe(e,t){var o;const s=le.get(t),a=e*x.pixels;s?x.restore(oe,a,s.layer,s.palette):_.image.data.set(Ft(ke,t),e*x.bytes);const n=(o=dt.read(t))==null?void 0:o.lines;n&&St(oe.subarray(a,a+x.pixels),n),_.addLayerUpdate(e)}const qt=165;function Pt(e,t,s){const{angle:a,shelter:n}=e,o=Math.cos(a),r=Math.sin(a);if(be(B.pole(e),e,t,a,o,r,s),!n)return;const c=ie.covers(n.x,n.z);c&&(re=!0),be(B.shelter(n,c),n,t,a,o,r,s)}function be(e,{x:t,z:s},a,n,o,r,c){const d=$e(t,s,o,r)+we(t,s),l=Math.abs(Math.round(t*7+s*13))%15;for(const{batch:m,x:i,y:w,z:y,w:g,h:k,d:u,hex:f,kind:v,turn:p,fine:L}of e){if(L&&!c)continue;const b=Z[m],S=b.count++,q=p?Math.cos(p-n):o,C=p?Math.sin(p-n):-r,F=b.instanceMatrix.array,$=S*16;F[$]=q*g,F[$+2]=-C*g,F[$+5]=k,F[$+8]=C*u,F[$+10]=q*u,F[$+12]=t+i*o-y*r,F[$+13]=d+w,F[$+14]=s+i*r+y*o;let R=me.get(f);R||(R=new ye(f).convertLinearToSRGB(),me.set(f,R)),b.setColorAt(S,R),b.geometry.attributes.kind.setXY(S,v,v===h.poster?l:a)}}function ge(e){!re||se||typeof Image>"u"||e>900&&ee()||(se=!0,et("/stop-map.webp",!0,t=>{M.visible||j==null||j.initTexture(t),V.value=t,Se.value=!0},4,ee()?ie.width/2:void 0))}function zt(e,t,s,a){return!T.count||!Z||M.visible?!1:(j=e,Le(t,s,a,!0),V.value&&e.initTexture(V.value),e.initTexture(_),M)}function Le(e,t,s,a=!1){var m;if(!Z)return;T.prepare(e,t),le.prepare(e,t,s,a),Ke(e,t,s);const n=Qe(s,H,M.visible,55);if(M.visible!==n&&fe(!0),M.visible=n,se||ge(s),!M.visible&&!a)return;const o=ve===T.revision?Math.hypot(ne-e,he-t):1/0;if(!a&&We()&&o<245)return;if(o<Xe){ue(N,e,t,s,I);return}ne=e,he=t,ve=T.revision,N=T.nearest(e,t).slice(0,G);const r=new Set(N),c=N.filter(i=>!I.includes(i));let d=!1;for(let i=0;i<G;i++)r.has(I[i])||(I[i]=c.pop(),I[i]&&(Fe(i,I[i]),d=!0));ue(N,e,t,s,I);const l=[];for(const{angle:i,shelter:w}of N){if(!w)continue;const{x:y,z:g}=w,k=Math.cos(i),u=Math.sin(i),f=$e(y,g,k,u)+we(y,g);for(const v of[-1,1])for(const p of Y.panes)p.poster||l.push(Ye(y+p.x*k-p.z*u,g+p.x*u+p.z*k,(p.side?k:-u)*v,(p.side?u:k)*v,p.width,f+Y.bottom,f+Y.top,p.density))}He(M,l),ae.clear();for(const i of M.children)i.count=0;re=!1;for(const i of N)Pt(i,I.indexOf(i),Math.hypot(i.x-e,i.z-t)<qt),(m=i.shelter)!=null&&m.bench&&ae.add(i.code);ge(s),fe(!0),d&&(_.needsUpdate=!0);for(const i of M.children)i.visible=i.count>0,i.count&&(W(i.instanceMatrix,i.count),W(i.instanceColor,i.count),W(i.geometry.attributes.kind,i.count))}const Zt=Object.freeze(Object.defineProperty({__proto__:null,benchVisible:Lt,cancelStopLabels:At,installStops:Rt,primeStops:zt,refreshStopBoard:_t,updateStops:Le},Symbol.toStringTag,{value:"Module"}));export{Vt as a,h as f,Bt as p,_t as r,Zt as s};
