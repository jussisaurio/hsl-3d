const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/metro-hall-C-DsjK6j.js","assets/core-sJdwnwAa.js","assets/kauppatori-D96NeXT8.js","assets/three-B5Dx46Tl.js","assets/card-only-RD6dG7wJ.js","assets/metro-hall-DrB4t855.js","assets/metro-FcHrbAX-.js","assets/vehicle-datum-8pNTZlu3.js","assets/index-Baro1tNC.js","assets/broad-list-DLXZt6yF.js","assets/portrait-sheet-DWIKlaSv.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/metro-cabin-BOe1XwGr.js","assets/metro-leaves-B3eC8GLL.js","assets/metro-way-DkAmApwt.js","assets/great-hall-BXO9H66Z.js","assets/street-life-CqPZC9zx.js","assets/hall-folk-BpxRt0t0.js","assets/walk-cycle-D7V8uBXD.js","assets/street-random-BXc0GSDN.js","assets/footpath-Cd42EPvX.js"])))=>i.map(i=>d[i]);
import{ce as qe,bg as Ee,$ as Te,cq as Be,cp as Ce,B as de,ag as W,af as pe,D as Ie,a as Ge,V as te,ah as N,b4 as Oe,F as ue,f as he,M as We,cl as Ue,ci as Ve}from"./core-sJdwnwAa.js";import{H as He,F as Je,m as Ye,aa as Ke}from"./kauppatori-D96NeXT8.js";import{p as Me}from"./card-only-RD6dG7wJ.js";import{c as oe,p as Z,f as Q,s as H,h as $,g as se,i as M,a as F,b as J,l as j,j as S,d as we,k as re,e as Ne,w as Qe,r as Xe}from"./metro-way-DkAmApwt.js";import{O as Ze,aN as et,cm as tt,b6 as ve,cn as ge,bR as B,d6 as at,bI as ot}from"./index-Baro1tNC.js";import{t as ye,s as ne}from"./great-hall-BXO9H66Z.js";import{p as ie}from"./street-life-CqPZC9zx.js";import{s as xe,c as be,t as st,p as rt}from"./hall-folk-BpxRt0t0.js";import{s as nt,l as it}from"./street-random-BXc0GSDN.js";import{r as lt,n as ct,f as ft,b as dt}from"./footpath-Cd42EPvX.js";import{s as pt}from"./walk-cycle-D7V8uBXD.js";const mt=1024,ut=360,ht=2.9224,wt={width:mt,height:ut,peak:ht},h={floor:0,wall:1,ceiling:2,beam:3,lamp:4,steel:5,rubber:6,stone:7,column:9,brown:10,ribbed:11,vault:12,tread:15,rock:16},vt=`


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
tread(at,facing,spot,nose);kind=${h.tread}.;
#else
at=position;facing=normal;spot=lit;kind=finish;nose=0.;
#endif
spot/=lightSize;tone=colours[int(kind+.5)];
gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(at,1.);
}`,v=e=>e.toFixed(3),le=({west:e,east:t,north:o,south:i})=>`vec4(${[e,t,o,i].map(v).join(",")})`,yt=`
uniform sampler2D baked,minerals;uniform float peak;uniform vec3 eyeAt;
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
bool within(vec2 p,vec4 b){return p.x>b.x&&p.x<b.y&&p.y>b.z&&p.y<b.w;}

float rows(vec2 q,vec4 across,vec3 along,float blur){
float w=abs(mod(q.y-across.x+.5*across.y,across.y)-.5*across.y)-across.z,u=mod(q.x-along.x,along.y);
float side=1.-smoothstep(-.5*blur,.5*blur,w),run=smoothstep(-.5*blur,.5*blur,min(u,along.z-u));
return side*run*min(1.,2.4*across.z/blur+.25);
}

vec3 mirrored(vec3 p,vec3 r){
float top=2.05;vec4 across=vec4(${v(oe.north+.9)},1.675,.1,0.);vec3 along=vec3(${v(oe.west+2.75)},4.2,2.9);
vec4 room=${le(oe)};
if(p.y>-.9){top=3.33;across=vec4(${v(Z.north+1.5)},2.8,.07,0.);along=vec3(${v(Z.west+.6)},3.1,2.5);room=${le(Z)};}
else if(p.y>-3.){top=2.14;across=vec4(${v(Q.north+1.8)},4.2,.08,0.);along=vec3(${v(Q.west+1.2)},3.6,2.6);room=${le(Q)};}
else if(p.y<-20.){top=-18.86;across=vec4(${v(H.north+1.6)},2.55,.07,0.);along=vec3(${v($.west+.8)},9.,3.5);room=vec4(-140.,${v($.foot)},${v(H.north)},${v(H.south)});}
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
if(kind==${h.floor}.){

vec2 slab=at.xz/.3,aa=max(vec2(.001),fwidth(slab)),cut=abs(fract(slab)-.5);
float each=textureLod(minerals,(floor(slab)+.5)/256.,0.).r-.5,speck=texture2D(minerals,at.xz*2.3).r-.5;
vec2 line=smoothstep(.5-.008-aa,vec2(.5),cut);
float joint=max(line.x,line.y)*(1.-smoothstep(.3,.9,max(aa.x,aa.y)));
if(at.y<-4.&&at.y>-5.){
vec2 q=at.xz-vec2(${v(se.u)},${v(se.w)});float r=length(q)/${v(se.radius)};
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
}else if(kind==${h.wall}.){

vec2 panel=vec2(flat2.x/.9,flat2.y/.6),aa=max(vec2(.001),fwidth(panel)),cut=abs(fract(panel)-.5);
vec2 line=smoothstep(.5-vec2(.006,.005)-aa,vec2(.5),cut);
float each=textureLod(minerals,(floor(panel)+.5)/256.,0.).r-.5;
c*=1.+.05*each+.05*cloud;c*=1.-.38*max(line.x,line.y)*(1.-smoothstep(.2,.7,max(aa.x,aa.y)));mirror=.6;
}else if(kind==${h.ceiling}.){
float slat=abs(fract(at.z/.2)-.5),aa=max(.001,fwidth(at.z/.2));
c*=1.-.6*smoothstep(.36-aa,.42,slat)*(1.-smoothstep(.2,.7,aa));
}else if(kind==${h.vault}.){
float seam=abs(fract(at.x/1.55)-.5),aa=max(.001,fwidth(at.x/1.55));
c*=1.-.35*smoothstep(.494-aa,.5,seam)*(1.-smoothstep(.2,.7,aa))+.04*cloud;
}else if(kind==${h.brown}.){

vec2 brick=flat2/vec2(.092,.13),aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5,fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
vec2 line=smoothstep(.46-aa,vec2(.5),cut);

float column=smoothstep(.12,.2,textureLod(minerals,vec2(floor(brick.x/3.)+.5,7.5)/256.,0.).r-.5)*step(.4,fract(floor(brick.y/9.)*.37+floor(brick.x/3.)*.61));
c*=1.+(.24*each-.2*column-.26*max(line.x,line.y))*fade+.12*cloud;mirror=.4;
}else if(kind==${h.ribbed}.){
float rib=fract((w.x>w.z?at.z:at.x)/.16),aa=fwidth((w.x>w.z?at.z:at.x)/.16);
c*=1.+.5*cos(rib*6.283)*(1.-smoothstep(.25,.8,aa));
}else if(kind==${h.rock}.){


float pit=texture2D(minerals,flat2*.9).r-.5,wash=texture2D(minerals,flat2/7.).r-.5,crumb=texture2D(minerals,flat2*.37+.31).r-.5;
float hole=smoothstep(.04,.30,.6*pit+.55*crumb+.35*grain),lit2=smoothstep(.02,.28,-.5*pit-.6*crumb);
c*=1.+(.7*grain+.35*lit2-.62*hole)*near+.35*cloud+.45*wash;
}else if(kind==${h.stone}.)c*=1.+.35*grain*near+.1*cloud;
else if(kind==${h.column}.)c*=1.+.05*grain*near;
else if(kind==${h.steel}.||kind==${h.rubber}.){c*=1.+.08*grain;mirror=kind==${h.steel}.?1.4:.6;}
else if(kind==${h.tread}.){
float comb=at.z/.0091,rib=abs(fract(comb)-.5)*2.,fine=1.-smoothstep(.3,.9,fwidth(comb));
c*=1.+.7*(rib-.5)*fine;

float soft=clamp(fwidth(nose),.015,.3);
if(normal.y>.5)c=mix(c,vec3(.80,.62,.12),smoothstep(.915-soft,.915+soft,nose)*(1.-smoothstep(16.,30.,far)));else c*=.55;
}
c*=light;
if(kind==${h.lamp}.)c=vec3(1.28,1.30,1.27);
#ifdef CLEAR
mirror=2.;c=vec3(.10,.12,.12);
#endif
if(mirror>0.){
vec3 r=reflect(-view,normal);float bare=1.-max(0.,dot(normal,view)),shine=mirror*(.05+.6*pow(bare,4.));
bool level=normal.y>.7;
vec3 seen=level?mirrored(at,normalize(vec3(r.x,abs(r.y),r.z)+vec3(.003,0.,.004)*grain*near)):vec3(.42,.42,.41)*(.55+.75*smoothstep(-.1,.75,r.y))*(.4+.6*min(1.,light.g));
if(kind==${h.steel}.)c=c*.55+seen*tone*.75;else c=mix(c,seen,min(.6,shine));
}

vec3 over=max(c-.78,0.);c=c-over+over/(1.+over*4.4);
gl_FragColor=vec4(c,1.);
#ifdef CLEAR
gl_FragColor.a=.10+.55*pow(1.-max(0.,dot(normal,view)),4.);
#endif
}`,xt=34,ce=e=>(we[e][0]+we[e][1])/2,G=M.lanes.find(({way:e})=>e>0).w,O=M.lanes.find(({way:e})=>e<0).w,K=F.lanes.find(({way:e})=>e>0).w,ke=F.lanes.filter(({way:e})=>e<0).map(({w:e})=>e),ze=[[-22.6,11.2],[-8,7.3],[3.5,11.3],[12,7.4],[-3,11.3]];function bt(e,t,o){const[i,l]=ze[e%ze.length],f=[i+2*t()-1,l],c=.5*t(),d=ke[e%ke.length],s=ce(d<34?0:d<36?1:4),r=[-105-9*t(),31.5+8*t()],a=[-50+14*t(),27+20*t()],g=J.open?[{walk:[[M.to-.1,G],[-28,G],[-38,32.5+7*t()],[-52,35.5+t()],[-59.5,K],[F.from+.1,K]]},{ride:F,w:K,way:1},{walk:[[F.to-.1,K],[-96.6,K],[-98.2,ce(3)],[-100.6,ce(3)],[-103,36],r]},{wait:15+90*t(),at:r,turn:t()<.5?0:Math.PI},{walk:[r,[-102.6,s],[-100.6,s],[-98.2,s],[-96.6,d],[F.to-.1,d]]},{ride:F,w:d,way:-1},{walk:[[F.from+.1,d],[-59.5,d],[-50,38.6+2*t()],[-36,37.5+3*t()],[-28.4,O],[M.to-.1,O]]}]:[{walk:[[M.to-.1,G],[-28,G],[-36,32.5+7*t()],a]},{wait:20+60*t(),at:a,turn:6*t()},{walk:[a,[-36,37.5+3*t()],[-28.4,O],[M.to-.1,O]]}],y=[{wait:8+40*t(),at:f,turn:l>9?Math.PI:0},{walk:[f,[-14.9-c,10.4],[-14.9-c,14],[-14.9-c,21],[-15-c,31],[-16.4,G],[M.from+.1,G]]},{ride:M,w:G,way:1},...g,{ride:M,w:O,way:-1},{walk:[[M.from+.1,O],[-16.2,O],[-13+c,32],[-12.7+c,21],[-12.7+c,14],[-12.7+c,10.4],f]}],p=1.15+.35*t();o.speed=p;const x=pt(o);let w=0;for(const m of y){if(m.walk){const u=st(m.walk);m.path=ft({length:u.length,place:(k,b)=>rt(u,k,b)},{find:zt,height:Ae,speed:p,cycle:x})}m.lasts=m.path?m.path.lasts:m.ride?dt(m.ride):m.wait,m.starts=w,w+=m.lasts}return{legs:y,total:w,speed:p,shift:w*t()}}function Ae([e,t]){return e<F.to?j.platform:e<M.to?j.compass:t<S.from+S.steps*S.tread/2?j.tunnel:j.deck}const kt={p:S.from+S.steps*S.tread,q:S.from,low:j.deck,high:j.tunnel,count:S.steps,first:0},zt=([e,t])=>e>S.west&&e<S.east?{flight:kt,a:t}:void 0;function Mt(){let e,t;const o=[],i=[0,0],l=[0,0],f={u:0,y:0,settled:0},c=()=>Array.from({length:xt},(d,s)=>{const r=nt(it([s,1982]));r();const a=Ze({attendance:et(s*7+3),locked:!0,ground:0,phase:r(),size:.92+.12*r(),skin:Math.sqrt(r()),hair:r(),choice:r(),coat:be[Math.floor(r()*be.length)]});return a.idles=r()<.6?ie.phone:ie.waiting,a.way=bt(s,r,a),a.stepping=ct(),a});return function(s,r){o.length=0,t!==J.open&&(t=J.open,e=c());for(const a of e){const{legs:g,total:y,speed:p,shift:x}=a.way,w=(s+x)%y;let m=g.length-1;for(;g[m].starts>w;)m--;const u=g[m],k=w-u.starts;let b,A,L=0,P=1,C,R=0;if(a.feet=void 0,u.path){const{length:_,along:n,step:D,place:z}=u.path,E=n(k);if(z(E,i),z(Math.min(_,E+.3),l),[b,A]=i,_-E<.3){const T=z(_-.3,l);L=b-T[0],P=A-T[1]}else L=l[0]-b,P=l[1]-A;C=D(E,a.feet=a.stepping),R=Math.min(xe(k/.6),xe((u.lasts-k)/.6)),a.phase=a.feet.phase}else if(u.ride)lt(u.ride,u.way,k,s-k,f),b=f.u,C=f.y,A=u.w+.12*f.settled,L=-u.way,P=0;else{[b,A]=u.at,C=Ae(u.at);const _=u.turn+.35*Math.sin(s*.05+x);L=Math.sin(_),P=Math.cos(_)}const X=Math.hypot(L,P)||1,[U,I]=ye(b,A),[q,V]=ye(b+L/X,A+P/X),Y=Math.atan2(q-U,V-I);a.dir=Y,a.dx=Math.sin(Y),a.dz=Math.cos(Y),a.walk=R,a.rested=1-R,a.prop=R<.5&&!u.ride?a.idles:ie.none,a.vx=a.dx*p*R,a.vz=a.dz*p*R,a.px=a.ax=U,a.pz=a.az=I,a.y=C,a.ground=0,a.gaze=.4*Math.sin(s*.17+x)*(1-R),a.dt=0,a.time=s,a.wanted=a.attendance<r,o.push(a)}return o}}const At=[[.8,.795,.77],[.74,.745,.735],[.2,.2,.205],[.15,.15,.155],[1,1,1],[.52,.535,.54],[.035,.036,.038],[.46,.45,.435],[.5,.6,.6],[.74,.73,.7],[.29,.185,.12],[.115,.115,.12],[.72,.72,.7],[.125,.125,.13],[.85,.66,.12],[.16,.165,.17],[.4,.385,.36],[.42,.34,.13]].map(e=>new te(...e));async function $e(e){const t=await He(e);if(!t.ok)throw Error(e+" "+t.status);const o=await createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),i=Me(new qe(o));return i.format=Ee,i.minFilter=i.magFilter=Te,i.generateMipmaps=i.flipY=!1,i.needsUpdate=!0,i}function $t(e){const t=[],o=[],i=[],l=[];for(const c of e)for(let d=-1;d<=c.steps;d++){const{x:s,y:r,w:a,h:g}=c.chart;for(const y of[0,1]){const p=t.length/4;for(const[x,w]of y?[[1,0],[1,1]]:[[0,0],[1,0]])for(const m of[-1,1])t.push(c.flight,c.way,c.w,c.half),o.push(d,x,m,w),i.push(y?-Math.max(s,.001):s,r,a,g);l.push(p,p+2,p+1,p+1,p+2,p+3)}}const f=new de;f.setAttribute("position",new W(new Uint8Array(t.length/4*3),3));for(const[c,d]of Object.entries({lane:t,step:o,chart:i}))f.setAttribute(c,new W(new Float32Array(d),4));return f.setIndex(l),f}function Se(){const e=document.createElement("canvas"),t=e.getContext("2d");e.width=1024,e.height=384;const o=(l,f,c,d,s,r)=>{t.font=d,t.fillStyle=s,t.fillText(l,f,c,r)};t.textBaseline="middle";for(const l of[0,1,2])t.fillStyle="#eef0ee",t.fillRect(0,l*128,1024,128),t.fillStyle="#d2182a",t.fillRect(0,l*128,1024,74);o("Rautatientori",190,39,"bold 44px Arial","#fff"),o("Järnvägstorget",486,39,"44px Arial","#fff"),o("Central Railway Station",795,40,"italic 30px Arial","#fff",220),o("Metro",100,167,"bold 46px Arial","#fff"),o("Rautatientori  Järnvägstorget",262,167,"38px Arial","#fff"),t.fillStyle="#fff",t.fillRect(16,138,58,54),o("M",23,167,"bold 50px Arial","#d2182a"),o("↓",26,229,"bold 44px Arial","#17305a"),o("Ulos",100,295,"bold 46px Arial","#fff"),o("Ut   Exit",218,295,"44px Arial","#fff");for(const[l,f]of["K","L"].entries())t.fillStyle="#17305a",t.fillRect(100+l*74,336,58,44),o(f,116+l*74,360,"bold 36px Arial","#fff");o("↑",26,359,"bold 44px Arial","#17305a");const i=Me(new Ce(e));return i.anisotropy=4,i}function St(e){const t=[],o=[],i=[];for(const{at:f,way:[c,d],size:[s,r],row:a,part:[g,y]=[0,1]}of e){const p=t.length/3;for(const[x,w]of[[0,0],[1,0],[1,1],[0,1]])t.push(f[0]+c*s*x,f[1]+r*w,f[2]+d*s*x),o.push(g+(y-g)*x,1-(a+1-w)/3);i.push(p,p+1,p+2,p,p+2,p+3)}const l=new de;return l.setAttribute("position",new ue(t,3)),l.setAttribute("uv",new ue(o,2)),l.setIndex(i),l}const Re=(e=null)=>Je(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-4y7-vTvL.js",import.meta.url),{type:"module"}),e,e?[e]:[]);function fe(e,t=e.inner){const o=new de;return o.setAttribute("position",new W(e.position,3)),o.setAttribute("normal",new W(e.normal,3,!0)),o.setAttribute("lit",new W(e.lit,2)),o.setAttribute("finish",new W(e.ids,1)),o.setIndex(new W(e.index.slice(0,t),1)),o.computeBoundingSphere(),o}const _e=(e,t,o,i,l,f={})=>({minerals:tt,baked:{value:e},peak:{value:t.peak},lightSize:{value:new Ge(t.width,t.height)},eyeAt:{value:o},colours:{value:At.map((c,d)=>f[d]?new te(...f[d]):c)},belts:{value:i},ends:{value:l}}),ee=(e,t={},o=!1)=>new pe({vertexShader:gt,fragmentShader:yt,uniforms:e,defines:t,transparent:o,depthWrite:!o,side:Ie}),De=(e,t)=>new N(St(e),new pe({uniforms:{picture:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}"}));function Fe(){const e=new N(new Oe($.panes[1]-$.panes[0],2.6).rotateY(Math.PI/2),new pe({vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}"}));return e.position.set($.west+.12,j.platform+1.3,($.panes[0]+$.panes[1])/2),e}function je(){const e=new Be;return e.position.set(ne.x,0,ne.z),e.rotation.y=ne.yaw,e.updateMatrixWorld(!0),e}async function Rt(e,t,o){const[{solid:i,clear:l,treads:f,signs:c},d]=await Promise.all([Re(),$e("/metro-way-light.webp")]),s=je(),r=new te,a=re.map(n=>new he(n.flat,n.run,n.depth,0)),g=_e(d,wt,r,a,re.map(n=>new he(n.from,n.to,n.high,n.low)));s.add(new N(fe(i),ee(g)),new N(fe(l),ee(g,{CLEAR:!0},!0)));const[y]=s.children,{attributes:p,index:x}=y.geometry;Ye(y,Ke(p.position.array,3,x.array),void 0,!0),y.userData.goesBelow=!0;const w=new N($t(f),ee(g,{TREADS:!0})),m=s.children[0].geometry.boundingSphere,u=new Ue(new te($.west,j.platform+2,H.middle),5),k=Se(),b=De(c,k),A=Fe();s.add(w,b,A);const L=[s.children[0],s.children[1],w,b];await ve(),e.initTexture(d),await ve(),e.initTexture(k),await ge(e,s.children,t,1,o);const P=new We().copy(s.matrixWorld).invert(),C=Mt(),R=[],X=n=>!Xe(r.y,n.y),U={inside:!1,speed:0,tunnel:1,hall:1,crowd:.35,escalators:Ne};let I,q=!1,V;function Y(){V=Ve(async()=>{const{platformHall:n}=await import("./metro-hall-C-DsjK6j.js");return{platformHall:n}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21])).then(({platformHall:n})=>n(D=>{const z=[];for(const E of D)E.traverse(T=>{T.isMesh&&z.push(T)});return ge(e,z,t,1,o)})),V.catch(n=>{console.warn("Platform hall unavailable",n),setTimeout(()=>{V=void 0},2e4)})}function _(){B.walk(!1),B.sheltered=!1,B.place=void 0}return{group:s,open(){B.add(s),J.way={update:(...n)=>this.update(...n),people:C},I=ot({...Qe,people:(n,D,z)=>q?C(D,z).filter(X):R})},update(n,D){r.copy(n).applyMatrix4(P);const{x:z,y:E,z:T}=r,Le=E<j.platform+3&&(z<$.west-.5||T<H.north-.5||T>H.south+.5||z>$.east);for(const{geometry:ae}of L)ae.boundingSphere=Le?u:m;A.visible=!J.open,q=n.y<3.6&&at(n.x,n.z,n.y)>-1/0,q&&!V&&Y();const me=q&&r.z>Z.north+.4;B.walk(me),B.sheltered=q,U.tunnel=me?1:.6,U.hall=r.x<Q.east+.1&&r.z>Q.north?1:.6,B.place=q?U:void 0,re.forEach((ae,Pe)=>{a[Pe].w=D/ae.seconds%1})},away:_,release(){I==null||I(),J.way=void 0,_(),B.remove(s),d.dispose(),k.dispose();for(const{geometry:n,material:D}of s.children)n.dispose(),D.dispose()}}}const It=Object.freeze(Object.defineProperty({__proto__:null,lightMap:$e,metroMeshes:Re,metroWay:Rt,partGeometry:fe,signPicture:Se,signPlates:De,slats:Fe,stationGroup:je,wayMaterial:ee,wayUniforms:_e},Symbol.toStringTag,{value:"Module"}));export{Se as a,_e as b,De as c,Fe as d,It as e,h as f,$e as l,Re as m,fe as p,je as s,ee as w};
