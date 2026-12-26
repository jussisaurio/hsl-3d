const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/metro-hall-BGTinMX7.js","assets/core-ChOuTcgi.js","assets/kauppatori-C8tgIGz5.js","assets/three-BF5CztdH.js","assets/card-only-RD6dG7wJ.js","assets/station-hall-lights-HeQi6jRJ.js","assets/station-halls-CvaajHqc.js","assets/index-DanpJa0W.js","assets/broad-list-C_Dn5mp3.js","assets/vehicle-datum-Cws8wCYW.js","assets/carriage-materials-pilaA_pG.js","assets/index-CXU-7X4V.css","assets/footpath-RkvXFaaj.js","assets/hall-folk-LtLzI8ue.js","assets/shelter-life-JfY1lv_u.js","assets/pedestrian-rig-jLGnYWnM.js","assets/report-window-B0udcr21.js","assets/street-life-CqPZC9zx.js","assets/walk-cycle-BNoVJcVS.js","assets/street-random-BXc0GSDN.js","assets/metro-Bqh2XIwX.js","assets/metro-riders-CRTxIVrU.js","assets/metro-cabin-DODOVWOb.js","assets/metro-leaves-B3eC8GLL.js"])))=>i.map(i=>d[i]);
import{cq as Se,cr as qe,ah as Z,af as we,B as ne,F as ue,ce as Pe,bg as Ee,$ as Te,a as Ue,V as re,ag as H,D as Re,f as ye,cm as Ge,M as Oe,ci as We}from"./core-ChOuTcgi.js";import{I as Ve,G as ve,d as He,n as Je,a1 as Ke}from"./kauppatori-C8tgIGz5.js";import{p as ge}from"./card-only-RD6dG7wJ.js";import{k as le,p as oe,m as ee,o as K,h as R,q as ce,n as Ye,r as Ne,f as Qe,e as Xe,t as z,c as C,j as Y,u as _,l as I,d as xe,v as fe,i as Ze,w as et,g as tt}from"./footpath-RkvXFaaj.js";import{c6 as at,ag as be,c7 as ke,bH as L,bI as ot,bD as st}from"./index-DanpJa0W.js";import{c as ze,s as Me,k as rt,p as nt,t as it,b as lt}from"./hall-folk-LtLzI8ue.js";import{p as ct,a as ft}from"./shelter-life-JfY1lv_u.js";import{p as de}from"./street-life-CqPZC9zx.js";import{s as dt,l as pt}from"./street-random-BXc0GSDN.js";import{s as mt}from"./walk-cycle-BNoVJcVS.js";const ut=1024,ht=360,wt=2.9224,vt={width:ut,height:ht,peak:wt},w={floor:0,wall:1,ceiling:2,beam:3,lamp:4,steel:5,rubber:6,stone:7,glass:8,column:9,brown:10,ribbed:11,vault:12,dark:13,edge:14,tread:15,rock:16,guard:17},gt=`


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
${gt}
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
}`,g=e=>e.toFixed(3),pe=({west:e,east:t,north:a,south:o})=>`vec4(${[e,t,a,o].map(g).join(",")})`,xt=`
uniform sampler2D baked,minerals;uniform float peak;uniform vec3 eyeAt;
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
bool within(vec2 p,vec4 b){return p.x>b.x&&p.x<b.y&&p.y>b.z&&p.y<b.w;}

float rows(vec2 q,vec4 across,vec3 along,float blur){
float w=abs(mod(q.y-across.x+.5*across.y,across.y)-.5*across.y)-across.z,u=mod(q.x-along.x,along.y);
float side=1.-smoothstep(-.5*blur,.5*blur,w),run=smoothstep(-.5*blur,.5*blur,min(u,along.z-u));
return side*run*min(1.,2.4*across.z/blur+.25);
}

vec3 mirrored(vec3 p,vec3 r){
float top=2.05;vec4 across=vec4(${g(le.north+.9)},1.675,.1,0.);vec3 along=vec3(${g(le.west+2.75)},4.2,2.9);
vec4 room=${pe(le)};
if(p.y>-.9){top=3.33;across=vec4(${g(oe.north+1.5)},2.8,.07,0.);along=vec3(${g(oe.west+.6)},3.1,2.5);room=${pe(oe)};}
else if(p.y>-3.){top=2.14;across=vec4(${g(ee.north+1.8)},4.2,.08,0.);along=vec3(${g(ee.west+1.2)},3.6,2.6);room=${pe(ee)};}
else if(p.y<-20.){top=-18.86;across=vec4(${g(K.north+1.6)},2.55,.07,0.);along=vec3(${g(R.west+.8)},9.,3.5);room=vec4(-140.,${g(R.foot)},${g(K.north)},${g(K.south)});}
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
vec2 q=at.xz-vec2(${g(ce.u)},${g(ce.w)});float r=length(q)/${g(ce.radius)};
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
}`;function bt({count:e,seed:t,legs:a,find:o,height:r,toWorld:n}){const i=[],c=[0,0],l=[0,0],d={u:0,y:0,settled:0};function M(x,p,m){const s=a(x,p),v=1.15+.35*p();m.speed=v;const N=mt(m);let j=0;for(const u of s){if(u.walk){const q=rt(u.walk);u.path=Qe({length:q.length,place:(P,h)=>nt(q,P,h)},{find:o,height:u.y===void 0?r:()=>u.y,speed:v,cycle:N})}u.lasts=u.path?u.path.lasts:u.ride?Xe(u.ride):u.wait??u.away,u.starts=j,j+=u.lasts}return{legs:s,total:j,speed:v,shift:j*p()}}const A=Array.from({length:e},(x,p)=>{const m=dt(pt([p,t]));m();const s=ct({attendance:ft(p*7+3),locked:!0,ground:0,phase:m(),size:.92+.12*m(),skin:Math.sqrt(m()),hair:m(),choice:m(),coat:ze[Math.floor(m()*ze.length)]});return s.idles=m()<.6?de.phone:de.waiting,s.way=M(p,m,s),s.stepping=Ye(),s});return function(p,m){i.length=0;for(const s of A){const{legs:v,total:N,speed:j,shift:u}=s.way,q=(p+u)%N;let P=v.length-1;for(;v[P].starts>q;)P--;const h=v[P],U=q-h.starts;if(h.away)continue;let $,D,E=0,b=1,B,y=0;if(s.feet=void 0,h.path){const{length:S,along:O,step:ie,place:J}=h.path,T=O(U);if(J(T,c),J(Math.min(S,T+.3),l),[$,D]=c,S-T<.3){const ae=J(S-.3,l);E=$-ae[0],b=D-ae[1]}else E=l[0]-$,b=l[1]-D;B=ie(T,s.feet=s.stepping),y=Math.min(Me(U/.6),Me((h.lasts-U)/.6)),s.phase=s.feet.phase}else if(h.ride)Ne(h.ride,h.way,U,p-U,d),$=d.u,B=d.y,D=h.w+.12*d.settled,E=-h.way,b=0;else{[$,D]=h.at,B=h.y??r(h.at);const S=h.turn+.35*Math.sin(p*.05+u);E=Math.sin(S),b=Math.cos(S)}const G=Math.hypot(E,b)||1,[te,Q]=n($,D),[f,F]=n($+E/G,D+b/G),k=Math.atan2(f-te,F-Q);s.dir=k,s.dx=Math.sin(k),s.dz=Math.cos(k),s.walk=y,s.rested=1-y,s.prop=y<.5&&!h.ride?s.idles:de.none,s.vx=s.dx*j*y,s.vz=s.dz*j*y,s.px=s.ax=te,s.pz=s.az=Q,s.y=B,s.ground=0,s.gaze=.4*Math.sin(p*.17+u)*(1-y),s.dt=0,s.time=p,s.wanted=s.attendance<m,i.push(s)}return i}}const kt=34,me=e=>(xe[e][0]+xe[e][1])/2,W=z.lanes.find(({way:e})=>e>0).w,V=z.lanes.find(({way:e})=>e<0).w,X=C.lanes.find(({way:e})=>e>0).w,Ae=C.lanes.filter(({way:e})=>e<0).map(({w:e})=>e),$e=[[-22.6,11.2],[-8,7.3],[3.5,11.3],[12,7.4],[-3,11.3]];function zt(e,t){const[a,o]=$e[e%$e.length],r=[a+2*t()-1,o],n=.5*t(),i=Ae[e%Ae.length],c=me(i<34?0:i<36?1:4),l=[-105-9*t(),31.5+8*t()],d=[-50+14*t(),27+20*t()],M=Y.open?[{walk:[[z.to-.1,W],[-28,W],[-38,32.5+7*t()],[-52,35.5+t()],[-59.5,X],[C.from+.1,X]]},{ride:C,w:X,way:1},{walk:[[C.to-.1,X],[-96.6,X],[-98.2,me(3)],[-100.6,me(3)],[-103,36],l]},{wait:15+90*t(),at:l,turn:t()<.5?0:Math.PI},{walk:[l,[-102.6,c],[-100.6,c],[-98.2,c],[-96.6,i],[C.to-.1,i]]},{ride:C,w:i,way:-1},{walk:[[C.from+.1,i],[-59.5,i],[-50,38.6+2*t()],[-36,37.5+3*t()],[-28.4,V],[z.to-.1,V]]}]:[{walk:[[z.to-.1,W],[-28,W],[-36,32.5+7*t()],d]},{wait:20+60*t(),at:d,turn:6*t()},{walk:[d,[-36,37.5+3*t()],[-28.4,V],[z.to-.1,V]]}];return[{wait:8+40*t(),at:r,turn:o>9?Math.PI:0},{walk:[r,[-14.9-n,10.4],[-14.9-n,14],[-14.9-n,21],[-15-n,31],[-16.4,W],[z.from+.1,W]]},{ride:z,w:W,way:1},...M,{ride:z,w:V,way:-1},{walk:[[z.from+.1,V],[-16.2,V],[-13+n,32],[-12.7+n,21],[-12.7+n,14],[-12.7+n,10.4],r]}]}function Mt([e,t]){return e<C.to?I.platform:e<z.to?I.compass:t<_.from+_.steps*_.tread/2?I.tunnel:I.deck}const At={p:_.from+_.steps*_.tread,q:_.from,low:I.deck,high:I.tunnel,count:_.steps,first:0},$t=([e,t])=>e>_.west&&e<_.east?{flight:At,a:t}:void 0;function St(){let e,t;return function(o,r){return t!==Y.open&&(t=Y.open,e=bt({count:kt,seed:1982,legs:zt,find:$t,height:Mt,toWorld:it})),e(o,r)}}const Rt=[[.8,.795,.77],[.74,.745,.735],[.2,.2,.205],[.15,.15,.155],[1,1,1],[.52,.535,.54],[.035,.036,.038],[.46,.45,.435],[.5,.6,.6],[.74,.73,.7],[.29,.185,.12],[.115,.115,.12],[.72,.72,.7],[.125,.125,.13],[.85,.66,.12],[.16,.165,.17],[.4,.385,.36],[.42,.34,.13]].map(e=>new re(...e));async function _e(e){const t=await Ve(e);if(!t.ok)throw Error(e+" "+t.status);const a=await createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=ge(new Pe(a));return o.format=Ee,o.minFilter=o.magFilter=Te,o.generateMipmaps=o.flipY=!1,o.needsUpdate=!0,o}function je(e){const t=[],a=[],o=[],r=[];for(const i of e)for(let c=-1;c<=i.steps;c++){const{x:l,y:d,w:M,h:A}=i.chart;for(const x of[0,1]){const p=t.length/4;for(const[m,s]of x?[[1,0],[1,1]]:[[0,0],[1,0]])for(const v of[-1,1])t.push(i.flight,i.way,i.w,i.half),a.push(c,m,v,s),o.push(x?-Math.max(l,.001):l,d,M,A);r.push(p,p+2,p+1,p+1,p+2,p+3)}}const n=new ne;n.setAttribute("position",new H(new Uint8Array(t.length/4*3),3));for(const[i,c]of Object.entries({lane:t,step:a,chart:o}))n.setAttribute(i,new H(new Float32Array(c),4));return n.setIndex(r),n}function _t(e,t){const a=document.createElement("canvas"),o=a.getContext("2d");a.width=1024,a.height=128,o.fillStyle="#eef0ee",o.fillRect(0,0,1024,128),o.fillStyle="#d2182a",o.fillRect(0,0,1024,74),o.fillStyle="#fff",o.textBaseline="middle";const r=["bold 44px Arial","44px Arial"],n=[e,t].map((l,d)=>(o.font=r[d],o.measureText(l).width));let i=(1024-n[0]-32-n[1])/2;for(const[l,d]of[e,t].entries())o.font=r[l],o.fillText(d,i,39),i+=n[l]+32;const c=ge(new Se(a));return c.anisotropy=4,c}function De(){const e=document.createElement("canvas"),t=e.getContext("2d");e.width=1024,e.height=384;const a=(r,n,i,c,l,d)=>{t.font=c,t.fillStyle=l,t.fillText(r,n,i,d)};t.textBaseline="middle";for(const r of[0,1,2])t.fillStyle="#eef0ee",t.fillRect(0,r*128,1024,128),t.fillStyle="#d2182a",t.fillRect(0,r*128,1024,74);a("Rautatientori",190,39,"bold 44px Arial","#fff"),a("Järnvägstorget",486,39,"44px Arial","#fff"),a("Central Railway Station",795,40,"italic 30px Arial","#fff",220),a("Metro",100,167,"bold 46px Arial","#fff"),a("Rautatientori  Järnvägstorget",262,167,"38px Arial","#fff"),t.fillStyle="#fff",t.fillRect(16,138,58,54),a("M",23,167,"bold 50px Arial","#d2182a"),a("↓",26,229,"bold 44px Arial","#17305a"),a("Ulos",100,295,"bold 46px Arial","#fff"),a("Ut   Exit",218,295,"44px Arial","#fff");for(const[r,n]of["K","L"].entries())t.fillStyle="#17305a",t.fillRect(100+r*74,336,58,44),a(n,116+r*74,360,"bold 36px Arial","#fff");a("↑",26,359,"bold 44px Arial","#17305a");const o=ge(new Se(e));return o.anisotropy=4,o}function jt(e,t){const a=[],o=[],r=[];for(const{at:i,way:[c,l],size:[d,M],row:A,part:[x,p]=[0,1]}of e){const m=a.length/3;for(const[s,v]of[[0,0],[1,0],[1,1],[0,1]])a.push(i[0]+c*d*s,i[1]+M*v,i[2]+l*d*s),o.push(x+(p-x)*s,1-(A+1-v)/t);r.push(m,m+1,m+2,m,m+2,m+3)}const n=new ne;return n.setAttribute("position",new ue(a,3)),n.setAttribute("uv",new ue(o,2)),n.setIndex(r),n}const Be=(e=null,t)=>ve(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-CBMakyBI.js",import.meta.url),{type:"module"}),e&&{rails:e,station:t},e?[e]:[]),Dt=(e,t)=>ve(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-CBMakyBI.js",import.meta.url),{type:"module"}),{rails:e,crossing:t},[e]),Bt=e=>ve(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-CBMakyBI.js",import.meta.url),{type:"module"}),{wayUp:e},[]);function he(e,t=e.inner){const a=new ne;return a.setAttribute("position",new H(e.position,3)),a.setAttribute("normal",new H(e.normal,3,!0)),a.setAttribute("lit",new H(e.lit,2)),a.setAttribute("finish",new H(e.ids,1)),a.setIndex(new H(e.index.slice(0,t),1)),a.computeBoundingSphere(),a}const Fe=(e,t,a,o,r,n={})=>({minerals:at,baked:{value:e},peak:{value:t.peak},lightSize:{value:new Ue(t.width,t.height)},eyeAt:{value:a},colours:{value:Rt.map((i,c)=>n[c]?new re(...n[c]):i)},belts:{value:o},ends:{value:r}}),se=(e,t={},a=!1)=>new we({vertexShader:yt,fragmentShader:xt,uniforms:e,defines:t,transparent:a,depthWrite:!a,side:Re}),Le=(e,t,a=3)=>new Z(jt(e,a),new we({uniforms:{picture:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}"}));function Ce(e=[{u:R.west+.12,w:(R.panes[0]+R.panes[1])/2,half:(R.panes[1]-R.panes[0])/2,height:2.6}]){const t=new ne,a=I.platform;return t.setAttribute("position",new ue(e.flatMap(({u:o,w:r,half:n,height:i,y:c=a})=>[o,c,r-n,o,c,r+n,o,c+i,r+n,o,c+i,r-n]),3)),t.setIndex(e.flatMap((o,r)=>[0,1,2,0,2,3].map(n=>4*r+n))),new Z(t,new we({vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}",side:Re}))}function Ie({x:e,z:t,yaw:a}=lt,o=0){const r=new qe;return r.position.set(e,o,t),r.rotation.y=a,r.updateMatrixWorld(!0),r}async function Ft(e,t,a){const[{solid:o,clear:r,treads:n,signs:i},c]=await Promise.all([Be(),_e("/metro-way-light.webp")]),l=Ie(),d=new re,M=fe.map(f=>new ye(f.flat,f.run,f.depth,0)),A=Fe(c,vt,d,M,fe.map(f=>new ye(f.from,f.to,f.high,f.low))),x=new Z(he(r),se(A,{CLEAR:!0},!0));x.renderOrder=He.metroGlass,l.add(new Z(he(o),se(A)),x);const[p]=l.children,{attributes:m,index:s}=p.geometry;Je(p,Ke(m.position.array,3,s.array),void 0,!0),p.userData.goesBelow=!0;const v=new Z(je(n),se(A,{TREADS:!0})),N=l.children[0].geometry.boundingSphere,j=new Ge(new re(R.west,I.platform+2,K.middle),5),u=De(),q=Le(i,u),P=Ce();l.add(v,q,P);const h=[l.children[0],l.children[1],v,q];await be(),e.initTexture(c),await be(),e.initTexture(u),await ke(e,l.children,t,1,a);const U=new Oe().copy(l.matrixWorld).invert(),$=St(),D=[],E=f=>!tt(d.y,f.y),b={inside:!1,speed:0,tunnel:1,hall:1,crowd:.35,escalators:Ze};let B,y=!1,G;function te(){G=We(async()=>{const{platformHall:f}=await import("./metro-hall-BGTinMX7.js");return{platformHall:f}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23])).then(({platformHall:f})=>f(F=>{const k=[];for(const S of F)S.traverse(O=>{O.isMesh&&k.push(O)});return ke(e,k,t,1,a)})),G.catch(f=>{console.warn("Platform hall unavailable",f),setTimeout(()=>{G=void 0},2e4)})}function Q(){L.place===b&&(L.walk(!1),L.sheltered=!1,L.place=void 0)}return{group:l,open(){L.add(l),Y.way={update:(...f)=>this.update(...f),people:$},B=st({...et,people:(f,F,k)=>y?$(F,k).filter(E):D})},update(f,F){d.copy(f).applyMatrix4(U);const{x:k,y:S,z:O}=d,ie=S<I.platform+3&&(k<R.west-.5||O<K.north-.5||O>K.south+.5||k>R.east);for(const{geometry:T}of h)T.boundingSphere=ie?j:N;P.visible=!Y.open,y=f.y<3.6&&ot(f.x,f.z,f.y)>-1/0,y&&!G&&te();const J=y&&d.z>oe.north+.4;L.walk(J),L.sheltered=y,b.tunnel=J?1:.6,b.hall=d.x<ee.east+.1&&d.z>ee.north?1:.6,L.place=y?b:void 0,fe.forEach((T,ae)=>{M[ae].w=F/T.seconds%1})},away:Q,release(){B==null||B(),Y.way=void 0,Q(),L.remove(l),c.dispose(),u.dispose();for(const{geometry:f,material:F}of l.children)f.dispose(),F.dispose()}}}const Wt=Object.freeze(Object.defineProperty({__proto__:null,crossingParts:Dt,lightMap:_e,metroMeshes:Be,metroWay:Ft,namePicture:_t,partGeometry:he,signPicture:De,signPlates:Le,slats:Ce,stationGroup:Ie,stepGeometry:je,wayMaterial:se,wayUniforms:Fe,wayUpMeshes:Bt},Symbol.toStringTag,{value:"Module"}));export{Le as a,Fe as b,se as c,je as d,Ce as e,Dt as f,De as g,w as h,Wt as i,_e as l,Be as m,_t as n,he as p,bt as r,Ie as s,Bt as w};
