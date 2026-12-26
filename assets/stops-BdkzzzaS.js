const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stop-furniture-BdBVPBdD.js","assets/index-Cl6MMKrB.js","assets/core-ChOuTcgi.js","assets/broad-list-C_Dn5mp3.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-Bjyg2JbL.js","assets/three-CzbBqMYQ.js","assets/carriage-materials-pilaA_pG.js","assets/index-CXU-7X4V.css","assets/poster-art-DbMw-dpu.js","assets/departure-signs-CyGztqs9.js","assets/stop-reference-4g8QcdtJ.js","assets/boards-BrQJGoLp.js","assets/glazing-XRhTuxJd.js"])))=>i.map(i=>d[i]);
import{cr as Oe,ci as Ue,b4 as X,ct as Ee,b2 as je,bR as Ve,m as Be,$ as Ze,cn as Je,af as We,D as Qe,cp as Xe,C as $e}from"./core-ChOuTcgi.js";import{X as Se,cR as Ke,cS as Ye,cT as ee,cU as He,cV as et,bI as T,cW as tt,bg as st,cX as nt,cY as ue,cI as Me,m as at,i as ot,ak as it,O as rt,cZ as ct}from"./index-Cl6MMKrB.js";import{ah as lt,d as pe,I as ft,O as ut,R as ke,W as Ie,i as pt,b as dt,e as ht,f as vt,g as mt,G as bt}from"./kauppatori-Bjyg2JbL.js";import{d as gt}from"./departure-signs-CyGztqs9.js";import{s as yt}from"./stop-reference-4g8QcdtJ.js";import{p as xt,u as Ce,b as wt}from"./boards-BrQJGoLp.js";import{u as K}from"./broad-list-C_Dn5mp3.js";import{b as $t,c as te}from"./three-CzbBqMYQ.js";import{facade as St,setGlass as Mt}from"./glazing-XRhTuxJd.js";function kt({width:e,height:t,left:n,top:a,mapWidth:o,mapHeight:s,scale:i,centreX:r=0,centreZ:f=0,insetX:l,insetY:c}){if(![e,t,n,a,o,s,i,r,f,l,c].every(Number.isFinite)||i<=0||n<0||a<0||n+o>e||a+s>t||l<0||c<0||2*l>=o||2*c>=s)throw new RangeError("Invalid shelter poster");const u=lt(r-o/(2*i),f-s/(2*i),o/i,s/i),y=x=>n+u.u(x)*o,d=x=>a+u.v(x)*s;return Object.freeze({width:e,height:t,left:n,top:a,mapWidth:o,mapHeight:s,scale:i,frame:u,x:y,y:d,covers(x,L){return y(x)>n+l&&y(x)<n+o-l&&d(L)>a+c&&d(L)<a+s-c}})}const re=kt({width:1024,height:1536,left:26,top:144,mapWidth:972,mapHeight:1280,scale:.4,insetX:18,insetY:20}),v=Object.freeze({frame:0,light:1,pole:2,departure:3,rearGlass:4,contact:5,map:6,timetable:7,header:8,benchFloor:9,sideGlass:10,floor:11,poster:12,pool:13,wood:14}),{slab:Y,bench:G}=Se,Ht=`
if((surface.x==${v.benchFloor}.||surface.x==${v.floor}.)&&N.y>.9){
vec2 q=(st-.5)*vec2(${Y.length},-${Y.depth});
float seam=abs(fract(q.x/${Y.length/4}+.5)-.5);
float fine=1.-smoothstep(.007,.009+.6*fwidth(q.x),seam);
float grit=fract(52.982*fract(dot(floor(q*245.),vec2(.06711,.00584))))-.5;
float cover=0.,feet=1.;
if(surface.x==${v.benchFloor}.){
cover=exp(-max(0.,abs(q.x-${G.x})-${G.length/2-.06})*6.-abs(q.y-${G.supportZ})*3.);
          ${G.supports.map(e=>`
          feet=min(feet,length(max(abs(q-vec2(${e},${G.supportZ}))-vec2(${G.supportWidth/2},${G.supportDepth/2}),0.)));`).join("")}
}
base*=1.-.23*fine-.37*cover-.27*exp(-9.*feet)+grit*.17*(1.-smoothstep(.003,.012,fwidth(q.x)));
if(!daylight)base+=vec3(.40,.345,.255)*(1.-.75*cover)*(.85+.15*cos(q.x*1.5));
}`,N=re,es=`(uv*vec2(${N.width},${N.height})-vec2(${N.x(0)},${N.height-N.y(0)}))-world.xz*vec2(${N.scale},-${N.scale})`,Le=700,It=15e3,de=(e,t,n)=>e&&(t-e.x)**2+(n-e.z)**2<Le**2;function Ct({registry:e,compact:t,available:n,idle:a,paint:o,host:s=globalThis,now:i=()=>performance.now()}){const r=new Map;let f,l,c=!1,u=0;function y(h){const p=r.get(h.code);if(p&&p.name===h.name&&p.mode===h.mode&&p.lines===h.lines)return p}function d(){var p;const h=f;h&&(f=void 0,h.ticket!==void 0&&((p=s.cancelIdleCallback)==null||p.call(s,h.ticket)),h.controller.abort())}function x(h,p,b,w){if(b>Ke||!e.count)return d();if(f&&!de(f,h,p)&&d(),f||(l==null?void 0:l.revision)===e.revision&&de(l,h,p)||!s.requestIdleCallback||!n()||i()<u)return;const I=t();if(c||(c=w||b<ee),I&&!c||!a())return;const m=f={x:h,z:p,controller:new AbortController};m.ticket=s.requestIdleCallback(()=>L(m,I))}async function L(h,p){if(f===h){h.ticket=void 0;try{if(!a())return;const{x:b,z:w}=h,I=e.revision,m=!p&&b*b+w*w<900**2,M=m?Ye+ee:2*Le,P=m?0:b,C=m?0:w,k=p?128:448,$=He(e.candidates(P,C,M),P,C,M).slice(0,k),A=$.filter(W=>!y(W));if(A.length){const{layers:W,palette:Ge}=await o(A,h.controller.signal);if(f!==h||I!==e.revision)return;const fe=new Map(W);if(A.some(E=>!fe.has(E.code)))throw Error("Incomplete stop labels");for(const E of $){const{code:Q,name:Ne,mode:Te,lines:ze}=E,De=y(E)??{name:Ne,mode:Te,lines:ze,layer:fe.get(Q),palette:Ge};r.delete(Q),r.set(Q,De)}for(;r.size>k;)r.delete(r.keys().next().value)}l={x:b,z:w,revision:I}}catch{f===h&&(u=i()+It)}finally{f===h&&(f=void 0)}}}return{get:y,prepare:x,cancel:d}}function Lt({width:e,height:t,headerEnd:n,displayStart:a}){const o=e*t,s=Math.ceil(Math.log2(o));if(![e,t,n,a].every(Number.isSafeInteger)||!(s<32))throw new RangeError("Invalid stop card dimensions");const i=[0,n*e,a*e,o],r=i.length-1,f=2**s-1,l=2**(32-s),c=o*Uint32Array.BYTES_PER_ELEMENT;function u(p){if(p.byteLength!==c)throw new RangeError("Invalid stop card size");return new Uint32Array(p.buffer,p.byteOffset,o)}function y(){return new Uint32Array(r+o)}function d(p,b,w){const I=u(p);let m=r;for(let M=0;M<r;M++){const P=w[M]=I[i[M]];for(let C=i[M];C<i[M+1];C++){const k=I[C];if(k===P)continue;let $=b.get(k);if($===void 0){if($=b.size,$>=l)throw Error("Stop label palette overflow");b.set(k,$)}w[m++]=$<<s|C}}return w.slice(0,m)}function x(p,b,w,I){for(let m=0;m<r;m++)p.fill(w[m],b+i[m],b+i[m+1]);for(let m=r;m<w.length;m++){const M=w[m];p[b+(M&f)]=I[M>>>s]}}function L(p,b){return{firstRow:Math.ceil(p*t),endRow:Math.floor(b*t),origin:"vec2(0.02,"+(1-b).toFixed(6)+")",scale:"vec2(0.96,"+(b-p).toFixed(6)+")"}}const h=a/t;return{width:e,height:t,headerEnd:n,displayStart:a,pixels:o,bytes:c,words:u,scratch:y,pack:d,restore:x,plate:L(.02,h-.03),display:L(h+.05,.94)}}const g=Lt({width:128,height:128,headerEnd:21,displayStart:64}),{width:D,displayStart:se}=g,he=5,q={A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[3,4,120,4,3],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[98,81,73,73,70],3:[34,65,73,73,54],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0],"-":[8,8,8,8],"(":[28,34,65],")":[65,34,28],"/":[32,16,8,4,2],".":[96,96],",":[64,32],"´":[2,1],":":[36,36],"?":[2,1,81,9,6]},j=3;for(const e of Object.values(q))for(let t=0;t<e.length;t++)e[t]<<=j;for(const[e,t,n]of[["Ä","A",[0,2,0,2,0]],["Ö","O",[0,2,0,2,0]],["Å","A",[0,2,5,2,0]],["É","E",[0,0,2,1,0]]])q[e]=q[t].map((a,o)=>a|n[o]);function Rt(e){let t=-1;for(let n=0;n<e.length;n++)t+=(q[e[n]]??q["?"]).length+1;return t}function O(e,t,n,a){t=t.toUpperCase();const o=Math.min(a,(D-2*he)/Rt(t));let s=0;for(let i=0;i<t.length;i++){const r=q[t[i]]??q["?"];for(let f=0;f<r.length;f++,s++){const l=Math.round(s*o),c=Math.max(1,Math.round((s+1)*o)-l);for(let u=r[f],y=(se+n)*D+he+l;u;u>>=1,y+=D*a)if(u&1)for(let d=0;d<a;d++){const x=y+D*d;e[x]=4294967295,c>1&&(e[x+1]=4293783021),c>2&&(e[x+2]=4290624957)}}s++}}function Ft(e){if(e.length<=17)return-1;const t=e.length/2,n=e.lastIndexOf(" ",t),a=e.indexOf(" ",t);return n<0||a>=0&&a-t<t-n?a:n}function At(e,t,n){O(e,t,6,2);const a=Ft(n);a<0?O(e,n,24,3):(O(e,n.slice(0,a),21,2),O(e,n.slice(a+1),36,2))}function _t(e,t){var i;e.fill(4278190080,se*D);const{firstRow:n,endRow:a}=g.display,o=2,s=(a-n)/o;for(let r=0;r<Math.min(o,t.length);r++){const f=t[r].toUpperCase();let l=!1;for(const d of f)if((i=q[d])!=null&&i.some(x=>x&(1<<j)-1)){l=!0;break}const c=7+(l?j:0),u=Math.min(3,Math.floor((s-2)/c)),y=n+Math.floor(r*s+(s-c*u)/2);O(e,f,y-se-(l?0:j*u),u)}}function qt(e){return xt(e).join(" ")}function Pt(e,{mode:t,code:n,name:a,lines:o}){const{width:s,height:i,displayStart:r,headerEnd:f}=g;o=qt(o),e.fillStyle="#faf9ed",e.fillRect(0,0,s,r),e.fillStyle=t==="tram"?"#007d59":"#007ac4",e.fillRect(0,0,s,f),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(n,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(a,5,36,117),e.font="bold 18px Arial",e.fillText(o,5,56,117),e.fillStyle="#000",e.fillRect(0,r,s,i-r);const l=e.getImageData(0,0,s,i).data,c=g.words(l);return At(c,a,o),l}const{glass:H}=Se,z=64,B={value:null},Re={value:!1};let ne=!1,ce=!1,V,U=[];const ae=new Set;function Gt(e){return(S==null?void 0:S.visible)&&ae.has(e.code)}let ve=-1;const _=new Array(z);let R;const me=1.5;let oe=1/0,be=1/0,S,F,ie,Fe,Z,J;const ge=new Map;function Nt({posterArtGLSL:e,floorGLSL:t,posterPinGLSL:n},a,o,s,i){const r=i!==void 0,f=new Je(new Float32Array(s*2),2);o.setAttribute("kind",f);const l=new We({uniforms:{daylight:$t,...ot,...wt,...vt,labels:{value:F},board:B,printed:Re},transparent:r,depthWrite:!r,side:Qe,forceSinglePass:!0,vertexShader:`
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
    ${dt}
    ${ht}
    ${at}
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
}`}),c=new Xe(o,l,s);return c.name=a,c.setColorAt(0,new $e),c.count=0,c.visible=!1,r?c.renderOrder=i:c.layers.enable(1),it(c),c.frustumCulled=!1,c.userData.fit=mt(c,_e),S.add(c),c}function Tt(){const e=new Ve(new Uint8Array(z*g.bytes),g.width,g.height,z);return e.generateMipmaps=!0,e.minFilter=Be,e.magFilter=Ze,e.anisotropy=4,e}async function zt(e){S=new Oe,S.visible=!1,e.add(S);const t=document.createElement("canvas");t.width=g.width,t.height=g.height,Fe=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),F=Tt(),ie=new Uint32Array(F.image.data.buffer);const n=await Ue(()=>import("./stop-furniture-BdBVPBdD.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])).catch(o=>{console.warn("Stop furniture unavailable",o)});if(!n)return;Z=n.compileStopFurniture();const a=(o,s,i)=>Nt(n,"stop-"+o,s,z*Z.capacity[o],i);J={frame:a("frame",new je),poles:a("poles",new Ee(.5,.5,1,10)),glass:a("glass",new X,pe.stopGlass),signs:a("signs",new X),contacts:a("contacts",new X().rotateX(-Math.PI/2),pe.stopShade)},Promise.all([ft("/islands.json").then(o=>o.json()),ut()]).then(async([o])=>{await et(e,o),oe=1/0}).catch(o=>console.warn("Platform detail unavailable",o))}const le=Ct({registry:T,compact:te,available:()=>globalThis.OffscreenCanvas&&globalThis.Worker,idle:()=>!document.hidden&&!ct(),paint:(e,t)=>bt(()=>new Worker(new URL("/hsl-3d/assets/stop-label.worker-DIrQJh78.js",import.meta.url),{type:"module"}),e,[],t)}),Dt=le.cancel;function Ot(e){const t=_.findIndex(n=>{var a;return((a=n==null?void 0:n.shelter)==null?void 0:a.display)&&yt(n)===e});t<0||R!=null&&R.fresh.has(t)||(Ae(t,_[t]),F.addLayerUpdate(t),F.needsUpdate=!0)}function Ae(e,t){var s;const n=le.get(t),a=e*g.pixels;n?g.restore(ie,a,n.layer,n.palette):F.image.data.set(Pt(Fe,t),e*g.bytes);const o=(s=gt.read(t))==null?void 0:s.lines;o&&_t(ie.subarray(a,a+g.pixels),o)}const Ut=165,_e=8;function Et(e,t,n){const{angle:a,shelter:o}=e,s=Math.cos(a),i=Math.sin(a);if(ye(Z.pole(e),e,t,a,s,i,n),!o)return;const r=re.covers(o.x,o.z);r&&(ce=!0),ye(Z.shelter(o,r),o,t,a,s,i,n)}function ye(e,{x:t,z:n},a,o,s,i,r){const f=Ie(t,n,s,i)+Me(t,n),l=Math.abs(Math.round(t*7+n*13))%15;for(const{batch:c,x:u,y,z:d,w:x,h:L,d:h,hex:p,kind:b,turn:w,fine:I}of e){if(I&&!r)continue;const m=J[c],M=m.count++,P=w?Math.cos(w-o):s,C=w?Math.sin(w-o):-i,k=m.instanceMatrix.array,$=M*16;k[$]=P*x,k[$+2]=-C*x,k[$+5]=L,k[$+8]=C*h,k[$+10]=P*h,k[$+12]=t+u*s-d*i,k[$+13]=f+y,k[$+14]=n+u*i+d*s;let A=ge.get(p);A||(A=new $e(p).convertLinearToSRGB(),ge.set(p,A)),m.setColorAt(M,A),m.geometry.attributes.kind.setXY(M,b,b===v.poster?l:a)}}function qe(e){!ce||ne||typeof Image>"u"||e>900&&te()||(ne=!0,rt("/stop-map.webp",!0,t=>{S.visible||V==null||V.initTexture(t),B.value=t,Re.value=!0},4,te()?re.width/2:void 0))}function jt(e,t,n,a){return!T.count||!J||S.visible?!1:(V=e,Pe(t,n,a,!0),B.value&&e.initTexture(B.value),e.initTexture(F),S)}function Pe(e,t,n,a=!1){if(!J)return;T.prepare(e,t),le.prepare(e,t,n,a),tt(e,t,n);const o=st(n,ee,S.visible,55);if(S.visible!==o&&ke(!0),S.visible=o,ne||qe(n),!S.visible&&!a)return;const s=ve===T.revision?Math.hypot(oe-e,be-t):1/0;if(!a&&nt()&&s<245)return;if(R&&s<ue){if(xe(a?1/0:me),R)return;we(e,t,n);return}if(s<ue){Ce(U,e,t,n,_);return}oe=e,be=t,ve=T.revision;const i=T.nearest(e,t).slice(0,z),r=new Set(i),f=new Set(_),l=new Map,c=i.filter(u=>!f.has(u));for(let u=0;u<z;u++)r.has(_[u])||l.set(u,c.pop());R={next:i,fresh:l,waiting:[...l.keys()].filter(u=>l.get(u))},xe(a?1/0:me),R||we(e,t,n)}function xe(e){const{next:t,fresh:n,waiting:a}=R,o=performance.now();for(;a.length;){const s=a.pop();if(Ae(s,n.get(s)),a.length&&performance.now()-o>e)return}for(const[s,i]of n)_[s]=i,i&&(F.addLayerUpdate(s),F.needsUpdate=!0);U=t,R=void 0}function we(e,t,n){var o;Ce(U,e,t,n,_);const a=[];for(const{angle:s,shelter:i}of U){if(!i)continue;const{x:r,z:f}=i,l=Math.cos(s),c=Math.sin(s),u=Ie(r,f,l,c)+Me(r,f);for(const y of[-1,1])for(const d of H.panes)d.poster||a.push(St(r+d.x*l-d.z*c,f+d.x*c+d.z*l,(d.side?l:-c)*y,(d.side?c:l)*y,d.width,u+H.bottom,u+H.top,d.density))}Mt(S,a),ae.clear();for(const s of S.children)s.count=0;ce=!1;for(const s of U)Et(s,_.indexOf(s),Math.hypot(s.x-e,s.z-t)<Ut),(o=s.shelter)!=null&&o.bench&&ae.add(s.code);qe(n),ke(!0);for(const s of S.children)s.visible=s.count>0,s.count&&(s.userData.fit(pt(s,_e)),K(s.instanceMatrix,s.count),K(s.instanceColor,s.count),K(s.geometry.attributes.kind,s.count))}const ts=Object.freeze(Object.defineProperty({__proto__:null,benchVisible:Gt,cancelStopLabels:Dt,installStops:zt,primeStops:jt,refreshStopBoard:Ot,updateStops:Pe},Symbol.toStringTag,{value:"Module"}));export{Ht as a,v as f,es as p,Ot as r,ts as s};
