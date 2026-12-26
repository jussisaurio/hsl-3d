const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/metro-hall-DQTBkSBk.js","assets/core-ChOuTcgi.js","assets/kauppatori-DJK6V4Qk.js","assets/three-CDJVdr04.js","assets/card-only-RD6dG7wJ.js","assets/hakaniemi-way-55I3Od6m.js","assets/index-DOAbI_DR.js","assets/broad-list-C_Dn5mp3.js","assets/vehicle-datum-Cws8wCYW.js","assets/carriage-materials-pilaA_pG.js","assets/index-CXU-7X4V.css","assets/footpath-CLa-FWqZ.js","assets/hall-folk-BsrveKwA.js","assets/shelter-life-Dkp_eykO.js","assets/pedestrian-rig-jLGnYWnM.js","assets/report-window-2e3cH3vY.js","assets/street-life-CqPZC9zx.js","assets/walk-cycle-CmTDh4BL.js","assets/street-random-BXc0GSDN.js","assets/station-halls-nFWeJXE-.js","assets/metro-Bqh2XIwX.js","assets/metro-cabin-BjjdvfT0.js","assets/metro-leaves-B3eC8GLL.js"])))=>i.map(i=>d[i]);
import{ce as Ee,bg as Ie,$ as Te,cr as We,a as Ue,V as te,cq as Ae,B as ae,ag as V,af as pe,D as $e,F as fe,ah as X,f as we,cm as Ge,M as Ve,ci as Oe}from"./core-ChOuTcgi.js";import{F as Je,G as me,m as He,a0 as Ye}from"./kauppatori-DJK6V4Qk.js";import{p as ue}from"./card-only-RD6dG7wJ.js";import{c as se,p as Z,d as N,e as J,h as $,r as re,g as M,i as D,j as H,k as Ke,n as Xe,l as F,m as S,f as Ne,o as Qe,q as ve,t as ne,u as Ze,w as et,v as tt}from"./footpath-CLa-FWqZ.js";import{c1 as at,aV as ge,c2 as xe,aW as B,aY as ot,aX as st}from"./index-DOAbI_DR.js";import{s as ye,t as be,c as ke,k as rt,p as nt,f as it}from"./hall-folk-BsrveKwA.js";import{p as lt,a as ct}from"./shelter-life-Dkp_eykO.js";import{p as ie}from"./street-life-CqPZC9zx.js";import{s as ft,l as dt}from"./street-random-BXc0GSDN.js";import{s as pt}from"./walk-cycle-CmTDh4BL.js";const mt=1024,ut=360,ht=2.9224,wt={width:mt,height:ut,peak:ht},v={floor:0,wall:1,ceiling:2,beam:3,lamp:4,steel:5,rubber:6,stone:7,glass:8,column:9,brown:10,ribbed:11,vault:12,dark:13,edge:14,tread:15,rock:16,guard:17},vt=`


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
}`,gt=`
uniform vec2 lightSize;uniform vec3 colours[18];
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
#ifdef TREADS
${vt}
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
}`,g=e=>e.toFixed(3),le=({west:e,east:t,north:a,south:o})=>`vec4(${[e,t,a,o].map(g).join(",")})`,xt=`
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
if(p.y>-.9){top=3.33;across=vec4(${g(Z.north+1.5)},2.8,.07,0.);along=vec3(${g(Z.west+.6)},3.1,2.5);room=${le(Z)};}
else if(p.y>-3.){top=2.14;across=vec4(${g(N.north+1.8)},4.2,.08,0.);along=vec3(${g(N.west+1.2)},3.6,2.6);room=${le(N)};}
else if(p.y<-20.){top=-18.86;across=vec4(${g(J.north+1.6)},2.55,.07,0.);along=vec3(${g($.west+.8)},9.,3.5);room=vec4(-140.,${g($.foot)},${g(J.north)},${g(J.south)});}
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
}`,yt=34,ce=e=>(ve[e][0]+ve[e][1])/2,U=M.lanes.find(({way:e})=>e>0).w,G=M.lanes.find(({way:e})=>e<0).w,K=D.lanes.find(({way:e})=>e>0).w,ze=D.lanes.filter(({way:e})=>e<0).map(({w:e})=>e),Me=[[-22.6,11.2],[-8,7.3],[3.5,11.3],[12,7.4],[-3,11.3]];function bt(e,t,a){const[o,r]=Me[e%Me.length],n=[o+2*t()-1,r],l=.5*t(),c=ze[e%ze.length],i=ce(c<34?0:c<36?1:4),f=[-105-9*t(),31.5+8*t()],s=[-50+14*t(),27+20*t()],y=H.open?[{walk:[[M.to-.1,U],[-28,U],[-38,32.5+7*t()],[-52,35.5+t()],[-59.5,K],[D.from+.1,K]]},{ride:D,w:K,way:1},{walk:[[D.to-.1,K],[-96.6,K],[-98.2,ce(3)],[-100.6,ce(3)],[-103,36],f]},{wait:15+90*t(),at:f,turn:t()<.5?0:Math.PI},{walk:[f,[-102.6,i],[-100.6,i],[-98.2,i],[-96.6,c],[D.to-.1,c]]},{ride:D,w:c,way:-1},{walk:[[D.from+.1,c],[-59.5,c],[-50,38.6+2*t()],[-36,37.5+3*t()],[-28.4,G],[M.to-.1,G]]}]:[{walk:[[M.to-.1,U],[-28,U],[-36,32.5+7*t()],s]},{wait:20+60*t(),at:s,turn:6*t()},{walk:[s,[-36,37.5+3*t()],[-28.4,G],[M.to-.1,G]]}],x=[{wait:8+40*t(),at:n,turn:r>9?Math.PI:0},{walk:[n,[-14.9-l,10.4],[-14.9-l,14],[-14.9-l,21],[-15-l,31],[-16.4,U],[M.from+.1,U]]},{ride:M,w:U,way:1},...y,{ride:M,w:G,way:-1},{walk:[[M.from+.1,G],[-16.2,G],[-13+l,32],[-12.7+l,21],[-12.7+l,14],[-12.7+l,10.4],n]}],u=1.15+.35*t();a.speed=u;const h=pt(a);let w=0;for(const p of x){if(p.walk){const m=rt(p.walk);p.path=Ne({length:m.length,place:(k,b)=>nt(m,k,b)},{find:zt,height:Se,speed:u,cycle:h})}p.lasts=p.path?p.path.lasts:p.ride?Qe(p.ride):p.wait,p.starts=w,w+=p.lasts}return{legs:x,total:w,speed:u,shift:w*t()}}function Se([e,t]){return e<D.to?F.platform:e<M.to?F.compass:t<S.from+S.steps*S.tread/2?F.tunnel:F.deck}const kt={p:S.from+S.steps*S.tread,q:S.from,low:F.deck,high:F.tunnel,count:S.steps,first:0},zt=([e,t])=>e>S.west&&e<S.east?{flight:kt,a:t}:void 0;function Mt(){let e,t;const a=[],o=[0,0],r=[0,0],n={u:0,y:0,settled:0},l=()=>Array.from({length:yt},(c,i)=>{const f=ft(dt([i,1982]));f();const s=lt({attendance:ct(i*7+3),locked:!0,ground:0,phase:f(),size:.92+.12*f(),skin:Math.sqrt(f()),hair:f(),choice:f(),coat:ke[Math.floor(f()*ke.length)]});return s.idles=f()<.6?ie.phone:ie.waiting,s.way=bt(i,f,s),s.stepping=Xe(),s});return function(i,f){a.length=0,t!==H.open&&(t=H.open,e=l());for(const s of e){const{legs:y,total:x,speed:u,shift:h}=s.way,w=(i+h)%x;let p=y.length-1;for(;y[p].starts>w;)p--;const m=y[p],k=w-m.starts;let b,A,L=0,C=1,I,R=0;if(s.feet=void 0,m.path){const{length:_,along:d,step:j,place:z}=m.path,P=d(k);if(z(P,o),z(Math.min(_,P+.3),r),[b,A]=o,_-P<.3){const E=z(_-.3,r);L=b-E[0],C=A-E[1]}else L=r[0]-b,C=r[1]-A;I=j(P,s.feet=s.stepping),R=Math.min(ye(k/.6),ye((m.lasts-k)/.6)),s.phase=s.feet.phase}else if(m.ride)Ke(m.ride,m.way,k,i-k,n),b=n.u,I=n.y,A=m.w+.12*n.settled,L=-m.way,C=0;else{[b,A]=m.at,I=Se(m.at);const _=m.turn+.35*Math.sin(i*.05+h);L=Math.sin(_),C=Math.cos(_)}const Q=Math.hypot(L,C)||1,[T,W]=be(b,A),[q,O]=be(b+L/Q,A+C/Q),Y=Math.atan2(q-T,O-W);s.dir=Y,s.dx=Math.sin(Y),s.dz=Math.cos(Y),s.walk=R,s.rested=1-R,s.prop=R<.5&&!m.ride?s.idles:ie.none,s.vx=s.dx*u*R,s.vz=s.dz*u*R,s.px=s.ax=T,s.pz=s.az=W,s.y=I,s.ground=0,s.gaze=.4*Math.sin(i*.17+h)*(1-R),s.dt=0,s.time=i,s.wanted=s.attendance<f,a.push(s)}return a}}const At=[[.8,.795,.77],[.74,.745,.735],[.2,.2,.205],[.15,.15,.155],[1,1,1],[.52,.535,.54],[.035,.036,.038],[.46,.45,.435],[.5,.6,.6],[.74,.73,.7],[.29,.185,.12],[.115,.115,.12],[.72,.72,.7],[.125,.125,.13],[.85,.66,.12],[.16,.165,.17],[.4,.385,.36],[.42,.34,.13]].map(e=>new te(...e));async function Re(e){const t=await Je(e);if(!t.ok)throw Error(e+" "+t.status);const a=await createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=ue(new Ee(a));return o.format=Ie,o.minFilter=o.magFilter=Te,o.generateMipmaps=o.flipY=!1,o.needsUpdate=!0,o}function _e(e){const t=[],a=[],o=[],r=[];for(const l of e)for(let c=-1;c<=l.steps;c++){const{x:i,y:f,w:s,h:y}=l.chart;for(const x of[0,1]){const u=t.length/4;for(const[h,w]of x?[[1,0],[1,1]]:[[0,0],[1,0]])for(const p of[-1,1])t.push(l.flight,l.way,l.w,l.half),a.push(c,h,p,w),o.push(x?-Math.max(i,.001):i,f,s,y);r.push(u,u+2,u+1,u+1,u+2,u+3)}}const n=new ae;n.setAttribute("position",new V(new Uint8Array(t.length/4*3),3));for(const[l,c]of Object.entries({lane:t,step:a,chart:o}))n.setAttribute(l,new V(new Float32Array(c),4));return n.setIndex(r),n}function $t(e,t){const a=document.createElement("canvas"),o=a.getContext("2d");a.width=1024,a.height=128,o.fillStyle="#eef0ee",o.fillRect(0,0,1024,128),o.fillStyle="#d2182a",o.fillRect(0,0,1024,74),o.fillStyle="#fff",o.textBaseline="middle";const r=["bold 44px Arial","44px Arial"],n=[e,t].map((i,f)=>(o.font=r[f],o.measureText(i).width));let l=(1024-n[0]-32-n[1])/2;for(const[i,f]of[e,t].entries())o.font=r[i],o.fillText(f,l,39),l+=n[i]+32;const c=ue(new Ae(a));return c.anisotropy=4,c}function je(){const e=document.createElement("canvas"),t=e.getContext("2d");e.width=1024,e.height=384;const a=(r,n,l,c,i,f)=>{t.font=c,t.fillStyle=i,t.fillText(r,n,l,f)};t.textBaseline="middle";for(const r of[0,1,2])t.fillStyle="#eef0ee",t.fillRect(0,r*128,1024,128),t.fillStyle="#d2182a",t.fillRect(0,r*128,1024,74);a("Rautatientori",190,39,"bold 44px Arial","#fff"),a("Järnvägstorget",486,39,"44px Arial","#fff"),a("Central Railway Station",795,40,"italic 30px Arial","#fff",220),a("Metro",100,167,"bold 46px Arial","#fff"),a("Rautatientori  Järnvägstorget",262,167,"38px Arial","#fff"),t.fillStyle="#fff",t.fillRect(16,138,58,54),a("M",23,167,"bold 50px Arial","#d2182a"),a("↓",26,229,"bold 44px Arial","#17305a"),a("Ulos",100,295,"bold 46px Arial","#fff"),a("Ut   Exit",218,295,"44px Arial","#fff");for(const[r,n]of["K","L"].entries())t.fillStyle="#17305a",t.fillRect(100+r*74,336,58,44),a(n,116+r*74,360,"bold 36px Arial","#fff");a("↑",26,359,"bold 44px Arial","#17305a");const o=ue(new Ae(e));return o.anisotropy=4,o}function St(e,t){const a=[],o=[],r=[];for(const{at:l,way:[c,i],size:[f,s],row:y,part:[x,u]=[0,1]}of e){const h=a.length/3;for(const[w,p]of[[0,0],[1,0],[1,1],[0,1]])a.push(l[0]+c*f*w,l[1]+s*p,l[2]+i*f*w),o.push(x+(u-x)*w,1-(y+1-p)/t);r.push(h,h+1,h+2,h,h+2,h+3)}const n=new ae;return n.setAttribute("position",new fe(a,3)),n.setAttribute("uv",new fe(o,2)),n.setIndex(r),n}const Be=(e=null,t)=>me(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-CBMakyBI.js",import.meta.url),{type:"module"}),e&&{rails:e,station:t},e?[e]:[]),Rt=(e,t)=>me(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-CBMakyBI.js",import.meta.url),{type:"module"}),{rails:e,crossing:t},[e]),_t=e=>me(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-CBMakyBI.js",import.meta.url),{type:"module"}),{wayUp:e},[]);function de(e,t=e.inner){const a=new ae;return a.setAttribute("position",new V(e.position,3)),a.setAttribute("normal",new V(e.normal,3,!0)),a.setAttribute("lit",new V(e.lit,2)),a.setAttribute("finish",new V(e.ids,1)),a.setIndex(new V(e.index.slice(0,t),1)),a.computeBoundingSphere(),a}const De=(e,t,a,o,r,n={})=>({minerals:at,baked:{value:e},peak:{value:t.peak},lightSize:{value:new Ue(t.width,t.height)},eyeAt:{value:a},colours:{value:At.map((l,c)=>n[c]?new te(...n[c]):l)},belts:{value:o},ends:{value:r}}),ee=(e,t={},a=!1)=>new pe({vertexShader:gt,fragmentShader:xt,uniforms:e,defines:t,transparent:a,depthWrite:!a,side:$e}),Fe=(e,t,a=3)=>new X(St(e,a),new pe({uniforms:{picture:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}"}));function Le(e=[{u:$.west+.12,w:($.panes[0]+$.panes[1])/2,half:($.panes[1]-$.panes[0])/2,height:2.6}]){const t=new ae,a=F.platform;return t.setAttribute("position",new fe(e.flatMap(({u:o,w:r,half:n,height:l,y:c=a})=>[o,c,r-n,o,c,r+n,o,c+l,r+n,o,c+l,r-n]),3)),t.setIndex(e.flatMap((o,r)=>[0,1,2,0,2,3].map(n=>4*r+n))),new X(t,new pe({vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}",side:$e}))}function Ce({x:e,z:t,yaw:a}=it,o=0){const r=new We;return r.position.set(e,o,t),r.rotation.y=a,r.updateMatrixWorld(!0),r}async function jt(e,t,a){const[{solid:o,clear:r,treads:n,signs:l},c]=await Promise.all([Be(),Re("/metro-way-light.webp")]),i=Ce(),f=new te,s=ne.map(d=>new we(d.flat,d.run,d.depth,0)),y=De(c,wt,f,s,ne.map(d=>new we(d.from,d.to,d.high,d.low)));i.add(new X(de(o),ee(y)),new X(de(r),ee(y,{CLEAR:!0},!0)));const[x]=i.children,{attributes:u,index:h}=x.geometry;He(x,Ye(u.position.array,3,h.array),void 0,!0),x.userData.goesBelow=!0;const w=new X(_e(n),ee(y,{TREADS:!0})),p=i.children[0].geometry.boundingSphere,m=new Ge(new te($.west,F.platform+2,J.middle),5),k=je(),b=Fe(l,k),A=Le();i.add(w,b,A);const L=[i.children[0],i.children[1],w,b];await ge(),e.initTexture(c),await ge(),e.initTexture(k),await xe(e,i.children,t,1,a);const C=new Ve().copy(i.matrixWorld).invert(),I=Mt(),R=[],Q=d=>!tt(f.y,d.y),T={inside:!1,speed:0,tunnel:1,hall:1,crowd:.35,escalators:Ze};let W,q=!1,O;function Y(){O=Oe(async()=>{const{platformHall:d}=await import("./metro-hall-DQTBkSBk.js");return{platformHall:d}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22])).then(({platformHall:d})=>d(j=>{const z=[];for(const P of j)P.traverse(E=>{E.isMesh&&z.push(E)});return xe(e,z,t,1,a)})),O.catch(d=>{console.warn("Platform hall unavailable",d),setTimeout(()=>{O=void 0},2e4)})}function _(){B.place===T&&(B.walk(!1),B.sheltered=!1,B.place=void 0)}return{group:i,open(){B.add(i),H.way={update:(...d)=>this.update(...d),people:I},W=st({...et,people:(d,j,z)=>q?I(j,z).filter(Q):R})},update(d,j){f.copy(d).applyMatrix4(C);const{x:z,y:P,z:E}=f,qe=P<F.platform+3&&(z<$.west-.5||E<J.north-.5||E>J.south+.5||z>$.east);for(const{geometry:oe}of L)oe.boundingSphere=qe?m:p;A.visible=!H.open,q=d.y<3.6&&ot(d.x,d.z,d.y)>-1/0,q&&!O&&Y();const he=q&&f.z>Z.north+.4;B.walk(he),B.sheltered=q,T.tunnel=he?1:.6,T.hall=f.x<N.east+.1&&f.z>N.north?1:.6,B.place=q?T:void 0,ne.forEach((oe,Pe)=>{s[Pe].w=j/oe.seconds%1})},away:_,release(){W==null||W(),H.way=void 0,_(),B.remove(i),c.dispose(),k.dispose();for(const{geometry:d,material:j}of i.children)d.dispose(),j.dispose()}}}const Wt=Object.freeze(Object.defineProperty({__proto__:null,crossingParts:Rt,lightMap:Re,metroMeshes:Be,metroWay:jt,namePicture:$t,partGeometry:de,signPicture:je,signPlates:Fe,slats:Le,stationGroup:Ce,stepGeometry:_e,wayMaterial:ee,wayUniforms:De,wayUpMeshes:_t},Symbol.toStringTag,{value:"Module"}));export{De as a,ee as b,_e as c,Le as d,Fe as e,Rt as f,je as g,v as h,Wt as i,Re as l,Be as m,$t as n,de as p,Ce as s,_t as w};
