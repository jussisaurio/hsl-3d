const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/metro-hall-BlYxsC_F.js","assets/core-ChOuTcgi.js","assets/kauppatori-CqCvNlGX.js","assets/three-DVntXMBe.js","assets/card-only-RD6dG7wJ.js","assets/hakaniemi-way-BiMYpcLW.js","assets/index-DXBZlxdy.js","assets/broad-list-C_Dn5mp3.js","assets/vehicle-datum-Cws8wCYW.js","assets/carriage-materials-pilaA_pG.js","assets/index-CXU-7X4V.css","assets/footpath-CKyPV9uV.js","assets/hall-folk-B9qxezhC.js","assets/shelter-life-BkrqDiJF.js","assets/pedestrian-rig-jLGnYWnM.js","assets/report-window-LXOsr4Gu.js","assets/street-life-CqPZC9zx.js","assets/walk-cycle-Bk6uD4e7.js","assets/street-random-BXc0GSDN.js","assets/station-halls-DSa7pwTy.js","assets/metro-Bqh2XIwX.js","assets/metro-cabin-C56ON_fx.js","assets/metro-leaves-B3eC8GLL.js"])))=>i.map(i=>d[i]);
import{ce as Ie,bg as Te,$ as We,cr as Ue,a as Ge,V as ae,cq as $e,B as oe,ag as W,af as me,D as Se,F as de,ah as K,f as ve,cm as Oe,M as Ve,ci as He}from"./core-ChOuTcgi.js";import{G as Je,H as ue,d as Ye,n as Ke,a1 as Xe}from"./kauppatori-CqCvNlGX.js";import{p as he}from"./card-only-RD6dG7wJ.js";import{c as re,p as ee,d as X,e as V,h as S,r as ne,g as M,i as D,j as H,k as Ne,n as Qe,l as F,m as R,f as Ze,o as et,q as ge,t as ie,u as tt,w as at,v as ot}from"./footpath-CKyPV9uV.js";import{c1 as st,aV as xe,c2 as ye,aW as B,aY as rt,aX as nt}from"./index-DXBZlxdy.js";import{s as be,t as ke,c as ze,k as it,p as lt,f as ct}from"./hall-folk-B9qxezhC.js";import{p as ft,a as dt}from"./shelter-life-BkrqDiJF.js";import{p as le}from"./street-life-CqPZC9zx.js";import{s as pt,l as mt}from"./street-random-BXc0GSDN.js";import{s as ut}from"./walk-cycle-Bk6uD4e7.js";const ht=1024,wt=360,vt=2.9224,gt={width:ht,height:wt,peak:vt},w={floor:0,wall:1,ceiling:2,beam:3,lamp:4,steel:5,rubber:6,stone:7,glass:8,column:9,brown:10,ribbed:11,vault:12,dark:13,edge:14,tread:15,rock:16,guard:17},xt=`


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
}`,yt=`
uniform vec2 lightSize;uniform vec3 colours[18];
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
#ifdef TREADS
${xt}
#else
attribute vec2 lit;attribute float finish;
#endif
void main(){
#ifdef TREADS
tread(at,facing,spot,nose);kind=${w.tread}.;
#else
at=position;facing=normal;spot=lit;kind=finish;nose=0.;
#endif
spot/=lightSize;tone=colours[int(kind+.5)];
gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(at,1.);
}`,g=e=>e.toFixed(3),ce=({west:e,east:t,north:a,south:o})=>`vec4(${[e,t,a,o].map(g).join(",")})`,bt=`
uniform sampler2D baked,minerals;uniform float peak;uniform vec3 eyeAt;
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
bool within(vec2 p,vec4 b){return p.x>b.x&&p.x<b.y&&p.y>b.z&&p.y<b.w;}

float rows(vec2 q,vec4 across,vec3 along,float blur){
float w=abs(mod(q.y-across.x+.5*across.y,across.y)-.5*across.y)-across.z,u=mod(q.x-along.x,along.y);
float side=1.-smoothstep(-.5*blur,.5*blur,w),run=smoothstep(-.5*blur,.5*blur,min(u,along.z-u));
return side*run*min(1.,2.4*across.z/blur+.25);
}

vec3 mirrored(vec3 p,vec3 r){
float top=2.05;vec4 across=vec4(${g(re.north+.9)},1.675,.1,0.);vec3 along=vec3(${g(re.west+2.75)},4.2,2.9);
vec4 room=${ce(re)};
if(p.y>-.9){top=3.33;across=vec4(${g(ee.north+1.5)},2.8,.07,0.);along=vec3(${g(ee.west+.6)},3.1,2.5);room=${ce(ee)};}
else if(p.y>-3.){top=2.14;across=vec4(${g(X.north+1.8)},4.2,.08,0.);along=vec3(${g(X.west+1.2)},3.6,2.6);room=${ce(X)};}
else if(p.y<-20.){top=-18.86;across=vec4(${g(V.north+1.6)},2.55,.07,0.);along=vec3(${g(S.west+.8)},9.,3.5);room=vec4(-140.,${g(S.foot)},${g(V.north)},${g(V.south)});}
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
if(kind==${w.floor}.){

vec2 slab=at.xz/.3,aa=max(vec2(.001),fwidth(slab)),cut=abs(fract(slab)-.5);
float each=textureLod(minerals,(floor(slab)+.5)/256.,0.).r-.5,speck=texture2D(minerals,at.xz*2.3).r-.5;
vec2 line=smoothstep(.5-.008-aa,vec2(.5),cut);
float joint=max(line.x,line.y)*(1.-smoothstep(.3,.9,max(aa.x,aa.y)));
if(at.y<-4.&&at.y>-5.){
vec2 q=at.xz-vec2(${g(ne.u)},${g(ne.w)});float r=length(q)/${g(ne.radius)};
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
}else if(kind==${w.wall}.){

vec2 panel=vec2(flat2.x/.9,flat2.y/.6),aa=max(vec2(.001),fwidth(panel)),cut=abs(fract(panel)-.5);
vec2 line=smoothstep(.5-vec2(.006,.005)-aa,vec2(.5),cut);
float each=textureLod(minerals,(floor(panel)+.5)/256.,0.).r-.5;
c*=1.+.05*each+.05*cloud;c*=1.-.38*max(line.x,line.y)*(1.-smoothstep(.2,.7,max(aa.x,aa.y)));mirror=.6;
}else if(kind==${w.ceiling}.){
float slat=abs(fract(at.z/.2)-.5),aa=max(.001,fwidth(at.z/.2));
c*=1.-.6*smoothstep(.36-aa,.42,slat)*(1.-smoothstep(.2,.7,aa));
}else if(kind==${w.vault}.){
float seam=abs(fract(at.x/1.55)-.5),aa=max(.001,fwidth(at.x/1.55));
c*=1.-.35*smoothstep(.494-aa,.5,seam)*(1.-smoothstep(.2,.7,aa))+.04*cloud;
}else if(kind==${w.brown}.){

vec2 brick=flat2/vec2(.092,.13),aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5,fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
vec2 line=smoothstep(.46-aa,vec2(.5),cut);

float column=smoothstep(.12,.2,textureLod(minerals,vec2(floor(brick.x/3.)+.5,7.5)/256.,0.).r-.5)*step(.4,fract(floor(brick.y/9.)*.37+floor(brick.x/3.)*.61));
c*=1.+(.24*each-.2*column-.26*max(line.x,line.y))*fade+.12*cloud;mirror=.4;
}else if(kind==${w.ribbed}.){
float rib=fract((w.x>w.z?at.z:at.x)/.16),aa=fwidth((w.x>w.z?at.z:at.x)/.16);
c*=1.+.5*cos(rib*6.283)*(1.-smoothstep(.25,.8,aa));
}else if(kind==${w.rock}.){


float pit=texture2D(minerals,flat2*.9).r-.5,wash=texture2D(minerals,flat2/7.).r-.5,crumb=texture2D(minerals,flat2*.37+.31).r-.5;
float hole=smoothstep(.04,.30,.6*pit+.55*crumb+.35*grain),lit2=smoothstep(.02,.28,-.5*pit-.6*crumb);
c*=1.+(.7*grain+.35*lit2-.62*hole)*near+.35*cloud+.45*wash;
}else if(kind==${w.stone}.)c*=1.+.35*grain*near+.1*cloud;
else if(kind==${w.column}.)c*=1.+.05*grain*near;
else if(kind==${w.steel}.||kind==${w.rubber}.){c*=1.+.08*grain;mirror=kind==${w.steel}.?1.4:.6;}
else if(kind==${w.tread}.){
float comb=at.z/.0091,rib=abs(fract(comb)-.5)*2.,fine=1.-smoothstep(.3,.9,fwidth(comb));
c*=1.+.7*(rib-.5)*fine;

float soft=clamp(fwidth(nose),.015,.3);
if(normal.y>.5)c=mix(c,vec3(.80,.62,.12),smoothstep(.915-soft,.915+soft,nose)*(1.-smoothstep(16.,30.,far)));else c*=.55;
}
c*=light;
if(kind==${w.lamp}.)c=vec3(1.28,1.30,1.27);
#ifdef CLEAR
mirror=2.;c=vec3(.10,.12,.12);
#endif
if(mirror>0.){
vec3 r=reflect(-view,normal);float bare=1.-max(0.,dot(normal,view)),shine=mirror*(.05+.6*pow(bare,4.));
bool level=normal.y>.7;
vec3 seen=level?mirrored(at,normalize(vec3(r.x,abs(r.y),r.z)+vec3(.003,0.,.004)*grain*near)):vec3(.42,.42,.41)*(.55+.75*smoothstep(-.1,.75,r.y))*(.4+.6*min(1.,light.g));
if(kind==${w.steel}.)c=c*.55+seen*tone*.75;else c=mix(c,seen,min(.6,shine));
}

vec3 over=max(c-.78,0.);c=c-over+over/(1.+over*4.4);
gl_FragColor=vec4(c,1.);
#ifdef CLEAR
gl_FragColor.a=.10+.55*pow(1.-max(0.,dot(normal,view)),4.);
#endif
}`,kt=34,fe=e=>(ge[e][0]+ge[e][1])/2,I=M.lanes.find(({way:e})=>e>0).w,T=M.lanes.find(({way:e})=>e<0).w,Y=D.lanes.find(({way:e})=>e>0).w,Me=D.lanes.filter(({way:e})=>e<0).map(({w:e})=>e),Ae=[[-22.6,11.2],[-8,7.3],[3.5,11.3],[12,7.4],[-3,11.3]];function zt(e,t,a){const[o,r]=Ae[e%Ae.length],n=[o+2*t()-1,r],l=.5*t(),c=Me[e%Me.length],i=fe(c<34?0:c<36?1:4),f=[-105-9*t(),31.5+8*t()],s=[-50+14*t(),27+20*t()],x=H.open?[{walk:[[M.to-.1,I],[-28,I],[-38,32.5+7*t()],[-52,35.5+t()],[-59.5,Y],[D.from+.1,Y]]},{ride:D,w:Y,way:1},{walk:[[D.to-.1,Y],[-96.6,Y],[-98.2,fe(3)],[-100.6,fe(3)],[-103,36],f]},{wait:15+90*t(),at:f,turn:t()<.5?0:Math.PI},{walk:[f,[-102.6,i],[-100.6,i],[-98.2,i],[-96.6,c],[D.to-.1,c]]},{ride:D,w:c,way:-1},{walk:[[D.from+.1,c],[-59.5,c],[-50,38.6+2*t()],[-36,37.5+3*t()],[-28.4,T],[M.to-.1,T]]}]:[{walk:[[M.to-.1,I],[-28,I],[-36,32.5+7*t()],s]},{wait:20+60*t(),at:s,turn:6*t()},{walk:[s,[-36,37.5+3*t()],[-28.4,T],[M.to-.1,T]]}],y=[{wait:8+40*t(),at:n,turn:r>9?Math.PI:0},{walk:[n,[-14.9-l,10.4],[-14.9-l,14],[-14.9-l,21],[-15-l,31],[-16.4,I],[M.from+.1,I]]},{ride:M,w:I,way:1},...x,{ride:M,w:T,way:-1},{walk:[[M.from+.1,T],[-16.2,T],[-13+l,32],[-12.7+l,21],[-12.7+l,14],[-12.7+l,10.4],n]}],m=1.15+.35*t();a.speed=m;const h=ut(a);let v=0;for(const p of y){if(p.walk){const u=it(p.walk);p.path=Ze({length:u.length,place:(_,b)=>lt(u,_,b)},{find:At,height:Re,speed:m,cycle:h})}p.lasts=p.path?p.path.lasts:p.ride?et(p.ride):p.wait,p.starts=v,v+=p.lasts}return{legs:y,total:v,speed:m,shift:v*t()}}function Re([e,t]){return e<D.to?F.platform:e<M.to?F.compass:t<R.from+R.steps*R.tread/2?F.tunnel:F.deck}const Mt={p:R.from+R.steps*R.tread,q:R.from,low:F.deck,high:F.tunnel,count:R.steps,first:0},At=([e,t])=>e>R.west&&e<R.east?{flight:Mt,a:t}:void 0;function $t(){let e,t;const a=[],o=[0,0],r=[0,0],n={u:0,y:0,settled:0},l=()=>Array.from({length:kt},(c,i)=>{const f=pt(mt([i,1982]));f();const s=ft({attendance:dt(i*7+3),locked:!0,ground:0,phase:f(),size:.92+.12*f(),skin:Math.sqrt(f()),hair:f(),choice:f(),coat:ze[Math.floor(f()*ze.length)]});return s.idles=f()<.6?le.phone:le.waiting,s.way=zt(i,f,s),s.stepping=Qe(),s});return function(i,f){a.length=0,t!==H.open&&(t=H.open,e=l());for(const s of e){const{legs:x,total:y,speed:m,shift:h}=s.way,v=(i+h)%y;let p=x.length-1;for(;x[p].starts>v;)p--;const u=x[p],_=v-u.starts;let b,A,j=0,L=1,U,$=0;if(s.feet=void 0,u.path){const{length:P,along:Z,step:d,place:z}=u.path,k=Z(_);if(z(k,o),z(Math.min(P,k+.3),r),[b,A]=o,P-k<.3){const O=z(P-.3,r);j=b-O[0],L=A-O[1]}else j=r[0]-b,L=r[1]-A;U=d(k,s.feet=s.stepping),$=Math.min(be(_/.6),be((u.lasts-_)/.6)),s.phase=s.feet.phase}else if(u.ride)Ne(u.ride,u.way,_,i-_,n),b=n.u,U=n.y,A=u.w+.12*n.settled,j=-u.way,L=0;else{[b,A]=u.at,U=Re(u.at);const P=u.turn+.35*Math.sin(i*.05+h);j=Math.sin(P),L=Math.cos(P)}const N=Math.hypot(j,L)||1,[Q,E]=ke(b,A),[G,C]=ke(b+j/N,A+L/N),q=Math.atan2(G-Q,C-E);s.dir=q,s.dx=Math.sin(q),s.dz=Math.cos(q),s.walk=$,s.rested=1-$,s.prop=$<.5&&!u.ride?s.idles:le.none,s.vx=s.dx*m*$,s.vz=s.dz*m*$,s.px=s.ax=Q,s.pz=s.az=E,s.y=U,s.ground=0,s.gaze=.4*Math.sin(i*.17+h)*(1-$),s.dt=0,s.time=i,s.wanted=s.attendance<f,a.push(s)}return a}}const St=[[.8,.795,.77],[.74,.745,.735],[.2,.2,.205],[.15,.15,.155],[1,1,1],[.52,.535,.54],[.035,.036,.038],[.46,.45,.435],[.5,.6,.6],[.74,.73,.7],[.29,.185,.12],[.115,.115,.12],[.72,.72,.7],[.125,.125,.13],[.85,.66,.12],[.16,.165,.17],[.4,.385,.36],[.42,.34,.13]].map(e=>new ae(...e));async function _e(e){const t=await Je(e);if(!t.ok)throw Error(e+" "+t.status);const a=await createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=he(new Ie(a));return o.format=Te,o.minFilter=o.magFilter=We,o.generateMipmaps=o.flipY=!1,o.needsUpdate=!0,o}function je(e){const t=[],a=[],o=[],r=[];for(const l of e)for(let c=-1;c<=l.steps;c++){const{x:i,y:f,w:s,h:x}=l.chart;for(const y of[0,1]){const m=t.length/4;for(const[h,v]of y?[[1,0],[1,1]]:[[0,0],[1,0]])for(const p of[-1,1])t.push(l.flight,l.way,l.w,l.half),a.push(c,h,p,v),o.push(y?-Math.max(i,.001):i,f,s,x);r.push(m,m+2,m+1,m+1,m+2,m+3)}}const n=new oe;n.setAttribute("position",new W(new Uint8Array(t.length/4*3),3));for(const[l,c]of Object.entries({lane:t,step:a,chart:o}))n.setAttribute(l,new W(new Float32Array(c),4));return n.setIndex(r),n}function Rt(e,t){const a=document.createElement("canvas"),o=a.getContext("2d");a.width=1024,a.height=128,o.fillStyle="#eef0ee",o.fillRect(0,0,1024,128),o.fillStyle="#d2182a",o.fillRect(0,0,1024,74),o.fillStyle="#fff",o.textBaseline="middle";const r=["bold 44px Arial","44px Arial"],n=[e,t].map((i,f)=>(o.font=r[f],o.measureText(i).width));let l=(1024-n[0]-32-n[1])/2;for(const[i,f]of[e,t].entries())o.font=r[i],o.fillText(f,l,39),l+=n[i]+32;const c=he(new $e(a));return c.anisotropy=4,c}function Be(){const e=document.createElement("canvas"),t=e.getContext("2d");e.width=1024,e.height=384;const a=(r,n,l,c,i,f)=>{t.font=c,t.fillStyle=i,t.fillText(r,n,l,f)};t.textBaseline="middle";for(const r of[0,1,2])t.fillStyle="#eef0ee",t.fillRect(0,r*128,1024,128),t.fillStyle="#d2182a",t.fillRect(0,r*128,1024,74);a("Rautatientori",190,39,"bold 44px Arial","#fff"),a("Järnvägstorget",486,39,"44px Arial","#fff"),a("Central Railway Station",795,40,"italic 30px Arial","#fff",220),a("Metro",100,167,"bold 46px Arial","#fff"),a("Rautatientori  Järnvägstorget",262,167,"38px Arial","#fff"),t.fillStyle="#fff",t.fillRect(16,138,58,54),a("M",23,167,"bold 50px Arial","#d2182a"),a("↓",26,229,"bold 44px Arial","#17305a"),a("Ulos",100,295,"bold 46px Arial","#fff"),a("Ut   Exit",218,295,"44px Arial","#fff");for(const[r,n]of["K","L"].entries())t.fillStyle="#17305a",t.fillRect(100+r*74,336,58,44),a(n,116+r*74,360,"bold 36px Arial","#fff");a("↑",26,359,"bold 44px Arial","#17305a");const o=he(new $e(e));return o.anisotropy=4,o}function _t(e,t){const a=[],o=[],r=[];for(const{at:l,way:[c,i],size:[f,s],row:x,part:[y,m]=[0,1]}of e){const h=a.length/3;for(const[v,p]of[[0,0],[1,0],[1,1],[0,1]])a.push(l[0]+c*f*v,l[1]+s*p,l[2]+i*f*v),o.push(y+(m-y)*v,1-(x+1-p)/t);r.push(h,h+1,h+2,h,h+2,h+3)}const n=new oe;return n.setAttribute("position",new de(a,3)),n.setAttribute("uv",new de(o,2)),n.setIndex(r),n}const De=(e=null,t)=>ue(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-CBMakyBI.js",import.meta.url),{type:"module"}),e&&{rails:e,station:t},e?[e]:[]),jt=(e,t)=>ue(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-CBMakyBI.js",import.meta.url),{type:"module"}),{rails:e,crossing:t},[e]),Bt=e=>ue(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-CBMakyBI.js",import.meta.url),{type:"module"}),{wayUp:e},[]);function pe(e,t=e.inner){const a=new oe;return a.setAttribute("position",new W(e.position,3)),a.setAttribute("normal",new W(e.normal,3,!0)),a.setAttribute("lit",new W(e.lit,2)),a.setAttribute("finish",new W(e.ids,1)),a.setIndex(new W(e.index.slice(0,t),1)),a.computeBoundingSphere(),a}const Fe=(e,t,a,o,r,n={})=>({minerals:st,baked:{value:e},peak:{value:t.peak},lightSize:{value:new Ge(t.width,t.height)},eyeAt:{value:a},colours:{value:St.map((l,c)=>n[c]?new ae(...n[c]):l)},belts:{value:o},ends:{value:r}}),te=(e,t={},a=!1)=>new me({vertexShader:yt,fragmentShader:bt,uniforms:e,defines:t,transparent:a,depthWrite:!a,side:Se}),Le=(e,t,a=3)=>new K(_t(e,a),new me({uniforms:{picture:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}"}));function Ce(e=[{u:S.west+.12,w:(S.panes[0]+S.panes[1])/2,half:(S.panes[1]-S.panes[0])/2,height:2.6}]){const t=new oe,a=F.platform;return t.setAttribute("position",new de(e.flatMap(({u:o,w:r,half:n,height:l,y:c=a})=>[o,c,r-n,o,c,r+n,o,c+l,r+n,o,c+l,r-n]),3)),t.setIndex(e.flatMap((o,r)=>[0,1,2,0,2,3].map(n=>4*r+n))),new K(t,new me({vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}",side:Se}))}function qe({x:e,z:t,yaw:a}=ct,o=0){const r=new Ue;return r.position.set(e,o,t),r.rotation.y=a,r.updateMatrixWorld(!0),r}async function Dt(e,t,a){const[{solid:o,clear:r,treads:n,signs:l},c]=await Promise.all([De(),_e("/metro-way-light.webp")]),i=qe(),f=new ae,s=ie.map(d=>new ve(d.flat,d.run,d.depth,0)),x=Fe(c,gt,f,s,ie.map(d=>new ve(d.from,d.to,d.high,d.low))),y=new K(pe(r),te(x,{CLEAR:!0},!0));y.renderOrder=Ye.metroGlass,i.add(new K(pe(o),te(x)),y);const[m]=i.children,{attributes:h,index:v}=m.geometry;Ke(m,Xe(h.position.array,3,v.array),void 0,!0),m.userData.goesBelow=!0;const p=new K(je(n),te(x,{TREADS:!0})),u=i.children[0].geometry.boundingSphere,_=new Oe(new ae(S.west,F.platform+2,V.middle),5),b=Be(),A=Le(l,b),j=Ce();i.add(p,A,j);const L=[i.children[0],i.children[1],p,A];await xe(),e.initTexture(c),await xe(),e.initTexture(b),await ye(e,i.children,t,1,a);const U=new Ve().copy(i.matrixWorld).invert(),$=$t(),N=[],Q=d=>!ot(f.y,d.y),E={inside:!1,speed:0,tunnel:1,hall:1,crowd:.35,escalators:tt};let G,C=!1,q;function P(){q=He(async()=>{const{platformHall:d}=await import("./metro-hall-BlYxsC_F.js");return{platformHall:d}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22])).then(({platformHall:d})=>d(z=>{const k=[];for(const O of z)O.traverse(J=>{J.isMesh&&k.push(J)});return ye(e,k,t,1,a)})),q.catch(d=>{console.warn("Platform hall unavailable",d),setTimeout(()=>{q=void 0},2e4)})}function Z(){B.place===E&&(B.walk(!1),B.sheltered=!1,B.place=void 0)}return{group:i,open(){B.add(i),H.way={update:(...d)=>this.update(...d),people:$},G=nt({...at,people:(d,z,k)=>C?$(z,k).filter(Q):N})},update(d,z){f.copy(d).applyMatrix4(U);const{x:k,y:O,z:J}=f,Pe=O<F.platform+3&&(k<S.west-.5||J<V.north-.5||J>V.south+.5||k>S.east);for(const{geometry:se}of L)se.boundingSphere=Pe?_:u;j.visible=!H.open,C=d.y<3.6&&rt(d.x,d.z,d.y)>-1/0,C&&!q&&P();const we=C&&f.z>ee.north+.4;B.walk(we),B.sheltered=C,E.tunnel=we?1:.6,E.hall=f.x<X.east+.1&&f.z>X.north?1:.6,B.place=C?E:void 0,ie.forEach((se,Ee)=>{s[Ee].w=z/se.seconds%1})},away:Z,release(){G==null||G(),H.way=void 0,Z(),B.remove(i),c.dispose(),b.dispose();for(const{geometry:d,material:z}of i.children)d.dispose(),z.dispose()}}}const Gt=Object.freeze(Object.defineProperty({__proto__:null,crossingParts:jt,lightMap:_e,metroMeshes:De,metroWay:Dt,namePicture:Rt,partGeometry:pe,signPicture:Be,signPlates:Le,slats:Ce,stationGroup:qe,stepGeometry:je,wayMaterial:te,wayUniforms:Fe,wayUpMeshes:Bt},Symbol.toStringTag,{value:"Module"}));export{Fe as a,te as b,je as c,Ce as d,Le as e,jt as f,Be as g,w as h,Gt as i,_e as l,De as m,Rt as n,pe as p,qe as s,Bt as w};
