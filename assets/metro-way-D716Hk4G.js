const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/station-tunnel-BQf3Ah-U.js","assets/core-ChOuTcgi.js","assets/index-CU_be_7Q.js","assets/broad-list-C_Dn5mp3.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-BIgLzN2o.js","assets/three-CenCGWqz.js","assets/carriage-materials-pilaA_pG.js","assets/index-CXU-7X4V.css","assets/footpath-DnLes7-5.js","assets/hall-folk-CVPQstKE.js","assets/shelter-life-SUnml2cs.js","assets/pedestrian-rig-jLGnYWnM.js","assets/report-window-AzuMoHeM.js","assets/street-life-CqPZC9zx.js","assets/walk-cycle-27uvY5ZX.js","assets/street-random-BXc0GSDN.js","assets/ways-up-BvsRhf-q.js","assets/metro-Bqh2XIwX.js","assets/station-front-BYIjvlUQ.js","assets/metro-hall-Bc9RcArn.js","assets/metro-riders-D6oKwWON.js","assets/metro-cabin-DRAainEd.js","assets/metro-leaves-B3eC8GLL.js"])))=>i.map(i=>d[i]);
import{ah as ee,af as Je,cq as gt,cr as jt,B as Re,F as Ce,ce as Dt,bg as Tt,$ as Et,ag as te,D as yt,a as Ft,V as ye,f as Ae,cm as It,M as Pt,ci as st}from"./core-ChOuTcgi.js";import{I as Bt,G as _e,d as qt,n as Ut,U as Ct,ar as je}from"./kauppatori-BIgLzN2o.js";import{p as Ve}from"./card-only-RD6dG7wJ.js";import{u as nt,c as Ht,l as T,p as ae,v as bt,h as De,d as be,w as le,t as U,x as Te,n as Ot,g as Wt,f as Gt,k as Jt,y as I,i as W,q as ce,e as C,j as rt,z as Ee,o as Vt,A as Xt,m as Kt}from"./footpath-DnLes7-5.js";import{be as Yt,c5 as Nt,ag as Fe,c6 as Ie,bL as O,bW as Qt,bC as it}from"./index-CU_be_7Q.js";import{w as M,t as de,l as H,a as Xe,c as lt,s as ct,k as Zt,p as ea,f as ta,n as aa}from"./hall-folk-CVPQstKE.js";import{p as oa,a as sa}from"./shelter-life-SUnml2cs.js";import{p as Pe}from"./street-life-CqPZC9zx.js";import{s as na,l as ra}from"./street-random-BXc0GSDN.js";import{s as ia}from"./walk-cycle-27uvY5ZX.js";const la=1024,ca=384,fa=2.835,da={width:la,height:ca,peak:fa},pa={shape:"9a67eabf8041e449",width:1024,height:280,peak:1.8058},ha={shape:"cf18719e691170e6",width:1024,height:156,peak:1.2795},ua={shape:"2381f3e1a95cf1c1",width:1024,height:312,peak:1.917},ma={Hakaniemi:pa,"Helsingin yliopisto east":{shape:"44d757b660ad89c2",width:1024,height:264,peak:2.1323},"Helsingin yliopisto west":{shape:"ee63390bc21b911b",width:1024,height:264,peak:2.0807},"Sörnäinen east":{shape:"d0e79cc6b12889a4",width:1024,height:260,peak:2.2585},"Sörnäinen west":{shape:"2a365dfc44ce9858",width:1024,height:260,peak:2.0893},Herttoniemi:ha,Itäkeskus:{shape:"88e0d1bdac35fcff",width:1024,height:192,peak:1.9512},"Hakaniemi way":{shape:"b904b6ccaf56402d",width:1024,height:212,peak:2.4886},"Helsingin yliopisto crossing":{shape:"089c49ceccb90182",width:1024,height:24,peak:1.4011},"Sörnäinen crossing":{shape:"2cae22e433e7bbde",width:1024,height:24,peak:1.4215},"Herttoniemi way":{shape:"31aac8d2ee4f24b7",width:1024,height:48,peak:1.461},"Itäkeskus way":{shape:"24ab1acd7aeaf053",width:1024,height:76,peak:1.4299},"Rautatientori ring":{shape:"4095e21967422073",width:1024,height:156,peak:4.1943},"Rautatientori A way":{shape:"6b3a119d93e70fc4",width:1024,height:48,peak:1.4195},"Rautatientori J way":{shape:"1f72a06bef3d3bdb",width:1024,height:56,peak:2.8252},"Rautatientori B way":{shape:"0f7a853f6f25f6c3",width:1024,height:44,peak:1.4634},"Citycenter way":{shape:"0da76170a17b0407",width:1024,height:48,peak:1.569},"Kamppi way":{shape:"2027f018d8889a98",width:1024,height:236,peak:4.0752},Kamppi:ua},wa=(e,t)=>[-t,e],vt=(e,t)=>[t,-e],Se=9.2,$e=-6.4,Ke=3.5,ie=[M.west,M.east],{tunnel:fe}=T,me={low:ae.ceiling,high:H-.32,from:2.6},ft=(e,t)=>Ht(8.8,8.8-(H-fe)/Math.tan(Math.PI/6)-2,H,fe,.65,[{w:e,way:t}]),K=[ft(M.west+.95,1),ft(M.east-.95,-1)],[A]=K,Ye=K[0].lanes[0].w+A.half+.25,Ne=K[1].lanes[0].w-A.half-.25,E={from:A.begin,to:A.begin-22*.3,steps:22},xt=e=>H-(H-fe)*Math.max(0,Math.min(1,(E.from-e)/(E.from-E.to))),dt=.36,pt=.2,ga=e=>()=>e,ya=e=>me.low+(me.high-me.low)*Math.max(0,Math.min(1,(e-me.from)/(Ke-me.from))),ba=e=>e<Ke?ya(e):1/0,ht=[A.to-nt-.15,A.from+nt+.15],va=[{area:[$e-.8,E.to+.1,ie[0]+dt,ie[1]-dt],floor:ga(fe)},{area:[E.to-.2,Se+.6,Ye+pt,Ne-pt],floor:xt},...K.map(e=>{const{w:t,way:a}=e.lanes[0];return{area:[A.to-1.2,Se+.6,t-A.half+.2,t+A.half-.2],floor:A.height,carry:-a}})],xa=([e,t,a,o],s,n)=>s>=e&&s<=t&&n>=a&&n<=o,ka=(e,t)=>e>ht[0]&&e<ht[1]&&K.some(({lanes:[{w:a}]})=>Math.abs(t-a)<A.half+.45&&Math.abs(t-a)>A.half-.2);function Be(e,t,a){const[o,s]=wa(...Xe(e,t));if(!ka(o,s)){for(const n of va)if(xa(n.area,o,s)){const i=n.floor(o);if(Yt(i,a))return{x:o,floor:i,ceiling:ba(o),carry:n.carry}}}}const Ma=[[M.west,M.north],[M.east,M.north],[M.east,M.south],[M.west,M.south]].map(([e,t])=>{const[a,o]=de(e,t);return[a,H,o]});function Aa(e,t,a){const[o,s]=Xe(e,t);return a<H&&o>M.west&&o<M.east&&s>M.north&&s<bt+.1}function za(e,t,a){const[o,s]=Xe(e,t);return a<H-.25&&o>ae.west-1&&o<ae.east+1&&s>M.north-1&&s<ae.south+1}const ut=[[$e-.8,ie[0]],[$e-.8,ie[1]],[Se+.6,ie[0]],[Se+.6,ie[1]]].map(([e,t])=>de(...vt(e,t))),[Sa,$a]=de(0,0),[Ra,_a]=de(0,-1),La={box:[0,1].flatMap(e=>[Math.min(...ut.map(t=>t[e])),Math.max(...ut.map(t=>t[e]))]),deep:!0,floor:(e,t,a)=>{var o;return((o=Be(e,t,a))==null?void 0:o.floor)??-1/0},ceiling(e,t,a){const o=Be(e,t,a);return o?Math.min(o.ceiling-.2,o.floor+2.3):-1/0},carry(e,t,a){const o=Be(e,t,a);if(o!=null&&o.carry&&o.x<A.from&&o.x>A.to)return[(Ra-Sa)*A.speed*o.carry,(_a-$a)*A.speed*o.carry]}},u={floor:0,wall:1,ceiling:2,beam:3,lamp:4,steel:5,rubber:6,stone:7,glass:8,column:9,brown:10,ribbed:11,vault:12,dark:13,edge:14,tread:15,rock:16,guard:17},ja=`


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
}`,Da=`
uniform vec2 lightSize;uniform vec3 colours[18];
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
#ifdef TREADS
${ja}
#else
attribute vec2 lit;attribute float finish;
#endif
void main(){
#ifdef TREADS
tread(at,facing,spot,nose);kind=${u.tread}.;
#else
at=position;facing=normal;spot=lit;kind=finish;nose=0.;
#endif
spot/=lightSize;tone=colours[int(kind+.5)];
gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(at,1.);
}`,z=e=>e.toFixed(3),qe=({west:e,east:t,north:a,south:o})=>`vec4(${[e,t,a,o].map(z).join(",")})`,Ta=`
uniform sampler2D baked,minerals;uniform float peak;uniform vec3 eyeAt;
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
bool within(vec2 p,vec4 b){return p.x>b.x&&p.x<b.y&&p.y>b.z&&p.y<b.w;}

float rows(vec2 q,vec4 across,vec3 along,float blur){
float w=abs(mod(q.y-across.x+.5*across.y,across.y)-.5*across.y)-across.z,u=mod(q.x-along.x,along.y);
float side=1.-smoothstep(-.5*blur,.5*blur,w),run=smoothstep(-.5*blur,.5*blur,min(u,along.z-u));
return side*run*min(1.,2.4*across.z/blur+.25);
}

vec3 mirrored(vec3 p,vec3 r){
float top=2.05;vec4 across=vec4(${z(De.north+.9)},1.675,.1,0.);vec3 along=vec3(${z(De.west+2.75)},4.2,2.9);
vec4 room=${qe(De)};
if(p.y>-.9){top=3.33;across=vec4(${z(ae.north+1.5)},2.8,.07,0.);along=vec3(${z(ae.west+.6)},3.1,2.5);room=${qe(ae)};}
else if(p.y>-3.){top=2.14;across=vec4(${z(be.north+1.8)},4.2,.08,0.);along=vec3(${z(be.west+1.2)},3.6,2.6);room=${qe(be)};}
else if(p.y<-20.){top=-18.86;across=vec4(${z(le.north+1.6)},2.55,.07,0.);along=vec3(${z(U.west+.8)},9.,3.5);room=vec4(-140.,${z(U.foot)},${z(le.north)},${z(le.south)});}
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
if(kind==${u.floor}.){

vec2 slab=at.xz/.3,aa=max(vec2(.001),fwidth(slab)),cut=abs(fract(slab)-.5);
float each=textureLod(minerals,(floor(slab)+.5)/256.,0.).r-.5,speck=texture2D(minerals,at.xz*2.3).r-.5;
vec2 line=smoothstep(.5-.008-aa,vec2(.5),cut);
float joint=max(line.x,line.y)*(1.-smoothstep(.3,.9,max(aa.x,aa.y)));
if(at.y<-4.&&at.y>-5.){
vec2 q=at.xz-vec2(${z(Te.u)},${z(Te.w)});float r=length(q)/${z(Te.radius)};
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
}else if(kind==${u.wall}.){

vec2 panel=vec2(flat2.x/.9,flat2.y/.6),aa=max(vec2(.001),fwidth(panel)),cut=abs(fract(panel)-.5);
vec2 line=smoothstep(.5-vec2(.006,.005)-aa,vec2(.5),cut);
float each=textureLod(minerals,(floor(panel)+.5)/256.,0.).r-.5;
c*=1.+.05*each+.05*cloud;c*=1.-.38*max(line.x,line.y)*(1.-smoothstep(.2,.7,max(aa.x,aa.y)));mirror=.6;
}else if(kind==${u.ceiling}.){
float slat=abs(fract(at.z/.2)-.5),aa=max(.001,fwidth(at.z/.2));
c*=1.-.6*smoothstep(.36-aa,.42,slat)*(1.-smoothstep(.2,.7,aa));
}else if(kind==${u.vault}.){
float seam=abs(fract(at.x/1.55)-.5),aa=max(.001,fwidth(at.x/1.55));
c*=1.-.35*smoothstep(.494-aa,.5,seam)*(1.-smoothstep(.2,.7,aa))+.04*cloud;
}else if(kind==${u.brown}.){

vec2 brick=flat2/vec2(.092,.13),aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5,fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
vec2 line=smoothstep(.46-aa,vec2(.5),cut);

float column=smoothstep(.12,.2,textureLod(minerals,vec2(floor(brick.x/3.)+.5,7.5)/256.,0.).r-.5)*step(.4,fract(floor(brick.y/9.)*.37+floor(brick.x/3.)*.61));
c*=1.+(.24*each-.2*column-.26*max(line.x,line.y))*fade+.12*cloud;mirror=.4;
}else if(kind==${u.ribbed}.){
float rib=fract((w.x>w.z?at.z:at.x)/.16),aa=fwidth((w.x>w.z?at.z:at.x)/.16);
c*=1.+.5*cos(rib*6.283)*(1.-smoothstep(.25,.8,aa));
}else if(kind==${u.rock}.){


float pit=texture2D(minerals,flat2*.9).r-.5,wash=texture2D(minerals,flat2/7.).r-.5,crumb=texture2D(minerals,flat2*.37+.31).r-.5;
float hole=smoothstep(.04,.30,.6*pit+.55*crumb+.35*grain),lit2=smoothstep(.02,.28,-.5*pit-.6*crumb);
c*=1.+(.7*grain+.35*lit2-.62*hole)*near+.35*cloud+.45*wash;
}else if(kind==${u.stone}.)c*=1.+.35*grain*near+.1*cloud;
else if(kind==${u.column}.)c*=1.+.05*grain*near;
else if(kind==${u.steel}.||kind==${u.rubber}.){c*=1.+.08*grain;mirror=kind==${u.steel}.?1.4:.6;}
else if(kind==${u.tread}.){
float comb=at.z/.0091,rib=abs(fract(comb)-.5)*2.,fine=1.-smoothstep(.3,.9,fwidth(comb));
c*=1.+.7*(rib-.5)*fine;

float soft=clamp(fwidth(nose),.015,.3);
if(normal.y>.5)c=mix(c,vec3(.80,.62,.12),smoothstep(.915-soft,.915+soft,nose)*(1.-smoothstep(16.,30.,far)));else c*=.55;
}
c*=light;
if(kind==${u.lamp}.)c=vec3(1.28,1.30,1.27);
#ifdef CLEAR
mirror=2.;c=vec3(.10,.12,.12);
#endif
if(mirror>0.){
vec3 r=reflect(-view,normal);float bare=1.-max(0.,dot(normal,view)),shine=mirror*(.05+.6*pow(bare,4.));
bool level=normal.y>.7;
vec3 seen=level?mirrored(at,normalize(vec3(r.x,abs(r.y),r.z)+vec3(.003,0.,.004)*grain*near)):vec3(.42,.42,.41)*(.55+.75*smoothstep(-.1,.75,r.y))*(.4+.6*min(1.,light.g));
if(kind==${u.steel}.)c=c*.55+seen*tone*.75;else c=mix(c,seen,min(.6,shine));
}

vec3 over=max(c-.78,0.);c=c-over+over/(1.+over*4.4);
gl_FragColor=vec4(c,1.);
#ifdef CLEAR
gl_FragColor.a=.10+.55*pow(1.-max(0.,dot(normal,view)),4.);
#endif
}`,Qe={[u.floor]:[.8,.765,.695],[u.wall]:[.73,.705,.65],[u.ceiling]:[.7,.7,.68],[u.beam]:[.5,.445,.365],[u.column]:[.6,.51,.435],[u.guard]:[.335,.235,.185],[u.ribbed]:[.19,.155,.125],[u.vault]:[.12,.125,.135],[u.glass]:[.07,.62,.27]},Ea={...Qe,[u.steel]:[.5,.37,.17]};Object.fromEntries(Object.entries(Qe).map(([e,[t,a,o]])=>[e,.8*(.3*t+.6*a+.1*o)]));function kt({count:e,seed:t,legs:a,find:o,height:s,toWorld:n}){const i=[],c=[0,0],d=[0,0],w={u:0,y:0,settled:0};function y(_,p,h){const r=a(_,p),S=1.15+.35*p();h.speed=S;const pe=ia(h);let P=0;for(const b of r){if(b.walk){const Y=Zt(b.walk);b.path=Gt({length:Y.length,place:(B,g)=>ea(Y,B,g)},{find:o,height:b.y===void 0?s:()=>b.y,speed:S,cycle:pe})}b.lasts=b.path?b.path.lasts:b.ride?Jt(b.ride):b.wait??b.away,b.starts=P,P+=b.lasts}return{legs:r,total:P,speed:S,shift:P*p()}}const x=Array.from({length:e},(_,p)=>{const h=na(ra([p,t]));h();const r=oa({attendance:sa(p*7+3),locked:!0,ground:0,phase:h(),size:.92+.12*h(),skin:Math.sqrt(h()),hair:h(),choice:h(),coat:lt[Math.floor(h()*lt.length)]});return r.idles=h()<.6?Pe.phone:Pe.waiting,r.way=y(p,h,r),r.stepping=Ot(),r});return function(p,h){i.length=0;for(const r of x){const{legs:S,total:pe,speed:P,shift:b}=r.way,Y=(p+b)%pe;let B=S.length-1;for(;S[B].starts>Y;)B--;const g=S[B],G=Y-g.starts;if(g.away)continue;let L,k,j=0,F=1,N,$=0;if(r.feet=void 0,g.path){const{length:R,along:D,step:oe,place:V}=g.path,f=D(G);if(V(f,c),V(Math.min(R,f+.3),d),[L,k]=c,R-f<.3){const Me=V(R-.3,d);j=L-Me[0],F=k-Me[1]}else j=d[0]-L,F=d[1]-k;N=oe(f,r.feet=r.stepping),$=Math.min(ct(G/.6),ct((g.lasts-G)/.6)),r.phase=r.feet.phase}else if(g.ride)Wt(g.ride,g.way,G,p-G,w),L=w.u,N=w.y,k=g.w+.12*w.settled,j=-g.way,F=0,g.lies&&([L,k]=g.lies(L,k),[j,F]=g.lies(j,F));else{[L,k]=g.at,N=g.y??s(g.at);const R=g.turn+.35*Math.sin(p*.05+b);j=Math.sin(R),F=Math.cos(R)}const ve=Math.hypot(j,F)||1,[xe,he]=n(L,k),[ke,Le]=n(L+j/ve,k+F/ve),J=Math.atan2(ke-xe,Le-he);r.dir=J,r.dx=Math.sin(J),r.dz=Math.cos(J),r.walk=$,r.rested=1-$,r.prop=$<.5&&!g.ride?r.idles:Pe.none,r.vx=r.dx*P*$,r.vz=r.dz*P*$,r.px=r.ax=xe,r.pz=r.az=he,r.y=N,r.ground=0,r.gaze=.4*Math.sin(p*.17+b)*(1-$),r.dt=0,r.time=p,r.wanted=r.attendance<h,i.push(r)}return i}}const Fa=34,Ue=e=>(rt[e][0]+rt[e][1])/2,Q=I.lanes.find(({way:e})=>e>0).w,Z=I.lanes.find(({way:e})=>e<0).w,we=W.lanes.find(({way:e})=>e>0).w,mt=W.lanes.filter(({way:e})=>e<0).map(({w:e})=>e),wt=[[-22.6,11.2],[-8,7.3],[3.5,11.3],[12,7.4],[-3,11.3]];function Ia(e,t){const[a,o]=wt[e%wt.length],s=[a+2*t()-1,o],n=.5*t(),i=mt[e%mt.length],c=Ue(i<34?0:i<36?1:4),d=[-105-9*t(),31.5+8*t()],w=[-50+14*t(),27+20*t()],y=ce.open?[{walk:[[I.to-.1,Q],[-28,Q],[-38,32.5+7*t()],[-52,35.5+t()],[-59.5,we],[W.from+.1,we]]},{ride:W,w:we,way:1},{walk:[[W.to-.1,we],[-96.6,we],[-98.2,Ue(3)],[-100.6,Ue(3)],[-103,36],d]},{wait:15+90*t(),at:d,turn:t()<.5?0:Math.PI},{walk:[d,[-102.6,c],[-100.6,c],[-98.2,c],[-96.6,i],[W.to-.1,i]]},{ride:W,w:i,way:-1},{walk:[[W.from+.1,i],[-59.5,i],[-50,38.6+2*t()],[-36,37.5+3*t()],[-28.4,Z],[I.to-.1,Z]]}]:[{walk:[[I.to-.1,Q],[-28,Q],[-36,32.5+7*t()],w]},{wait:20+60*t(),at:w,turn:6*t()},{walk:[w,[-36,37.5+3*t()],[-28.4,Z],[I.to-.1,Z]]}];return[{wait:8+40*t(),at:s,turn:o>9?Math.PI:0},{walk:[s,[-14.9-n,10.4],[-14.9-n,14],[-14.9-n,21],[-15-n,31],[-16.4,Q],[I.from+.1,Q]]},{ride:I,w:Q,way:1},...y,{ride:I,w:Z,way:-1},{walk:[[I.from+.1,Z],[-16.2,Z],[-13+n,32],[-12.7+n,21],[-12.7+n,14],[-12.7+n,10.4],s]}]}function Pa([e,t]){return e<W.to?T.platform:e<I.to?T.compass:t<C.from+C.steps*C.tread/2?T.tunnel:T.deck}const Ba={p:C.from+C.steps*C.tread,q:C.from,low:T.deck,high:T.tunnel,count:C.steps,first:0},qa=([e,t])=>e>C.west&&e<C.east?{flight:Ba,a:t}:void 0;function Ua(){let e,t;return function(o,s){return t!==ce.open&&(t=ce.open,e=kt({count:Fa,seed:1982,legs:Ia,find:qa,height:Pa,toWorld:de})),e(o,s)}}const Ca=12,[se]=K,[ne,ge]=K.map(e=>e.lanes[0].w),Ha=(Ye+Ne)/2,Oa=[[13.2,-4.4],[12.2,5.6],[16.5,-2.6],[15.4,3.4]],Wa=[[-11,-4.8],[-7.6,7.2],[-11.2,8.4],[-7.5,-6.2]];function Ga(e,t){const a=([c,d])=>[c+t()-.5,d+t()-.5],o=a(Oa[e%4]),s=a(Wa[(e>>1)%4]),n=Ha+(e%2?.55:-.55)+.3*(t()-.5),i=e%3===0;return[{wait:6+30*t(),at:o,turn:6*t()},...i?[{walk:[o,[11,ne+.4],[10.4,ne],[se.from+.1,ne]]},{ride:se,w:ne,way:1},{walk:[[se.to-.1,ne],[-2.6,ne],[-5.5,.8],[-8.8,.8],s]}]:[{walk:[o,[11,n+.4],[10,n],[E.from+.2,n],[E.to-.2,n],[-1.5,n],[-5.5,.8],[-8.8,.8],s]}],{wait:5+25*t(),at:s,turn:6*t()},{walk:[s,[-9.4,-.6],[-6,-.8],[-2.6,ge],[se.to-.1,ge]]},{ride:se,w:ge,way:-1},{walk:[[se.from+.1,ge],[10.4,ge],o]}]}const Ja={p:E.to,q:E.from,low:fe,high:H,count:E.steps,first:0},Va=kt({count:Ca,seed:1919,legs:Ga,toWorld:(e,t)=>de(...vt(e,t)),find:([e,t])=>t>Ye&&t<Ne&&e>$e&&e<9.4?{flight:Ja,a:e}:void 0,height:([e])=>e>(E.from+E.to)/2?H:fe}),Xa=(e,t,a)=>{const o=Va(e,t);return a?o.filter(s=>s.y>xt(Ke-2.5)):o},Ka=[[.8,.795,.77],[.74,.745,.735],[.2,.2,.205],[.15,.15,.155],[1,1,1],[.52,.535,.54],[.035,.036,.038],[.46,.45,.435],[.5,.6,.6],[.74,.73,.7],[.29,.185,.12],[.115,.115,.12],[.72,.72,.7],[.125,.125,.13],[.85,.66,.12],[.16,.165,.17],[.4,.385,.36],[.42,.34,.13]].map(e=>new ye(...e));async function He(e){const t=await Bt(e);if(!t.ok)throw Error(e+" "+t.status);const a=await createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=Ve(new Dt(a));return o.format=Tt,o.minFilter=o.magFilter=Et,o.generateMipmaps=o.flipY=!1,o.needsUpdate=!0,o}function Oe(e){const t=[],a=[],o=[],s=[];for(const i of e)for(let c=-1;c<=i.steps;c++){const{x:d,y:w,w:y,h:x}=i.chart;for(const _ of[0,1]){const p=t.length/4;for(const[h,r]of _?[[1,0],[1,1]]:[[0,0],[1,0]])for(const S of[-1,1])t.push(i.flight,i.way,i.w,i.half),a.push(c,h,S,r),o.push(_?-Math.max(d,.001):d,w,y,x);s.push(p,p+2,p+1,p+1,p+2,p+3)}}const n=new Re;n.setAttribute("position",new te(new Uint8Array(t.length/4*3),3));for(const[i,c]of Object.entries({lane:t,step:a,chart:o}))n.setAttribute(i,new te(new Float32Array(c),4));return n.setIndex(s),n}function Ya(e,t){const a=document.createElement("canvas"),o=a.getContext("2d");a.width=1024,a.height=128,o.fillStyle="#eef0ee",o.fillRect(0,0,1024,128),o.fillStyle="#d2182a",o.fillRect(0,0,1024,74),o.fillStyle="#fff",o.textBaseline="middle";const s=["bold 44px Arial","44px Arial"],n=[e,t].map((d,w)=>(o.font=s[w],o.measureText(d).width));let i=(1024-n[0]-32-n[1])/2;for(const[d,w]of[e,t].entries())o.font=s[d],o.fillText(w,i,39),i+=n[d]+32;const c=Ve(new gt(a));return c.anisotropy=4,c}function Mt(){const e=document.createElement("canvas"),t=e.getContext("2d");e.width=1024,e.height=640;const a=(s,n,i,c,d,w)=>{t.font=c,t.fillStyle=d,t.fillText(s,n,i,w)};t.textBaseline="middle";for(const s of[0,1,2,3])t.fillStyle="#eef0ee",t.fillRect(0,s*128,1024,128),t.fillStyle="#d2182a",t.fillRect(0,s*128,1024,74);a("Rautatientori",190,39,"bold 44px Arial","#fff"),a("Järnvägstorget",486,39,"44px Arial","#fff"),a("Central Railway Station",795,40,"italic 30px Arial","#fff",220),a("Metro",100,167,"bold 46px Arial","#fff"),a("Rautatientori  Järnvägstorget",262,167,"38px Arial","#fff"),t.fillStyle="#fff",t.fillRect(16,138,58,54),a("M",23,167,"bold 50px Arial","#d2182a"),a("↓",26,229,"bold 44px Arial","#17305a"),a("Ulos",100,295,"bold 46px Arial","#fff"),a("Ut   Exit",218,295,"44px Arial","#fff");for(const[s,n]of["K","L"].entries())t.fillStyle="#17305a",t.fillRect(100+s*74,336,58,44),a(n,116+s*74,360,"bold 36px Arial","#fff");a("↑",26,359,"bold 44px Arial","#17305a"),a("Rautatieasema",100,423,"bold 44px Arial","#fff"),a("Järnvägsstation",436,423,"44px Arial","#fff"),t.fillStyle="#17305a",t.fillRect(100,464,58,44),a("J",119,488,"bold 36px Arial","#fff"),a("↑",26,487,"bold 44px Arial","#17305a"),t.fillStyle="#1243b8",t.fillRect(0,512,1024,128),t.fillStyle="#d2182a",t.fillRect(452,526,100,100),t.fillStyle="#fff",t.fillRect(440,520,4,112),a("↓",380,578,"bold 84px Arial","#fff"),a("M",466,580,"bold 82px Arial","#fff"),a("Asematunneli",580,552,"bold 44px Arial","#fff"),a("Stationstunneln",580,602,"44px Arial","#fff");const o=Ve(new gt(e));return o.anisotropy=4,o}const Na=5;function Qa(e,t){const a=[],o=[],s=[];for(const{at:i,way:[c,d],size:[w,y],row:x,part:[_,p]=[0,1]}of e){const h=a.length/3;for(const[r,S]of[[0,0],[1,0],[1,1],[0,1]])a.push(i[0]+c*w*r,i[1]+y*S,i[2]+d*w*r),o.push(_+(p-_)*r,1-(x+1-S)/t);s.push(h,h+1,h+2,h,h+2,h+3)}const n=new Re;return n.setAttribute("position",new Ce(a,3)),n.setAttribute("uv",new Ce(o,2)),n.setIndex(s),n}const At=(e=null,t)=>_e(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-0fUuXo3L.js",import.meta.url),{type:"module"}),e&&{rails:e,station:t},e?[e]:[]),Za=()=>_e(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-0fUuXo3L.js",import.meta.url),{type:"module"}),"stairs"),eo=(e,t)=>_e(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-0fUuXo3L.js",import.meta.url),{type:"module"}),{rails:e,crossing:t},[e]),to=e=>_e(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-0fUuXo3L.js",import.meta.url),{type:"module"}),{wayUp:e},[]);function ze(e,t=e.inner){const a=new Re;return a.setAttribute("position",new te(e.position,3)),a.setAttribute("normal",new te(e.normal,3,!0)),a.setAttribute("lit",new te(e.lit,2)),a.setAttribute("finish",new te(e.ids,1)),a.setIndex(new te(e.index.slice(0,t),1)),a.computeBoundingSphere(),a}const We=(e,t,a,o,s,n={})=>({minerals:Nt,baked:{value:e},peak:{value:t.peak},lightSize:{value:new Ft(t.width,t.height)},eyeAt:{value:a},colours:{value:Ka.map((i,c)=>n[c]?new ye(...n[c]):i)},belts:{value:o},ends:{value:s}}),re=(e,t={},a=!1)=>new Je({vertexShader:Da,fragmentShader:Ta,uniforms:e,defines:t,transparent:a,depthWrite:!a,side:yt}),Ge=(e,t,a=Na)=>new ee(Qa(e,a),new Je({uniforms:{picture:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}"}));function zt(e=[{u:U.west+.12,w:(U.panes[0]+U.panes[1])/2,half:(U.panes[1]-U.panes[0])/2,height:2.6}]){const t=new Re,a=T.platform;return t.setAttribute("position",new Ce(e.flatMap(({u:o,w:s,half:n,height:i,y:c=a})=>[o,c,s-n,o,c,s+n,o,c+i,s+n,o,c+i,s-n]),3)),t.setIndex(e.flatMap((o,s)=>[0,1,2,0,2,3].map(n=>4*s+n))),new ee(t,new Je({vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}",side:yt}))}function St({x:e,z:t,yaw:a}=ta,o=0){const s=new jt;return s.position.set(e,o,t),s.rotation.y=a,s.updateMatrixWorld(!0),s}async function ao(e,t,a){const[{solid:o,clear:s,treads:n,signs:i},c,d,w]=await Promise.all([At(),He("/metro-way-light.webp"),Za(),He("/hall-stairs-light.webp")]),y=St(),x=new ye,_=Ee.map(l=>new Ae(l.flat,l.run,l.depth,0)),p=We(c,da,x,_,Ee.map(l=>new Ae(l.from,l.to,l.high,l.low)),Qe),h=new ee(ze(s),re(p,{CLEAR:!0},!0));h.renderOrder=qt.metroGlass,y.add(new ee(ze(o),re(p)),h);const[r]=y.children,{attributes:S,index:pe}=r.geometry;Ut(r,Ct(S.position.array,3,pe.array),void 0,!0),r.userData.goesBelow=!0;const P=new ee(Oe(n),re(p,{TREADS:!0})),b=y.children[0].geometry.boundingSphere,Y=new It(new ye(U.west,T.platform+2,le.middle),5),B=Mt(),g=Ge(i,B),G=zt();y.add(P,g,G);const L=new ye,[k]=K,j=new Ae(k.flat,k.run,k.depth,0),F=new Ae(k.from,k.to,k.high,k.low),N=We(w,ma["Rautatientori J way"],L,[j,j],[F,F],Ea),$=[new ee(ze(d.solid),re(N)),new ee(Oe(d.treads),re(N,{TREADS:!0})),Ge(d.signs,B)];for(const l of $)l.rotation.y=Math.PI/2,l.userData.goesBelow=!0;$[1].geometry.boundingSphere=$[0].geometry.boundingSphere,y.add(...$);const ve=[y.children[0],y.children[1],P,g];await Fe(),e.initTexture(c),await Fe(),e.initTexture(w),await Fe(),e.initTexture(B),await Ie(e,y.children,t,1,a);const xe=new Pt().copy(y.matrixWorld).invert(),he=Ua(),ke=[],Le=l=>!Kt(x.y,l.y),J={inside:!1,speed:0,tunnel:1,hall:1,crowd:.35,escalators:Vt};let R,D=!1,oe=!1,V,f;const Me={upload:l=>e.initTexture(l),ready:l=>Ie(e,l,t,1,a)};function $t(l){const v=Math.hypot(x.x+45,x.z-30);!f&&v<80&&l.y<14?(f={},st(async()=>{const{stationTunnel:m}=await import("./station-tunnel-BQf3Ah-U.js");return{stationTunnel:m}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])).then(({stationTunnel:m})=>m(Me)).then(m=>{if(!R)return m.release();f=m,y.add(m.group),m.group.updateMatrixWorld(!0),m.open()}).catch(m=>{console.warn("Station tunnel unavailable",m),setTimeout(()=>{f=void 0},2e4)})):f!=null&&f.release&&(v>150||l.y>60)&&(f.release(),f=void 0)}function Rt(){V=st(async()=>{const{platformHall:l}=await import("./metro-hall-Bc9RcArn.js");return{platformHall:l}},__vite__mapDeps([21,1,6,7,4,18,10,2,3,5,8,9,11,12,13,14,15,16,17,19,22,23,24])).then(({platformHall:l})=>l(v=>{const m=[];for(const q of v)q.traverse(X=>{X.isMesh&&m.push(X)});return Ie(e,m,t,1,a)})),V.catch(l=>{console.warn("Platform hall unavailable",l),setTimeout(()=>{V=void 0},2e4)})}function Ze(){O.place===J&&(O.walk(!1),O.sheltered=!1,O.place=void 0)}return{group:y,open(){O.add(y),ce.way={update:(...v)=>this.update(...v),people:he};const l=[it({...Xt,people:(v,m,q)=>D?he(m,q).filter(Le):ke}),it({...La,people:(v,m,q)=>D&&x.y>T.deck||oe?Xa(m,q,oe):ke})];je.edge=v=>Aa(v.x,v.z,v.y)?Ma:null,je.below=za,R=()=>{for(const v of l)v();je.edge=null}},update(l,v){var at,ot;x.copy(l).applyMatrix4(xe);const{x:m,y:q,z:X}=x,_t=q<T.platform+3&&(m<U.west-.5||X<le.north-.5||X>le.south+.5||m>U.east);for(const{geometry:ue}of ve)ue.boundingSphere=_t?Y:b;G.visible=!ce.open,$t(l);const et=!!((at=f==null?void 0:f.inside)!=null&&at.call(f,l));D=et||l.y<3.6&&Qt(l.x,l.z,l.y)>-1/0,D&&!V&&Rt(),oe=!D&&q<aa.spring&&Math.abs(m)<19&&X<6&&X>-37,L.set(-X,q,m);for(const ue of $)ue.visible=oe||D&&q>T.deck;const tt=et||D&&x.z>bt;O.walk(tt),O.sheltered=D,J.tunnel=tt?1:.6,J.hall=x.x<be.east+.1&&x.z>be.north?1:.6,O.place=D?J:void 0,(ot=f==null?void 0:f.update)==null||ot.call(f,x,D,v),j.w=v/k.seconds%1,Ee.forEach((ue,Lt)=>{_[Lt].w=v/ue.seconds%1})},away:Ze,release(){var l;(l=f==null?void 0:f.release)==null||l.call(f),R==null||R(),R=void 0,ce.way=void 0,Ze(),O.remove(y),c.dispose(),w.dispose(),B.dispose();for(const{geometry:v,material:m}of y.children)v.dispose(),m.dispose()}}}const uo=Object.freeze(Object.defineProperty({__proto__:null,crossingParts:eo,lightMap:He,metroMeshes:At,metroWay:ao,namePicture:Ya,partGeometry:ze,signPicture:Mt,signPlates:Ge,slats:zt,stationGroup:St,stepGeometry:Oe,wayMaterial:re,wayUniforms:We,wayUpMeshes:to},Symbol.toStringTag,{value:"Module"}));export{St as a,Oe as b,We as c,Qe as d,ma as e,to as f,u as g,zt as h,eo as i,Mt as j,uo as k,He as l,At as m,Ya as n,ze as p,kt as r,Ge as s,re as w};
