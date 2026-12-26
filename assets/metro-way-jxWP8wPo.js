const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/station-tunnel-BHMmcVoP.js","assets/core-ChOuTcgi.js","assets/index-wLSZc6DE.js","assets/broad-list-C_Dn5mp3.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-CpVgDY_H.js","assets/three-DWDGjvkb.js","assets/carriage-materials-pilaA_pG.js","assets/index-CXU-7X4V.css","assets/footpath-CUFbDe_c.js","assets/hall-folk-B8g6hvgn.js","assets/shelter-life-DcvRMo6B.js","assets/pedestrian-rig-jLGnYWnM.js","assets/report-window-DK6XMeFS.js","assets/street-life-CqPZC9zx.js","assets/walk-cycle-BtkjmlO8.js","assets/street-random-BXc0GSDN.js","assets/ways-up-CIEFlyrv.js","assets/metro-Bqh2XIwX.js","assets/station-front-DoJhKgQA.js","assets/metro-hall-CIeJeiUg.js","assets/metro-riders--hPNKLkS.js","assets/metro-cabin-IRPUigQX.js","assets/metro-leaves-B3eC8GLL.js"])))=>i.map(i=>d[i]);
import{ah as K,af as Je,cq as dt,cr as kt,B as Se,F as qe,ce as Mt,bg as zt,$ as At,ag as Y,D as pt,a as St,V as me,f as xe,cm as $t,M as Rt,ci as et}from"./core-ChOuTcgi.js";import{I as _t,G as $e,d as Lt,n as jt,U as Dt}from"./kauppatori-CpVgDY_H.js";import{p as Ve}from"./card-only-RD6dG7wJ.js";import{t as tt,b as Tt,l as R,p as Me,h as Le,d as we,u as se,e as E,v as je,n as It,g as Bt,f as Ft,k as Et,w as L,i as W,q as re,c as P,j as at,x as De,y as Pt,o as qt,z as Ct,m as Ht}from"./footpath-CUFbDe_c.js";import{be as Ut,c5 as Wt,ag as Te,c6 as Ie,bG as U,bH as Ot,bC as ot}from"./index-wLSZc6DE.js";import{w as Ce,t as ye,l as Q,a as Gt,c as st,s as rt,k as Jt,p as Vt,f as Nt,n as Xt}from"./hall-folk-B8g6hvgn.js";import{p as Kt,a as Yt}from"./shelter-life-DcvRMo6B.js";import{p as Be}from"./street-life-CqPZC9zx.js";import{s as Qt,l as Zt}from"./street-random-BXc0GSDN.js";import{s as ea}from"./walk-cycle-BtkjmlO8.js";const ta=1024,aa=356,oa=2.9192,sa={width:ta,height:aa,peak:oa},ra={shape:"9a67eabf8041e449",width:1024,height:280,peak:1.8058},na={shape:"cf18719e691170e6",width:1024,height:156,peak:1.2795},ia={Hakaniemi:ra,"Helsingin yliopisto east":{shape:"44d757b660ad89c2",width:1024,height:264,peak:2.1323},"Helsingin yliopisto west":{shape:"ee63390bc21b911b",width:1024,height:264,peak:2.0807},"Sörnäinen east":{shape:"d0e79cc6b12889a4",width:1024,height:260,peak:2.2585},"Sörnäinen west":{shape:"2a365dfc44ce9858",width:1024,height:260,peak:2.0893},Herttoniemi:na,Itäkeskus:{shape:"88e0d1bdac35fcff",width:1024,height:192,peak:1.9512},"Hakaniemi way":{shape:"b904b6ccaf56402d",width:1024,height:212,peak:2.4886},"Helsingin yliopisto crossing":{shape:"089c49ceccb90182",width:1024,height:24,peak:1.4011},"Sörnäinen crossing":{shape:"2cae22e433e7bbde",width:1024,height:24,peak:1.4215},"Herttoniemi way":{shape:"31aac8d2ee4f24b7",width:1024,height:48,peak:1.461},"Itäkeskus way":{shape:"24ab1acd7aeaf053",width:1024,height:76,peak:1.4299},"Rautatientori ring":{shape:"f430787c9d3b6745",width:1024,height:136,peak:2.9691},"Rautatientori A way":{shape:"6b3a119d93e70fc4",width:1024,height:48,peak:1.3359},"Rautatientori J way":{shape:"3b0968819dab4a86",width:1024,height:56,peak:2.6252}},la=(e,t)=>[-t,e],ht=(e,t)=>[t,-e],ge=9.2,Ae=-6.4,Ne=3.5,O=[Ce.west,Ce.east],{tunnel:ne}=R,pe={low:Me.ceiling,high:Q-.32,from:2.6},ie={w:Ce.west+.95,way:-1},d=Tt(8.8,8.8-(Q-ne)/Math.tan(Math.PI/6)-2,Q,ne,.65,[ie]),Re=ie.w+d.half+.25,x={from:d.begin,to:d.begin-22*.3,steps:22,south:O[1],rail:(Re+O[1])/2},He=e=>Q-(Q-ne)*Math.max(0,Math.min(1,(x.from-e)/(x.from-x.to))),nt=.36,ke=.2,ca=e=>()=>e,fa=e=>pe.low+(pe.high-pe.low)*Math.max(0,Math.min(1,(e-pe.from)/(Ne-pe.from))),da=e=>e<Ne?fa(e):1/0,it=[d.to-tt-.15,d.from+tt+.15],pa=[{area:[Ae-.8,x.to+.1,O[0]+nt,O[1]-nt],floor:ca(ne)},{area:[x.to-.2,ge+.6,Re+ke,x.rail-ke],floor:He},{area:[x.to-.2,ge+.6,x.rail+ke,O[1]-ke],floor:He},{area:[d.to-1.2,ge+.6,ie.w-d.half+.2,ie.w+d.half-.2],floor:d.height,carry:!0}],ha=([e,t,o,a],r,s)=>r>=e&&r<=t&&s>=o&&s<=a,ua=(e,t)=>e>it[0]&&e<it[1]&&Math.abs(t-ie.w)<d.half+.45&&Math.abs(t-ie.w)>d.half-.2;function Fe(e,t,o){const[a,r]=la(...Gt(e,t));if(!ua(a,r)){for(const s of pa)if(ha(s.area,a,r)){const i=s.floor(a);if(Ut(i,o))return{x:a,floor:i,ceiling:da(a),carry:s.carry}}}}const lt=[[Ae-.8,O[0]],[Ae-.8,O[1]],[ge+.6,O[0]],[ge+.6,O[1]]].map(([e,t])=>ye(...ht(e,t))),[ma,wa]=ye(0,0),[ga,ya]=ye(0,-1),va={box:[0,1].flatMap(e=>[Math.min(...lt.map(t=>t[e])),Math.max(...lt.map(t=>t[e]))]),deep:!0,floor:(e,t,o)=>{var a;return((a=Fe(e,t,o))==null?void 0:a.floor)??-1/0},ceiling(e,t,o){const a=Fe(e,t,o);return a?Math.min(a.ceiling-.2,a.floor+2.3):-1/0},carry(e,t,o){const a=Fe(e,t,o);if(a!=null&&a.carry&&a.x<d.from&&a.x>d.to)return[(ga-ma)*d.speed,(ya-wa)*d.speed]}},z={floor:0,wall:1,ceiling:2,beam:3,lamp:4,steel:5,rubber:6,stone:7,glass:8,column:9,brown:10,ribbed:11,vault:12,dark:13,edge:14,tread:15,rock:16,guard:17},ba=`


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
}`,xa=`
uniform vec2 lightSize;uniform vec3 colours[18];
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
#ifdef TREADS
${ba}
#else
attribute vec2 lit;attribute float finish;
#endif
void main(){
#ifdef TREADS
tread(at,facing,spot,nose);kind=${z.tread}.;
#else
at=position;facing=normal;spot=lit;kind=finish;nose=0.;
#endif
spot/=lightSize;tone=colours[int(kind+.5)];
gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(at,1.);
}`,A=e=>e.toFixed(3),Ee=({west:e,east:t,north:o,south:a})=>`vec4(${[e,t,o,a].map(A).join(",")})`,ka=`
uniform sampler2D baked,minerals;uniform float peak;uniform vec3 eyeAt;
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
bool within(vec2 p,vec4 b){return p.x>b.x&&p.x<b.y&&p.y>b.z&&p.y<b.w;}

float rows(vec2 q,vec4 across,vec3 along,float blur){
float w=abs(mod(q.y-across.x+.5*across.y,across.y)-.5*across.y)-across.z,u=mod(q.x-along.x,along.y);
float side=1.-smoothstep(-.5*blur,.5*blur,w),run=smoothstep(-.5*blur,.5*blur,min(u,along.z-u));
return side*run*min(1.,2.4*across.z/blur+.25);
}

vec3 mirrored(vec3 p,vec3 r){
float top=2.05;vec4 across=vec4(${A(Le.north+.9)},1.675,.1,0.);vec3 along=vec3(${A(Le.west+2.75)},4.2,2.9);
vec4 room=${Ee(Le)};
if(p.y>-.9){top=3.33;across=vec4(${A(Me.north+1.5)},2.8,.07,0.);along=vec3(${A(Me.west+.6)},3.1,2.5);room=${Ee(Me)};}
else if(p.y>-3.){top=2.14;across=vec4(${A(we.north+1.8)},4.2,.08,0.);along=vec3(${A(we.west+1.2)},3.6,2.6);room=${Ee(we)};}
else if(p.y<-20.){top=-18.86;across=vec4(${A(se.north+1.6)},2.55,.07,0.);along=vec3(${A(E.west+.8)},9.,3.5);room=vec4(-140.,${A(E.foot)},${A(se.north)},${A(se.south)});}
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
if(kind==${z.floor}.){

vec2 slab=at.xz/.3,aa=max(vec2(.001),fwidth(slab)),cut=abs(fract(slab)-.5);
float each=textureLod(minerals,(floor(slab)+.5)/256.,0.).r-.5,speck=texture2D(minerals,at.xz*2.3).r-.5;
vec2 line=smoothstep(.5-.008-aa,vec2(.5),cut);
float joint=max(line.x,line.y)*(1.-smoothstep(.3,.9,max(aa.x,aa.y)));
if(at.y<-4.&&at.y>-5.){
vec2 q=at.xz-vec2(${A(je.u)},${A(je.w)});float r=length(q)/${A(je.radius)};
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
}else if(kind==${z.wall}.){

vec2 panel=vec2(flat2.x/.9,flat2.y/.6),aa=max(vec2(.001),fwidth(panel)),cut=abs(fract(panel)-.5);
vec2 line=smoothstep(.5-vec2(.006,.005)-aa,vec2(.5),cut);
float each=textureLod(minerals,(floor(panel)+.5)/256.,0.).r-.5;
c*=1.+.05*each+.05*cloud;c*=1.-.38*max(line.x,line.y)*(1.-smoothstep(.2,.7,max(aa.x,aa.y)));mirror=.6;
}else if(kind==${z.ceiling}.){
float slat=abs(fract(at.z/.2)-.5),aa=max(.001,fwidth(at.z/.2));
c*=1.-.6*smoothstep(.36-aa,.42,slat)*(1.-smoothstep(.2,.7,aa));
}else if(kind==${z.vault}.){
float seam=abs(fract(at.x/1.55)-.5),aa=max(.001,fwidth(at.x/1.55));
c*=1.-.35*smoothstep(.494-aa,.5,seam)*(1.-smoothstep(.2,.7,aa))+.04*cloud;
}else if(kind==${z.brown}.){

vec2 brick=flat2/vec2(.092,.13),aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5,fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
vec2 line=smoothstep(.46-aa,vec2(.5),cut);

float column=smoothstep(.12,.2,textureLod(minerals,vec2(floor(brick.x/3.)+.5,7.5)/256.,0.).r-.5)*step(.4,fract(floor(brick.y/9.)*.37+floor(brick.x/3.)*.61));
c*=1.+(.24*each-.2*column-.26*max(line.x,line.y))*fade+.12*cloud;mirror=.4;
}else if(kind==${z.ribbed}.){
float rib=fract((w.x>w.z?at.z:at.x)/.16),aa=fwidth((w.x>w.z?at.z:at.x)/.16);
c*=1.+.5*cos(rib*6.283)*(1.-smoothstep(.25,.8,aa));
}else if(kind==${z.rock}.){


float pit=texture2D(minerals,flat2*.9).r-.5,wash=texture2D(minerals,flat2/7.).r-.5,crumb=texture2D(minerals,flat2*.37+.31).r-.5;
float hole=smoothstep(.04,.30,.6*pit+.55*crumb+.35*grain),lit2=smoothstep(.02,.28,-.5*pit-.6*crumb);
c*=1.+(.7*grain+.35*lit2-.62*hole)*near+.35*cloud+.45*wash;
}else if(kind==${z.stone}.)c*=1.+.35*grain*near+.1*cloud;
else if(kind==${z.column}.)c*=1.+.05*grain*near;
else if(kind==${z.steel}.||kind==${z.rubber}.){c*=1.+.08*grain;mirror=kind==${z.steel}.?1.4:.6;}
else if(kind==${z.tread}.){
float comb=at.z/.0091,rib=abs(fract(comb)-.5)*2.,fine=1.-smoothstep(.3,.9,fwidth(comb));
c*=1.+.7*(rib-.5)*fine;

float soft=clamp(fwidth(nose),.015,.3);
if(normal.y>.5)c=mix(c,vec3(.80,.62,.12),smoothstep(.915-soft,.915+soft,nose)*(1.-smoothstep(16.,30.,far)));else c*=.55;
}
c*=light;
if(kind==${z.lamp}.)c=vec3(1.28,1.30,1.27);
#ifdef CLEAR
mirror=2.;c=vec3(.10,.12,.12);
#endif
if(mirror>0.){
vec3 r=reflect(-view,normal);float bare=1.-max(0.,dot(normal,view)),shine=mirror*(.05+.6*pow(bare,4.));
bool level=normal.y>.7;
vec3 seen=level?mirrored(at,normalize(vec3(r.x,abs(r.y),r.z)+vec3(.003,0.,.004)*grain*near)):vec3(.42,.42,.41)*(.55+.75*smoothstep(-.1,.75,r.y))*(.4+.6*min(1.,light.g));
if(kind==${z.steel}.)c=c*.55+seen*tone*.75;else c=mix(c,seen,min(.6,shine));
}

vec3 over=max(c-.78,0.);c=c-over+over/(1.+over*4.4);
gl_FragColor=vec4(c,1.);
#ifdef CLEAR
gl_FragColor.a=.10+.55*pow(1.-max(0.,dot(normal,view)),4.);
#endif
}`;function ut({count:e,seed:t,legs:o,find:a,height:r,toWorld:s}){const i=[],c=[0,0],m=[0,0],w={u:0,y:0,settled:0};function g($,p,h){const n=o($,p),S=1.15+.35*p();h.speed=S;const le=ea(h);let j=0;for(const y of n){if(y.walk){const V=Jt(y.walk);y.path=Ft({length:V.length,place:(D,v)=>Vt(V,D,v)},{find:a,height:y.y===void 0?r:()=>y.y,speed:S,cycle:le})}y.lasts=y.path?y.path.lasts:y.ride?Et(y.ride):y.wait??y.away,y.starts=j,j+=y.lasts}return{legs:n,total:j,speed:S,shift:j*p()}}const b=Array.from({length:e},($,p)=>{const h=Qt(Zt([p,t]));h();const n=Kt({attendance:Yt(p*7+3),locked:!0,ground:0,phase:h(),size:.92+.12*h(),skin:Math.sqrt(h()),hair:h(),choice:h(),coat:st[Math.floor(h()*st.length)]});return n.idles=h()<.6?Be.phone:Be.waiting,n.way=g(p,h,n),n.stepping=It(),n});return function(p,h){i.length=0;for(const n of b){const{legs:S,total:le,speed:j,shift:y}=n.way,V=(p+y)%le;let D=S.length-1;for(;S[D].starts>V;)D--;const v=S[D],G=V-v.starts;if(v.away)continue;let T,_,q=0,C=1,I,H=0;if(n.feet=void 0,v.path){const{length:k,along:ee,step:te,place:f}=v.path,ae=ee(G);if(f(ae,c),f(Math.min(k,ae+.3),m),[T,_]=c,k-ae<.3){const be=f(k-.3,m);q=T-be[0],C=_-be[1]}else q=m[0]-T,C=m[1]-_;I=te(ae,n.feet=n.stepping),H=Math.min(rt(G/.6),rt((v.lasts-G)/.6)),n.phase=n.feet.phase}else if(v.ride)Bt(v.ride,v.way,G,p-G,w),T=w.u,I=w.y,_=v.w+.12*w.settled,q=-v.way,C=0;else{[T,_]=v.at,I=v.y??r(v.at);const k=v.turn+.35*Math.sin(p*.05+y);q=Math.sin(k),C=Math.cos(k)}const ve=Math.hypot(q,C)||1,[ce,fe]=s(T,_),[_e,Z]=s(T+q/ve,_+C/ve),B=Math.atan2(_e-ce,Z-fe);n.dir=B,n.dx=Math.sin(B),n.dz=Math.cos(B),n.walk=H,n.rested=1-H,n.prop=H<.5&&!v.ride?n.idles:Be.none,n.vx=n.dx*j*H,n.vz=n.dz*j*H,n.px=n.ax=ce,n.pz=n.az=fe,n.y=I,n.ground=0,n.gaze=.4*Math.sin(p*.17+y)*(1-H),n.dt=0,n.time=p,n.wanted=n.attendance<h,i.push(n)}return i}}const Ma=34,Pe=e=>(at[e][0]+at[e][1])/2,N=L.lanes.find(({way:e})=>e>0).w,X=L.lanes.find(({way:e})=>e<0).w,he=W.lanes.find(({way:e})=>e>0).w,ct=W.lanes.filter(({way:e})=>e<0).map(({w:e})=>e),ft=[[-22.6,11.2],[-8,7.3],[3.5,11.3],[12,7.4],[-3,11.3]];function za(e,t){const[o,a]=ft[e%ft.length],r=[o+2*t()-1,a],s=.5*t(),i=ct[e%ct.length],c=Pe(i<34?0:i<36?1:4),m=[-105-9*t(),31.5+8*t()],w=[-50+14*t(),27+20*t()],g=re.open?[{walk:[[L.to-.1,N],[-28,N],[-38,32.5+7*t()],[-52,35.5+t()],[-59.5,he],[W.from+.1,he]]},{ride:W,w:he,way:1},{walk:[[W.to-.1,he],[-96.6,he],[-98.2,Pe(3)],[-100.6,Pe(3)],[-103,36],m]},{wait:15+90*t(),at:m,turn:t()<.5?0:Math.PI},{walk:[m,[-102.6,c],[-100.6,c],[-98.2,c],[-96.6,i],[W.to-.1,i]]},{ride:W,w:i,way:-1},{walk:[[W.from+.1,i],[-59.5,i],[-50,38.6+2*t()],[-36,37.5+3*t()],[-28.4,X],[L.to-.1,X]]}]:[{walk:[[L.to-.1,N],[-28,N],[-36,32.5+7*t()],w]},{wait:20+60*t(),at:w,turn:6*t()},{walk:[w,[-36,37.5+3*t()],[-28.4,X],[L.to-.1,X]]}];return[{wait:8+40*t(),at:r,turn:a>9?Math.PI:0},{walk:[r,[-14.9-s,10.4],[-14.9-s,14],[-14.9-s,21],[-15-s,31],[-16.4,N],[L.from+.1,N]]},{ride:L,w:N,way:1},...g,{ride:L,w:X,way:-1},{walk:[[L.from+.1,X],[-16.2,X],[-13+s,32],[-12.7+s,21],[-12.7+s,14],[-12.7+s,10.4],r]}]}function Aa([e,t]){return e<W.to?R.platform:e<L.to?R.compass:t<P.from+P.steps*P.tread/2?R.tunnel:R.deck}const Sa={p:P.from+P.steps*P.tread,q:P.from,low:R.deck,high:R.tunnel,count:P.steps,first:0},$a=([e,t])=>e>P.west&&e<P.east?{flight:Sa,a:t}:void 0;function Ra(){let e,t;return function(a,r){return t!==re.open&&(t=re.open,e=ut({count:Ma,seed:1982,legs:za,find:$a,height:Aa,toWorld:ye})),e(a,r)}}const _a=12,ue=d.lanes[0].w,La=(Re+x.rail)/2,ja=(x.rail+x.south)/2,Da=[[13.2,-4.4],[12.2,5.6],[16.5,-2.6],[15.4,3.4]],Ta=[[-11,-4.8],[-7.6,7.2],[-11.2,8.4],[-7.5,-6.2]];function Ia(e,t){const o=([i,c])=>[i+t()-.5,c+t()-.5],a=o(Da[e%4]),r=o(Ta[(e>>1)%4]),s=(e%3?La:ja)+.3*(t()-.5);return[{wait:6+30*t(),at:a,turn:6*t()},{walk:[a,[11,s+.4],[10,s],[x.from+.2,s],[x.to-.2,s],[-1.5,s],[-5.5,.8],[-8.8,.8],r]},{wait:5+25*t(),at:r,turn:6*t()},{walk:[r,[-9.4,-.6],[-6,-.8],[-2.6,ue],[d.to-.1,ue]]},{ride:d,w:ue,way:-1},{walk:[[d.from+.1,ue],[10.4,ue],a]}]}const Ba={p:x.to,q:x.from,low:ne,high:Q,count:x.steps,first:0},Fa=ut({count:_a,seed:1919,legs:Ia,toWorld:(e,t)=>ye(...ht(e,t)),find:([e,t])=>t>Re&&e>Ae&&e<9.4?{flight:Ba,a:e}:void 0,height:([e])=>e>(x.from+x.to)/2?Q:ne}),Ea=(e,t,o)=>{const a=Fa(e,t);return o?a.filter(r=>r.y>He(Ne-2.5)):a},Pa=[[.8,.795,.77],[.74,.745,.735],[.2,.2,.205],[.15,.15,.155],[1,1,1],[.52,.535,.54],[.035,.036,.038],[.46,.45,.435],[.5,.6,.6],[.74,.73,.7],[.29,.185,.12],[.115,.115,.12],[.72,.72,.7],[.125,.125,.13],[.85,.66,.12],[.16,.165,.17],[.4,.385,.36],[.42,.34,.13]].map(e=>new me(...e));async function Ue(e){const t=await _t(e);if(!t.ok)throw Error(e+" "+t.status);const o=await createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),a=Ve(new Mt(o));return a.format=zt,a.minFilter=a.magFilter=At,a.generateMipmaps=a.flipY=!1,a.needsUpdate=!0,a}function We(e){const t=[],o=[],a=[],r=[];for(const i of e)for(let c=-1;c<=i.steps;c++){const{x:m,y:w,w:g,h:b}=i.chart;for(const $ of[0,1]){const p=t.length/4;for(const[h,n]of $?[[1,0],[1,1]]:[[0,0],[1,0]])for(const S of[-1,1])t.push(i.flight,i.way,i.w,i.half),o.push(c,h,S,n),a.push($?-Math.max(m,.001):m,w,g,b);r.push(p,p+2,p+1,p+1,p+2,p+3)}}const s=new Se;s.setAttribute("position",new Y(new Uint8Array(t.length/4*3),3));for(const[i,c]of Object.entries({lane:t,step:o,chart:a}))s.setAttribute(i,new Y(new Float32Array(c),4));return s.setIndex(r),s}function qa(e,t){const o=document.createElement("canvas"),a=o.getContext("2d");o.width=1024,o.height=128,a.fillStyle="#eef0ee",a.fillRect(0,0,1024,128),a.fillStyle="#d2182a",a.fillRect(0,0,1024,74),a.fillStyle="#fff",a.textBaseline="middle";const r=["bold 44px Arial","44px Arial"],s=[e,t].map((m,w)=>(a.font=r[w],a.measureText(m).width));let i=(1024-s[0]-32-s[1])/2;for(const[m,w]of[e,t].entries())a.font=r[m],a.fillText(w,i,39),i+=s[m]+32;const c=Ve(new dt(o));return c.anisotropy=4,c}function mt(){const e=document.createElement("canvas"),t=e.getContext("2d");e.width=1024,e.height=512;const o=(r,s,i,c,m,w)=>{t.font=c,t.fillStyle=m,t.fillText(r,s,i,w)};t.textBaseline="middle";for(const r of[0,1,2,3])t.fillStyle="#eef0ee",t.fillRect(0,r*128,1024,128),t.fillStyle="#d2182a",t.fillRect(0,r*128,1024,74);o("Rautatientori",190,39,"bold 44px Arial","#fff"),o("Järnvägstorget",486,39,"44px Arial","#fff"),o("Central Railway Station",795,40,"italic 30px Arial","#fff",220),o("Metro",100,167,"bold 46px Arial","#fff"),o("Rautatientori  Järnvägstorget",262,167,"38px Arial","#fff"),t.fillStyle="#fff",t.fillRect(16,138,58,54),o("M",23,167,"bold 50px Arial","#d2182a"),o("↓",26,229,"bold 44px Arial","#17305a"),o("Ulos",100,295,"bold 46px Arial","#fff"),o("Ut   Exit",218,295,"44px Arial","#fff");for(const[r,s]of["K","L"].entries())t.fillStyle="#17305a",t.fillRect(100+r*74,336,58,44),o(s,116+r*74,360,"bold 36px Arial","#fff");o("↑",26,359,"bold 44px Arial","#17305a"),o("Rautatieasema",100,423,"bold 44px Arial","#fff"),o("Järnvägsstation",436,423,"44px Arial","#fff"),t.fillStyle="#17305a",t.fillRect(100,464,58,44),o("J",119,488,"bold 36px Arial","#fff"),o("↑",26,487,"bold 44px Arial","#17305a");const a=Ve(new dt(e));return a.anisotropy=4,a}const Ca=4;function Ha(e,t){const o=[],a=[],r=[];for(const{at:i,way:[c,m],size:[w,g],row:b,part:[$,p]=[0,1]}of e){const h=o.length/3;for(const[n,S]of[[0,0],[1,0],[1,1],[0,1]])o.push(i[0]+c*w*n,i[1]+g*S,i[2]+m*w*n),a.push($+(p-$)*n,1-(b+1-S)/t);r.push(h,h+1,h+2,h,h+2,h+3)}const s=new Se;return s.setAttribute("position",new qe(o,3)),s.setAttribute("uv",new qe(a,2)),s.setIndex(r),s}const wt=(e=null,t)=>$e(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-BkgLcwNX.js",import.meta.url),{type:"module"}),e&&{rails:e,station:t},e?[e]:[]),Ua=()=>$e(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-BkgLcwNX.js",import.meta.url),{type:"module"}),"stairs"),Wa=(e,t)=>$e(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-BkgLcwNX.js",import.meta.url),{type:"module"}),{rails:e,crossing:t},[e]),Oa=e=>$e(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-BkgLcwNX.js",import.meta.url),{type:"module"}),{wayUp:e},[]);function ze(e,t=e.inner){const o=new Se;return o.setAttribute("position",new Y(e.position,3)),o.setAttribute("normal",new Y(e.normal,3,!0)),o.setAttribute("lit",new Y(e.lit,2)),o.setAttribute("finish",new Y(e.ids,1)),o.setIndex(new Y(e.index.slice(0,t),1)),o.computeBoundingSphere(),o}const Oe=(e,t,o,a,r,s={})=>({minerals:Wt,baked:{value:e},peak:{value:t.peak},lightSize:{value:new St(t.width,t.height)},eyeAt:{value:o},colours:{value:Pa.map((i,c)=>s[c]?new me(...s[c]):i)},belts:{value:a},ends:{value:r}}),oe=(e,t={},o=!1)=>new Je({vertexShader:xa,fragmentShader:ka,uniforms:e,defines:t,transparent:o,depthWrite:!o,side:pt}),Ge=(e,t,o=Ca)=>new K(Ha(e,o),new Je({uniforms:{picture:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}"}));function gt(e=[{u:E.west+.12,w:(E.panes[0]+E.panes[1])/2,half:(E.panes[1]-E.panes[0])/2,height:2.6}]){const t=new Se,o=R.platform;return t.setAttribute("position",new qe(e.flatMap(({u:a,w:r,half:s,height:i,y:c=o})=>[a,c,r-s,a,c,r+s,a,c+i,r+s,a,c+i,r-s]),3)),t.setIndex(e.flatMap((a,r)=>[0,1,2,0,2,3].map(s=>4*r+s))),new K(t,new Je({vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}",side:pt}))}function yt({x:e,z:t,yaw:o}=Nt,a=0){const r=new kt;return r.position.set(e,a,t),r.rotation.y=o,r.updateMatrixWorld(!0),r}async function Ga(e,t,o){const[{solid:a,clear:r,treads:s,signs:i},c,m,w]=await Promise.all([wt(),Ue("/metro-way-light.webp"),Ua(),Ue("/hall-stairs-light.webp")]),g=yt(),b=new me,$=De.map(l=>new xe(l.flat,l.run,l.depth,0)),p=Oe(c,sa,b,$,De.map(l=>new xe(l.from,l.to,l.high,l.low))),h=new K(ze(r),oe(p,{CLEAR:!0},!0));h.renderOrder=Lt.metroGlass,g.add(new K(ze(a),oe(p)),h);const[n]=g.children,{attributes:S,index:le}=n.geometry;jt(n,Dt(S.position.array,3,le.array),void 0,!0),n.userData.goesBelow=!0;const j=new K(We(s),oe(p,{TREADS:!0})),y=g.children[0].geometry.boundingSphere,V=new $t(new me(E.west,R.platform+2,se.middle),5),D=mt(),v=Ge(i,D),G=gt();g.add(j,v,G);const T=new me,_=new xe(d.flat,d.run,d.depth,0),q=new xe(d.from,d.to,d.high,d.low),C=Oe(w,ia["Rautatientori J way"],T,[_,_],[q,q]),I=[new K(ze(m.solid),oe(C)),new K(We(m.treads),oe(C,{TREADS:!0})),Ge(m.signs,D)];for(const l of I)l.rotation.y=Math.PI/2,l.userData.goesBelow=!0;I[1].geometry.boundingSphere=I[0].geometry.boundingSphere,g.add(...I);const H=[g.children[0],g.children[1],j,v];await Te(),e.initTexture(c),await Te(),e.initTexture(w),await Te(),e.initTexture(D),await Ie(e,g.children,t,1,o);const ve=new Rt().copy(g.matrixWorld).invert(),ce=Ra(),fe=[],_e=l=>!Ht(b.y,l.y),Z={inside:!1,speed:0,tunnel:1,hall:1,crowd:.35,escalators:qt};let B,k=!1,ee=!1,te,f;const ae={upload:l=>e.initTexture(l),ready:l=>Ie(e,l,t,1,o)};function be(l){const M=Math.hypot(b.x+45,b.z-30);!f&&M<80&&l.y<14?(f={},et(async()=>{const{stationTunnel:u}=await import("./station-tunnel-BHMmcVoP.js");return{stationTunnel:u}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])).then(({stationTunnel:u})=>u(ae)).then(u=>{if(!B)return u.release();f=u,g.add(u.group),u.group.updateMatrixWorld(!0),u.open()}).catch(u=>{console.warn("Station tunnel unavailable",u),setTimeout(()=>{f=void 0},2e4)})):f!=null&&f.release&&(M>150||l.y>60)&&(f.release(),f=void 0)}function vt(){te=et(async()=>{const{platformHall:l}=await import("./metro-hall-CIeJeiUg.js");return{platformHall:l}},__vite__mapDeps([21,1,6,7,4,18,10,2,3,5,8,9,11,12,13,14,15,16,17,19,22,23,24])).then(({platformHall:l})=>l(M=>{const u=[];for(const F of M)F.traverse(J=>{J.isMesh&&u.push(J)});return Ie(e,u,t,1,o)})),te.catch(l=>{console.warn("Platform hall unavailable",l),setTimeout(()=>{te=void 0},2e4)})}function Xe(){U.place===Z&&(U.walk(!1),U.sheltered=!1,U.place=void 0)}return{group:g,open(){U.add(g),re.way={update:(...M)=>this.update(...M),people:ce};const l=[ot({...Ct,people:(M,u,F)=>k?ce(u,F).filter(_e):fe}),ot({...va,people:(M,u,F)=>k&&b.y>R.deck||ee?Ea(u,F,ee):fe})];B=()=>{for(const M of l)M()}},update(l,M){var Qe,Ze;b.copy(l).applyMatrix4(ve);const{x:u,y:F,z:J}=b,bt=F<R.platform+3&&(u<E.west-.5||J<se.north-.5||J>se.south+.5||u>E.east);for(const{geometry:de}of H)de.boundingSphere=bt?V:y;G.visible=!re.open,be(l);const Ke=!!((Qe=f==null?void 0:f.inside)!=null&&Qe.call(f,l));k=Ke||l.y<3.6&&Ot(l.x,l.z,l.y)>-1/0,k&&!te&&vt(),ee=!k&&F<Xt.spring&&Math.abs(u)<19&&J<6&&J>-37,T.set(-J,F,u);for(const de of I)de.visible=ee||k&&F>R.deck;const Ye=Ke||k&&b.z>Pt;U.walk(Ye),U.sheltered=k,Z.tunnel=Ye?1:.6,Z.hall=b.x<we.east+.1&&b.z>we.north?1:.6,U.place=k?Z:void 0,(Ze=f==null?void 0:f.update)==null||Ze.call(f,b,k,M),_.w=M/d.seconds%1,De.forEach((de,xt)=>{$[xt].w=M/de.seconds%1})},away:Xe,release(){var l;(l=f==null?void 0:f.release)==null||l.call(f),B==null||B(),B=void 0,re.way=void 0,Xe(),U.remove(g),c.dispose(),w.dispose(),D.dispose();for(const{geometry:M,material:u}of g.children)M.dispose(),u.dispose()}}}const ao=Object.freeze(Object.defineProperty({__proto__:null,crossingParts:Wa,lightMap:Ue,metroMeshes:wt,metroWay:Ga,namePicture:qa,partGeometry:ze,signPicture:mt,signPlates:Ge,slats:gt,stationGroup:yt,stepGeometry:We,wayMaterial:oe,wayUniforms:Oe,wayUpMeshes:Oa},Symbol.toStringTag,{value:"Module"}));export{yt as a,oe as b,We as c,gt as d,Oe as e,ia as f,Wa as g,mt as h,z as i,ao as j,Ue as l,wt as m,qa as n,ze as p,ut as r,Ge as s,Oa as w};
