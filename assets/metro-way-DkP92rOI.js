const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/metro-hall-SB4kvr3S.js","assets/core-sJdwnwAa.js","assets/kauppatori-rXmb8GeW.js","assets/three-D5RApjs3.js","assets/card-only-RD6dG7wJ.js","assets/station-halls-DwPitYmp.js","assets/metro-FcHrbAX-.js","assets/vehicle-datum-8pNTZlu3.js","assets/index-BAE2Gb9z.js","assets/broad-list-DLXZt6yF.js","assets/portrait-sheet-DWIKlaSv.js","assets/index-CXU-7X4V.css","assets/metro-cabin-Do4OYosv.js","assets/metro-leaves-B3eC8GLL.js","assets/metro-way-Buae0rSP.js","assets/great-hall-Cfa-2RFp.js","assets/street-life-CqPZC9zx.js","assets/hall-folk-CuCQ17kn.js","assets/walk-cycle-j9iVgADk.js","assets/street-random-BXc0GSDN.js","assets/footpath-B6mpATU0.js"])))=>i.map(i=>d[i]);
import{ce as Pe,bg as Te,$ as Be,cq as Ce,cp as Ae,B as ae,ag as W,af as pe,D as Me,a as Ie,V as te,ah as Y,F as fe,f as he,cl as Oe,M as Ue,ci as We}from"./core-sJdwnwAa.js";import{H as Ge,F as Ve,m as He,aa as Je}from"./kauppatori-rXmb8GeW.js";import{p as me}from"./card-only-RD6dG7wJ.js";import{h as $,c as se,p as X,f as Z,s as H,g as re,i as A,a as F,b as J,l as j,j as S,d as we,k as ne,e as Ke,w as Ne,r as Ye}from"./metro-way-Buae0rSP.js";import{O as Ze,aN as Qe,cl as Xe,b6 as ve,cm as ge,ch as B,d7 as et,bI as tt}from"./index-BAE2Gb9z.js";import{t as xe,s as at}from"./great-hall-Cfa-2RFp.js";import{p as ie}from"./street-life-CqPZC9zx.js";import{s as ye,c as be,t as ot,p as st}from"./hall-folk-CuCQ17kn.js";import{s as rt,l as nt}from"./street-random-BXc0GSDN.js";import{r as it,n as lt,f as ct,b as ft}from"./footpath-B6mpATU0.js";import{s as dt}from"./walk-cycle-j9iVgADk.js";const pt=1024,mt=360,ut=2.9224,ht={width:pt,height:mt,peak:ut},v={floor:0,wall:1,ceiling:2,beam:3,lamp:4,steel:5,rubber:6,stone:7,column:9,brown:10,ribbed:11,vault:12,tread:15,rock:16},wt=`


uniform vec4 ends[2],belts[2];
attribute vec4 lane,step,chart;
float drop(int k,float u){return ends[k].z-(ends[k].z-ends[k].w)*clamp((ends[k].x-belts[k].x-u)/belts[k].y,0.,1.);}
void tread(out vec3 place,out vec3 normal,out vec2 spot,out float along){
int k=int(lane.x+.5);float deep=belts[k].z,all=ends[k].x-ends[k].y;
float j=step.x+lane.y*belts[k].w,s=clamp((j+step.y)*deep,0.,all);

float own=clamp((j+.5+step.w)*deep,0.,all);
place=vec3(ends[k].x-s,drop(k,ends[k].x-own),lane.z+step.z*lane.w);
along=step.y;
normal=abs(step.y-1.)<.5&&step.w>=0.&&chart.x<0.?vec3(-1.,0.,0.):vec3(0.,1.,0.);
vec4 c=abs(chart);
spot=vec2(c.x+.5+(step.z*.5+.5)*(c.z-1.),c.y+.5+s/all*(c.w-1.));
}`,vt=`
uniform vec2 lightSize;uniform vec3 colours[18];
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
#ifdef TREADS
${wt}
#else
attribute vec2 lit;attribute float finish;
#endif
void main(){
#ifdef TREADS
tread(at,facing,spot,nose);kind=${v.tread}.;
#else
at=position;facing=normal;spot=lit;kind=finish;nose=0.;
#endif
spot/=lightSize;tone=colours[int(kind+.5)];
gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(at,1.);
}`,g=t=>t.toFixed(3),le=({west:t,east:e,north:a,south:o})=>`vec4(${[t,e,a,o].map(g).join(",")})`,gt=`
uniform sampler2D baked,minerals;uniform float peak;uniform vec3 eyeAt;
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
bool within(vec2 p,vec4 b){return p.x>b.x&&p.x<b.y&&p.y>b.z&&p.y<b.w;}

float rows(vec2 q,vec4 across,vec3 along,float blur){
float w=abs(mod(q.y-across.x+.5*across.y,across.y)-.5*across.y)-across.z,u=mod(q.x-along.x,along.y);
float side=1.-smoothstep(-.5*blur,.5*blur,w),run=smoothstep(-.5*blur,.5*blur,min(u,along.z-u));
return side*run*min(1.,2.4*across.z/blur+.25);
}

vec3 mirrored(vec3 p,vec3 r){
float top=2.05;vec4 across=vec4(${g(se.north+.9)},1.675,.1,0.);vec3 along=vec3(${g(se.west+2.75)},4.2,2.9);
vec4 room=${le(se)};
if(p.y>-.9){top=3.33;across=vec4(${g(X.north+1.5)},2.8,.07,0.);along=vec3(${g(X.west+.6)},3.1,2.5);room=${le(X)};}
else if(p.y>-3.){top=2.14;across=vec4(${g(Z.north+1.8)},4.2,.08,0.);along=vec3(${g(Z.west+1.2)},3.6,2.6);room=${le(Z)};}
else if(p.y<-20.){top=-18.86;across=vec4(${g(H.north+1.6)},2.55,.07,0.);along=vec3(${g($.west+.8)},9.,3.5);room=vec4(-140.,${g($.foot)},${g(H.north)},${g(H.south)});}
float t=(top-p.y)/max(.02,r.y);vec2 q=p.xz+r.xz*t;
vec3 dim=vec3(.20,.20,.195);
if(!within(q,room))return dim*1.3;
return mix(dim*.55,vec3(1.5,1.52,1.5),rows(q,across,along,.05+.028*t));
}
void main(){
vec3 normal=normalize(facing),view=normalize(eyeAt-at),c=tone;
if(dot(normal,view)<0.)normal=-normal;
float far=length(eyeAt-at),near=1.-smoothstep(12.,40.,far),mirror=0.;
vec3 w=abs(normal);
vec2 flat2=w.y>.7?at.xz:w.x>w.z?at.zy:at.xy;
float grain=texture2D(minerals,flat2/1.9).r-.5,cloud=texture2D(minerals,flat2/17.).r-.5;
float v=texture2D(baked,spot).r;vec3 light=vec3(1.,.985,.95)*v*v*peak;

light*=1.32/(.55+max(light.r,light.b));
if(kind==${v.floor}.){

vec2 slab=at.xz/.3,aa=max(vec2(.001),fwidth(slab)),cut=abs(fract(slab)-.5);
float each=textureLod(minerals,(floor(slab)+.5)/256.,0.).r-.5,speck=texture2D(minerals,at.xz*2.3).r-.5;
vec2 line=smoothstep(.5-.008-aa,vec2(.5),cut);
float joint=max(line.x,line.y)*(1.-smoothstep(.3,.9,max(aa.x,aa.y)));
if(at.y<-4.&&at.y>-5.){
vec2 q=at.xz-vec2(${g(re.u)},${g(re.w)});float r=length(q)/${g(re.radius)};
if(r<1.05){
float blur=max(.002,fwidth(r)),turn=atan(q.y,q.x)/.785398,ray=abs(fract(turn+.5)-.5)*2.,longer=mod(floor(turn+.5),2.);

float reach=mix(1.,.72,longer),edge=reach*(1.-ray*1.35)-r+.12*(1.-ray);
float ringed=1.-smoothstep(.0,blur,abs(r-.62)-.10);
c=mix(c,vec3(.50,.51,.52),.75*(1.-smoothstep(.80-blur,.80+blur,r)));
c=mix(c,vec3(.36,.37,.385),.6*ringed);
c=mix(c,fract(turn+.5)<.5?vec3(.15,.155,.165):vec3(.30,.31,.325),smoothstep(-blur,blur,edge)*smoothstep(.16,.16+blur,r));
joint*=.4;
}
}
c*=1.+.07*each+.20*speck*near+.10*cloud;c*=1.-.24*joint;
mirror=(1.-.7*joint)*(.8+.5*cloud);
}else if(kind==${v.wall}.){

vec2 panel=vec2(flat2.x/.9,flat2.y/.6),aa=max(vec2(.001),fwidth(panel)),cut=abs(fract(panel)-.5);
vec2 line=smoothstep(.5-vec2(.006,.005)-aa,vec2(.5),cut);
float each=textureLod(minerals,(floor(panel)+.5)/256.,0.).r-.5;
c*=1.+.05*each+.05*cloud;c*=1.-.38*max(line.x,line.y)*(1.-smoothstep(.2,.7,max(aa.x,aa.y)));mirror=.6;
}else if(kind==${v.ceiling}.){
float slat=abs(fract(at.z/.2)-.5),aa=max(.001,fwidth(at.z/.2));
c*=1.-.6*smoothstep(.36-aa,.42,slat)*(1.-smoothstep(.2,.7,aa));
}else if(kind==${v.vault}.){
float seam=abs(fract(at.x/1.55)-.5),aa=max(.001,fwidth(at.x/1.55));
c*=1.-.35*smoothstep(.494-aa,.5,seam)*(1.-smoothstep(.2,.7,aa))+.04*cloud;
}else if(kind==${v.brown}.){

vec2 brick=flat2/vec2(.092,.13),aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5,fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
vec2 line=smoothstep(.46-aa,vec2(.5),cut);

float column=smoothstep(.12,.2,textureLod(minerals,vec2(floor(brick.x/3.)+.5,7.5)/256.,0.).r-.5)*step(.4,fract(floor(brick.y/9.)*.37+floor(brick.x/3.)*.61));
c*=1.+(.24*each-.2*column-.26*max(line.x,line.y))*fade+.12*cloud;mirror=.4;
}else if(kind==${v.ribbed}.){
float rib=fract((w.x>w.z?at.z:at.x)/.16),aa=fwidth((w.x>w.z?at.z:at.x)/.16);
c*=1.+.5*cos(rib*6.283)*(1.-smoothstep(.25,.8,aa));
}else if(kind==${v.rock}.){


float pit=texture2D(minerals,flat2*.9).r-.5,wash=texture2D(minerals,flat2/7.).r-.5,crumb=texture2D(minerals,flat2*.37+.31).r-.5;
float hole=smoothstep(.04,.30,.6*pit+.55*crumb+.35*grain),lit2=smoothstep(.02,.28,-.5*pit-.6*crumb);
c*=1.+(.7*grain+.35*lit2-.62*hole)*near+.35*cloud+.45*wash;
}else if(kind==${v.stone}.)c*=1.+.35*grain*near+.1*cloud;
else if(kind==${v.column}.)c*=1.+.05*grain*near;
else if(kind==${v.steel}.||kind==${v.rubber}.){c*=1.+.08*grain;mirror=kind==${v.steel}.?1.4:.6;}
else if(kind==${v.tread}.){
float comb=at.z/.0091,rib=abs(fract(comb)-.5)*2.,fine=1.-smoothstep(.3,.9,fwidth(comb));
c*=1.+.7*(rib-.5)*fine;

float soft=clamp(fwidth(nose),.015,.3);
if(normal.y>.5)c=mix(c,vec3(.80,.62,.12),smoothstep(.915-soft,.915+soft,nose)*(1.-smoothstep(16.,30.,far)));else c*=.55;
}
c*=light;
if(kind==${v.lamp}.)c=vec3(1.28,1.30,1.27);
#ifdef CLEAR
mirror=2.;c=vec3(.10,.12,.12);
#endif
if(mirror>0.){
vec3 r=reflect(-view,normal);float bare=1.-max(0.,dot(normal,view)),shine=mirror*(.05+.6*pow(bare,4.));
bool level=normal.y>.7;
vec3 seen=level?mirrored(at,normalize(vec3(r.x,abs(r.y),r.z)+vec3(.003,0.,.004)*grain*near)):vec3(.42,.42,.41)*(.55+.75*smoothstep(-.1,.75,r.y))*(.4+.6*min(1.,light.g));
if(kind==${v.steel}.)c=c*.55+seen*tone*.75;else c=mix(c,seen,min(.6,shine));
}

vec3 over=max(c-.78,0.);c=c-over+over/(1.+over*4.4);
gl_FragColor=vec4(c,1.);
#ifdef CLEAR
gl_FragColor.a=.10+.55*pow(1.-max(0.,dot(normal,view)),4.);
#endif
}`,xt=34,ce=t=>(we[t][0]+we[t][1])/2,O=A.lanes.find(({way:t})=>t>0).w,U=A.lanes.find(({way:t})=>t<0).w,N=F.lanes.find(({way:t})=>t>0).w,ke=F.lanes.filter(({way:t})=>t<0).map(({w:t})=>t),ze=[[-22.6,11.2],[-8,7.3],[3.5,11.3],[12,7.4],[-3,11.3]];function yt(t,e,a){const[o,r]=ze[t%ze.length],n=[o+2*e()-1,r],l=.5*e(),f=ke[t%ke.length],i=ce(f<34?0:f<36?1:4),c=[-105-9*e(),31.5+8*e()],s=[-50+14*e(),27+20*e()],y=J.open?[{walk:[[A.to-.1,O],[-28,O],[-38,32.5+7*e()],[-52,35.5+e()],[-59.5,N],[F.from+.1,N]]},{ride:F,w:N,way:1},{walk:[[F.to-.1,N],[-96.6,N],[-98.2,ce(3)],[-100.6,ce(3)],[-103,36],c]},{wait:15+90*e(),at:c,turn:e()<.5?0:Math.PI},{walk:[c,[-102.6,i],[-100.6,i],[-98.2,i],[-96.6,f],[F.to-.1,f]]},{ride:F,w:f,way:-1},{walk:[[F.from+.1,f],[-59.5,f],[-50,38.6+2*e()],[-36,37.5+3*e()],[-28.4,U],[A.to-.1,U]]}]:[{walk:[[A.to-.1,O],[-28,O],[-36,32.5+7*e()],s]},{wait:20+60*e(),at:s,turn:6*e()},{walk:[s,[-36,37.5+3*e()],[-28.4,U],[A.to-.1,U]]}],x=[{wait:8+40*e(),at:n,turn:r>9?Math.PI:0},{walk:[n,[-14.9-l,10.4],[-14.9-l,14],[-14.9-l,21],[-15-l,31],[-16.4,O],[A.from+.1,O]]},{ride:A,w:O,way:1},...y,{ride:A,w:U,way:-1},{walk:[[A.from+.1,U],[-16.2,U],[-13+l,32],[-12.7+l,21],[-12.7+l,14],[-12.7+l,10.4],n]}],u=1.15+.35*e();a.speed=u;const h=dt(a);let w=0;for(const p of x){if(p.walk){const m=ot(p.walk);p.path=ct({length:m.length,place:(k,b)=>st(m,k,b)},{find:kt,height:$e,speed:u,cycle:h})}p.lasts=p.path?p.path.lasts:p.ride?ft(p.ride):p.wait,p.starts=w,w+=p.lasts}return{legs:x,total:w,speed:u,shift:w*e()}}function $e([t,e]){return t<F.to?j.platform:t<A.to?j.compass:e<S.from+S.steps*S.tread/2?j.tunnel:j.deck}const bt={p:S.from+S.steps*S.tread,q:S.from,low:j.deck,high:j.tunnel,count:S.steps,first:0},kt=([t,e])=>t>S.west&&t<S.east?{flight:bt,a:e}:void 0;function zt(){let t,e;const a=[],o=[0,0],r=[0,0],n={u:0,y:0,settled:0},l=()=>Array.from({length:xt},(f,i)=>{const c=rt(nt([i,1982]));c();const s=Ze({attendance:Qe(i*7+3),locked:!0,ground:0,phase:c(),size:.92+.12*c(),skin:Math.sqrt(c()),hair:c(),choice:c(),coat:be[Math.floor(c()*be.length)]});return s.idles=c()<.6?ie.phone:ie.waiting,s.way=yt(i,c,s),s.stepping=lt(),s});return function(i,c){a.length=0,e!==J.open&&(e=J.open,t=l());for(const s of t){const{legs:y,total:x,speed:u,shift:h}=s.way,w=(i+h)%x;let p=y.length-1;for(;y[p].starts>w;)p--;const m=y[p],k=w-m.starts;let b,M,q=0,L=1,C,R=0;if(s.feet=void 0,m.path){const{length:_,along:d,step:D,place:z}=m.path,P=d(k);if(z(P,o),z(Math.min(_,P+.3),r),[b,M]=o,_-P<.3){const T=z(_-.3,r);q=b-T[0],L=M-T[1]}else q=r[0]-b,L=r[1]-M;C=D(P,s.feet=s.stepping),R=Math.min(ye(k/.6),ye((m.lasts-k)/.6)),s.phase=s.feet.phase}else if(m.ride)it(m.ride,m.way,k,i-k,n),b=n.u,C=n.y,M=m.w+.12*n.settled,q=-m.way,L=0;else{[b,M]=m.at,C=$e(m.at);const _=m.turn+.35*Math.sin(i*.05+h);q=Math.sin(_),L=Math.cos(_)}const Q=Math.hypot(q,L)||1,[G,I]=xe(b,M),[E,V]=xe(b+q/Q,M+L/Q),K=Math.atan2(E-G,V-I);s.dir=K,s.dx=Math.sin(K),s.dz=Math.cos(K),s.walk=R,s.rested=1-R,s.prop=R<.5&&!m.ride?s.idles:ie.none,s.vx=s.dx*u*R,s.vz=s.dz*u*R,s.px=s.ax=G,s.pz=s.az=I,s.y=C,s.ground=0,s.gaze=.4*Math.sin(i*.17+h)*(1-R),s.dt=0,s.time=i,s.wanted=s.attendance<c,a.push(s)}return a}}const At=[[.8,.795,.77],[.74,.745,.735],[.2,.2,.205],[.15,.15,.155],[1,1,1],[.52,.535,.54],[.035,.036,.038],[.46,.45,.435],[.5,.6,.6],[.74,.73,.7],[.29,.185,.12],[.115,.115,.12],[.72,.72,.7],[.125,.125,.13],[.85,.66,.12],[.16,.165,.17],[.4,.385,.36],[.42,.34,.13]].map(t=>new te(...t));async function Se(t){const e=await Ge(t);if(!e.ok)throw Error(t+" "+e.status);const a=await createImageBitmap(await e.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=me(new Pe(a));return o.format=Te,o.minFilter=o.magFilter=Be,o.generateMipmaps=o.flipY=!1,o.needsUpdate=!0,o}function Mt(t){const e=[],a=[],o=[],r=[];for(const l of t)for(let f=-1;f<=l.steps;f++){const{x:i,y:c,w:s,h:y}=l.chart;for(const x of[0,1]){const u=e.length/4;for(const[h,w]of x?[[1,0],[1,1]]:[[0,0],[1,0]])for(const p of[-1,1])e.push(l.flight,l.way,l.w,l.half),a.push(f,h,p,w),o.push(x?-Math.max(i,.001):i,c,s,y);r.push(u,u+2,u+1,u+1,u+2,u+3)}}const n=new ae;n.setAttribute("position",new W(new Uint8Array(e.length/4*3),3));for(const[l,f]of Object.entries({lane:e,step:a,chart:o}))n.setAttribute(l,new W(new Float32Array(f),4));return n.setIndex(r),n}function $t(t,e){const a=document.createElement("canvas"),o=a.getContext("2d");a.width=1024,a.height=128,o.fillStyle="#eef0ee",o.fillRect(0,0,1024,128),o.fillStyle="#d2182a",o.fillRect(0,0,1024,74),o.fillStyle="#fff",o.textBaseline="middle";const r=["bold 44px Arial","44px Arial"],n=[t,e].map((i,c)=>(o.font=r[c],o.measureText(i).width));let l=(1024-n[0]-32-n[1])/2;for(const[i,c]of[t,e].entries())o.font=r[i],o.fillText(c,l,39),l+=n[i]+32;const f=me(new Ae(a));return f.anisotropy=4,f}function Re(){const t=document.createElement("canvas"),e=t.getContext("2d");t.width=1024,t.height=384;const a=(r,n,l,f,i,c)=>{e.font=f,e.fillStyle=i,e.fillText(r,n,l,c)};e.textBaseline="middle";for(const r of[0,1,2])e.fillStyle="#eef0ee",e.fillRect(0,r*128,1024,128),e.fillStyle="#d2182a",e.fillRect(0,r*128,1024,74);a("Rautatientori",190,39,"bold 44px Arial","#fff"),a("Järnvägstorget",486,39,"44px Arial","#fff"),a("Central Railway Station",795,40,"italic 30px Arial","#fff",220),a("Metro",100,167,"bold 46px Arial","#fff"),a("Rautatientori  Järnvägstorget",262,167,"38px Arial","#fff"),e.fillStyle="#fff",e.fillRect(16,138,58,54),a("M",23,167,"bold 50px Arial","#d2182a"),a("↓",26,229,"bold 44px Arial","#17305a"),a("Ulos",100,295,"bold 46px Arial","#fff"),a("Ut   Exit",218,295,"44px Arial","#fff");for(const[r,n]of["K","L"].entries())e.fillStyle="#17305a",e.fillRect(100+r*74,336,58,44),a(n,116+r*74,360,"bold 36px Arial","#fff");a("↑",26,359,"bold 44px Arial","#17305a");const o=me(new Ae(t));return o.anisotropy=4,o}function St(t,e){const a=[],o=[],r=[];for(const{at:l,way:[f,i],size:[c,s],row:y,part:[x,u]=[0,1]}of t){const h=a.length/3;for(const[w,p]of[[0,0],[1,0],[1,1],[0,1]])a.push(l[0]+f*c*w,l[1]+s*p,l[2]+i*c*w),o.push(x+(u-x)*w,1-(y+1-p)/e);r.push(h,h+1,h+2,h,h+2,h+3)}const n=new ae;return n.setAttribute("position",new fe(a,3)),n.setAttribute("uv",new fe(o,2)),n.setIndex(r),n}const _e=(t=null,e)=>Ve(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-oUZqesfo.js",import.meta.url),{type:"module"}),t&&{rails:t,station:e},t?[t]:[]);function de(t,e=t.inner){const a=new ae;return a.setAttribute("position",new W(t.position,3)),a.setAttribute("normal",new W(t.normal,3,!0)),a.setAttribute("lit",new W(t.lit,2)),a.setAttribute("finish",new W(t.ids,1)),a.setIndex(new W(t.index.slice(0,e),1)),a.computeBoundingSphere(),a}const De=(t,e,a,o,r,n={})=>({minerals:Xe,baked:{value:t},peak:{value:e.peak},lightSize:{value:new Ie(e.width,e.height)},eyeAt:{value:a},colours:{value:At.map((l,f)=>n[f]?new te(...n[f]):l)},belts:{value:o},ends:{value:r}}),ee=(t,e={},a=!1)=>new pe({vertexShader:vt,fragmentShader:gt,uniforms:t,defines:e,transparent:a,depthWrite:!a,side:Me}),Fe=(t,e,a=3)=>new Y(St(t,a),new pe({uniforms:{picture:{value:e}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}"}));function je(t=[{u:$.west+.12,w:($.panes[0]+$.panes[1])/2,half:($.panes[1]-$.panes[0])/2,height:2.6}]){const e=new ae,a=j.platform;return e.setAttribute("position",new fe(t.flatMap(({u:o,w:r,half:n,height:l})=>[o,a,r-n,o,a,r+n,o,a+l,r+n,o,a+l,r-n]),3)),e.setIndex(t.flatMap((o,r)=>[0,1,2,0,2,3].map(n=>4*r+n))),new Y(e,new pe({vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}",side:Me}))}function qe({x:t,z:e,yaw:a}=at,o=0){const r=new Ce;return r.position.set(t,o,e),r.rotation.y=a,r.updateMatrixWorld(!0),r}async function Rt(t,e,a){const[{solid:o,clear:r,treads:n,signs:l},f]=await Promise.all([_e(),Se("/metro-way-light.webp")]),i=qe(),c=new te,s=ne.map(d=>new he(d.flat,d.run,d.depth,0)),y=De(f,ht,c,s,ne.map(d=>new he(d.from,d.to,d.high,d.low)));i.add(new Y(de(o),ee(y)),new Y(de(r),ee(y,{CLEAR:!0},!0)));const[x]=i.children,{attributes:u,index:h}=x.geometry;He(x,Je(u.position.array,3,h.array),void 0,!0),x.userData.goesBelow=!0;const w=new Y(Mt(n),ee(y,{TREADS:!0})),p=i.children[0].geometry.boundingSphere,m=new Oe(new te($.west,j.platform+2,H.middle),5),k=Re(),b=Fe(l,k),M=je();i.add(w,b,M);const q=[i.children[0],i.children[1],w,b];await ve(),t.initTexture(f),await ve(),t.initTexture(k),await ge(t,i.children,e,1,a);const L=new Ue().copy(i.matrixWorld).invert(),C=zt(),R=[],Q=d=>!Ye(c.y,d.y),G={inside:!1,speed:0,tunnel:1,hall:1,crowd:.35,escalators:Ke};let I,E=!1,V;function K(){V=We(async()=>{const{platformHall:d}=await import("./metro-hall-SB4kvr3S.js");return{platformHall:d}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])).then(({platformHall:d})=>d(D=>{const z=[];for(const P of D)P.traverse(T=>{T.isMesh&&z.push(T)});return ge(t,z,e,1,a)})),V.catch(d=>{console.warn("Platform hall unavailable",d),setTimeout(()=>{V=void 0},2e4)})}function _(){B.walk(!1),B.sheltered=!1,B.place=void 0}return{group:i,open(){B.add(i),J.way={update:(...d)=>this.update(...d),people:C},I=tt({...Ne,people:(d,D,z)=>E?C(D,z).filter(Q):R})},update(d,D){c.copy(d).applyMatrix4(L);const{x:z,y:P,z:T}=c,Le=P<j.platform+3&&(z<$.west-.5||T<H.north-.5||T>H.south+.5||z>$.east);for(const{geometry:oe}of q)oe.boundingSphere=Le?m:p;M.visible=!J.open,E=d.y<3.6&&et(d.x,d.z,d.y)>-1/0,E&&!V&&K();const ue=E&&c.z>X.north+.4;B.walk(ue),B.sheltered=E,G.tunnel=ue?1:.6,G.hall=c.x<Z.east+.1&&c.z>Z.north?1:.6,B.place=E?G:void 0,ne.forEach((oe,Ee)=>{s[Ee].w=D/oe.seconds%1})},away:_,release(){I==null||I(),J.way=void 0,_(),B.remove(i),f.dispose(),k.dispose();for(const{geometry:d,material:D}of i.children)d.dispose(),D.dispose()}}}const It=Object.freeze(Object.defineProperty({__proto__:null,lightMap:Se,metroMeshes:_e,metroWay:Rt,namePicture:$t,partGeometry:de,signPicture:Re,signPlates:Fe,slats:je,stationGroup:qe,wayMaterial:ee,wayUniforms:De},Symbol.toStringTag,{value:"Module"}));export{Re as a,De as b,Fe as c,je as d,It as e,v as f,Se as l,_e as m,$t as n,de as p,qe as s,ee as w};
