const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/metro-hall-YrdMvrT6.js","assets/core-sJdwnwAa.js","assets/kauppatori-Bg1SxNCW.js","assets/three-BCFa43L4.js","assets/card-only-BB7kUKy5.js","assets/metro-hall-PENVDaf1.js","assets/metro-CZSioAI7.js","assets/vehicle-datum-BL1Nox2Y.js","assets/index-CZoDM8_D.js","assets/large-parts-EDdkbuuV.js","assets/portrait-sheet-Ccc1iTSu.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/metro-cabin-CcJ0n83J.js","assets/metro-way-BQCBsBZW.js","assets/great-hall-CLzzeoPO.js","assets/street-life-CqPZC9zx.js","assets/hall-folk-eC2P0uma.js","assets/walk-cycle-CcyE3luB.js","assets/street-random-BXc0GSDN.js","assets/footpath-DiNfnb0w.js"])))=>i.map(i=>d[i]);
import{ce as De,bg as Le,$ as qe,cq as Pe,cp as Ee,B as fe,ag as V,af as pe,D as Ce,a as Ie,V as te,ah as N,b4 as Te,F as de,f as me,M as Be,cl as Ge,ci as Ve}from"./core-sJdwnwAa.js";import{p as ke}from"./card-only-BB7kUKy5.js";import{g as We,F as Oe}from"./kauppatori-Bg1SxNCW.js";import{c as ae,p as X,f as K,s as O,h as S,g as oe,i as A,a as j,b as U,l as D,j as _,d as ue,k as se,e as Ue,w as He,r as Je}from"./metro-way-BQCBsBZW.js";import{M as Ye,aL as Ne,cY as Ke,b4 as he,cZ as we,bV as E,c_ as Ze,bH as Qe}from"./index-CZoDM8_D.js";import{t as ve,s as re}from"./great-hall-CLzzeoPO.js";import{p as ne}from"./street-life-CqPZC9zx.js";import{s as ge,c as xe,t as Xe,p as et}from"./hall-folk-eC2P0uma.js";import{s as tt,l as at}from"./street-random-BXc0GSDN.js";import{r as ot,n as st,f as rt,b as nt}from"./footpath-DiNfnb0w.js";import{s as it}from"./walk-cycle-CcyE3luB.js";const lt=1024,ct=360,ft=2.9224,pt={width:lt,height:ct,peak:ft},w={floor:0,wall:1,ceiling:2,beam:3,lamp:4,steel:5,rubber:6,stone:7,column:9,brown:10,ribbed:11,vault:12,tread:15,rock:16},dt=`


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
}`,mt=`
uniform vec2 lightSize;uniform vec3 colours[18];
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
#ifdef TREADS
${dt}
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
}`,v=e=>e.toFixed(3),ie=({west:e,east:t,north:o,south:i})=>`vec4(${[e,t,o,i].map(v).join(",")})`,ut=`
uniform sampler2D baked,minerals;uniform float peak;uniform vec3 eyeAt;
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
bool within(vec2 p,vec4 b){return p.x>b.x&&p.x<b.y&&p.y>b.z&&p.y<b.w;}

float rows(vec2 q,vec4 across,vec3 along,float blur){
float w=abs(mod(q.y-across.x+.5*across.y,across.y)-.5*across.y)-across.z,u=mod(q.x-along.x,along.y);
float side=1.-smoothstep(-.5*blur,.5*blur,w),run=smoothstep(-.5*blur,.5*blur,min(u,along.z-u));
return side*run*min(1.,2.4*across.z/blur+.25);
}

vec3 mirrored(vec3 p,vec3 r){
float top=2.05;vec4 across=vec4(${v(ae.north+.9)},1.675,.1,0.);vec3 along=vec3(${v(ae.west+2.75)},4.2,2.9);
vec4 room=${ie(ae)};
if(p.y>-.9){top=3.33;across=vec4(${v(X.north+1.5)},2.8,.07,0.);along=vec3(${v(X.west+.6)},3.1,2.5);room=${ie(X)};}
else if(p.y>-3.){top=2.14;across=vec4(${v(K.north+1.8)},4.2,.08,0.);along=vec3(${v(K.west+1.2)},3.6,2.6);room=${ie(K)};}
else if(p.y<-20.){top=-18.86;across=vec4(${v(O.north+1.6)},2.55,.07,0.);along=vec3(${v(S.west+.8)},9.,3.5);room=vec4(-140.,${v(S.foot)},${v(O.north)},${v(O.south)});}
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
vec2 q=at.xz-vec2(${v(oe.u)},${v(oe.w)});float r=length(q)/${v(oe.radius)};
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
}`,ht=34,le=e=>(ue[e][0]+ue[e][1])/2,B=A.lanes.find(({way:e})=>e>0).w,G=A.lanes.find(({way:e})=>e<0).w,Y=j.lanes.find(({way:e})=>e>0).w,ye=j.lanes.filter(({way:e})=>e<0).map(({w:e})=>e),be=[[-22.6,11.2],[-8,7.3],[3.5,11.3],[12,7.4],[-3,11.3]];function wt(e,t,o){const[i,l]=be[e%be.length],f=[i+2*t()-1,l],c=.5*t(),p=ye[e%ye.length],s=le(p<34?0:p<36?1:4),r=[-105-9*t(),31.5+8*t()],a=[-50+14*t(),27+20*t()],g=U.open?[{walk:[[A.to-.1,B],[-28,B],[-38,32.5+7*t()],[-52,35.5+t()],[-59.5,Y],[j.from+.1,Y]]},{ride:j,w:Y,way:1},{walk:[[j.to-.1,Y],[-96.6,Y],[-98.2,le(3)],[-100.6,le(3)],[-103,36],r]},{wait:15+90*t(),at:r,turn:t()<.5?0:Math.PI},{walk:[r,[-102.6,s],[-100.6,s],[-98.2,s],[-96.6,p],[j.to-.1,p]]},{ride:j,w:p,way:-1},{walk:[[j.from+.1,p],[-59.5,p],[-50,38.6+2*t()],[-36,37.5+3*t()],[-28.4,G],[A.to-.1,G]]}]:[{walk:[[A.to-.1,B],[-28,B],[-36,32.5+7*t()],a]},{wait:20+60*t(),at:a,turn:6*t()},{walk:[a,[-36,37.5+3*t()],[-28.4,G],[A.to-.1,G]]}],b=[{wait:8+40*t(),at:f,turn:l>9?Math.PI:0},{walk:[f,[-14.9-c,10.4],[-14.9-c,14],[-14.9-c,21],[-15-c,31],[-16.4,B],[A.from+.1,B]]},{ride:A,w:B,way:1},...g,{ride:A,w:G,way:-1},{walk:[[A.from+.1,G],[-16.2,G],[-13+c,32],[-12.7+c,21],[-12.7+c,14],[-12.7+c,10.4],f]}],d=1.15+.35*t();o.speed=d;const y=it(o);let h=0;for(const m of b){if(m.walk){const u=Xe(m.walk);m.path=rt({length:u.length,place:(F,z)=>et(u,F,z)},{find:gt,height:ze,speed:d,cycle:y})}m.lasts=m.path?m.path.lasts:m.ride?nt(m.ride):m.wait,m.starts=h,h+=m.lasts}return{legs:b,total:h,speed:d,shift:h*t()}}function ze([e,t]){return e<j.to?D.platform:e<A.to?D.compass:t<_.from+_.steps*_.tread/2?D.tunnel:D.deck}const vt={p:_.from+_.steps*_.tread,q:_.from,low:D.deck,high:D.tunnel,count:_.steps,first:0},gt=([e,t])=>e>_.west&&e<_.east?{flight:vt,a:t}:void 0;function xt(){let e,t;const o=[],i=[0,0],l=[0,0],f={u:0,y:0,settled:0},c=()=>Array.from({length:ht},(p,s)=>{const r=tt(at([s,1982]));r();const a=Ye({attendance:Ne(s*7+3),locked:!0,ground:0,phase:r(),size:.92+.12*r(),skin:Math.sqrt(r()),hair:r(),choice:r(),coat:xe[Math.floor(r()*xe.length)]});return a.idles=r()<.6?ne.phone:ne.waiting,a.way=wt(s,r,a),a.stepping=st(),a});return function(s,r){o.length=0,t!==U.open&&(t=U.open,e=c());for(const a of e){const{legs:g,total:b,speed:d,shift:y}=a.way,h=(s+y)%b;let m=g.length-1;for(;g[m].starts>h;)m--;const u=g[m],F=h-u.starts;let z,$,L=0,q=1,P,k=0;if(a.feet=void 0,u.path){const{length:x,along:H,step:I,place:J}=u.path,T=H(F);if(J(T,i),J(Math.min(x,T+.3),l),[z,$]=i,x-T<.3){const W=J(x-.3,l);L=z-W[0],q=$-W[1]}else L=l[0]-z,q=l[1]-$;P=I(T,a.feet=a.stepping),k=Math.min(ge(F/.6),ge((u.lasts-F)/.6)),a.phase=a.feet.phase}else if(u.ride)ot(u.ride,u.way,F,s-F,f),z=f.u,P=f.y,$=u.w+.12*f.settled,L=-u.way,q=0;else{[z,$]=u.at,P=ze(u.at);const x=u.turn+.35*Math.sin(s*.05+y);L=Math.sin(x),q=Math.cos(x)}const R=Math.hypot(L,q)||1,[C,Z]=ve(z,$),[Q,n]=ve(z+L/R,$+q/R),M=Math.atan2(Q-C,n-Z);a.dir=M,a.dx=Math.sin(M),a.dz=Math.cos(M),a.walk=k,a.rested=1-k,a.prop=k<.5&&!u.ride?a.idles:ne.none,a.vx=a.dx*d*k,a.vz=a.dz*d*k,a.px=a.ax=C,a.pz=a.az=Z,a.y=P,a.ground=0,a.gaze=.4*Math.sin(s*.17+y)*(1-k),a.dt=0,a.time=s,a.wanted=a.attendance<r,o.push(a)}return o}}const yt=[[.8,.795,.77],[.74,.745,.735],[.2,.2,.205],[.15,.15,.155],[1,1,1],[.52,.535,.54],[.035,.036,.038],[.46,.45,.435],[.5,.6,.6],[.74,.73,.7],[.29,.185,.12],[.115,.115,.12],[.72,.72,.7],[.125,.125,.13],[.85,.66,.12],[.16,.165,.17],[.4,.385,.36],[.42,.34,.13]].map(e=>new te(...e));async function Me(e){const t=await We(e);if(!t.ok)throw Error(e+" "+t.status);const o=await createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),i=ke(new De(o));return i.format=Le,i.minFilter=i.magFilter=qe,i.generateMipmaps=i.flipY=!1,i.needsUpdate=!0,i}function bt(e){const t=[],o=[],i=[],l=[];for(const c of e)for(let p=-1;p<=c.steps;p++){const{x:s,y:r,w:a,h:g}=c.chart;for(const b of[0,1]){const d=t.length/4;for(const[y,h]of b?[[1,0],[1,1]]:[[0,0],[1,0]])for(const m of[-1,1])t.push(c.flight,c.way,c.w,c.half),o.push(p,y,m,h),i.push(b?-Math.max(s,.001):s,r,a,g);l.push(d,d+2,d+1,d+1,d+2,d+3)}}const f=new fe;f.setAttribute("position",new V(new Uint8Array(t.length/4*3),3));for(const[c,p]of Object.entries({lane:t,step:o,chart:i}))f.setAttribute(c,new V(new Float32Array(p),4));return f.setIndex(l),f}function Ae(){const e=document.createElement("canvas"),t=e.getContext("2d");e.width=1024,e.height=384;const o=(l,f,c,p,s,r)=>{t.font=p,t.fillStyle=s,t.fillText(l,f,c,r)};t.textBaseline="middle";for(const l of[0,1,2])t.fillStyle="#eef0ee",t.fillRect(0,l*128,1024,128),t.fillStyle="#d2182a",t.fillRect(0,l*128,1024,74);o("Rautatientori",190,39,"bold 44px Arial","#fff"),o("Järnvägstorget",486,39,"44px Arial","#fff"),o("Central Railway Station",795,40,"italic 30px Arial","#fff",220),o("Metro",100,167,"bold 46px Arial","#fff"),o("Rautatientori  Järnvägstorget",262,167,"38px Arial","#fff"),t.fillStyle="#fff",t.fillRect(16,138,58,54),o("M",23,167,"bold 50px Arial","#d2182a"),o("↓",26,229,"bold 44px Arial","#17305a"),o("Ulos",100,295,"bold 46px Arial","#fff"),o("Ut   Exit",218,295,"44px Arial","#fff");for(const[l,f]of["K","L"].entries())t.fillStyle="#17305a",t.fillRect(100+l*74,336,58,44),o(f,116+l*74,360,"bold 36px Arial","#fff");o("↑",26,359,"bold 44px Arial","#17305a");const i=ke(new Ee(e));return i.anisotropy=4,i}function kt(e){const t=[],o=[],i=[];for(const{at:f,way:[c,p],size:[s,r],row:a,part:[g,b]=[0,1]}of e){const d=t.length/3;for(const[y,h]of[[0,0],[1,0],[1,1],[0,1]])t.push(f[0]+c*s*y,f[1]+r*h,f[2]+p*s*y),o.push(g+(b-g)*y,1-(a+1-h)/3);i.push(d,d+1,d+2,d,d+2,d+3)}const l=new fe;return l.setAttribute("position",new de(t,3)),l.setAttribute("uv",new de(o,2)),l.setIndex(i),l}const $e=(e=null)=>Oe(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-xNqNfzbI.js",import.meta.url),{type:"module"}),e,e?[e]:[]);function ce(e,t=e.inner){const o=new fe;return o.setAttribute("position",new V(e.position,3)),o.setAttribute("normal",new V(e.normal,3,!0)),o.setAttribute("lit",new V(e.lit,2)),o.setAttribute("finish",new V(e.ids,1)),o.setIndex(new V(e.index.slice(0,t),1)),o.computeBoundingSphere(),o}const Se=(e,t,o,i,l,f={})=>({minerals:Ke,baked:{value:e},peak:{value:t.peak},lightSize:{value:new Ie(t.width,t.height)},eyeAt:{value:o},colours:{value:yt.map((c,p)=>f[p]?new te(...f[p]):c)},belts:{value:i},ends:{value:l}}),ee=(e,t={},o=!1)=>new pe({vertexShader:mt,fragmentShader:ut,uniforms:e,defines:t,transparent:o,depthWrite:!o,side:Ce}),_e=(e,t)=>new N(kt(e),new pe({uniforms:{picture:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}"}));function Fe(){const e=new N(new Te(S.panes[1]-S.panes[0],2.6).rotateY(Math.PI/2),new pe({vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}"}));return e.position.set(S.west+.12,D.platform+1.3,(S.panes[0]+S.panes[1])/2),e}function Re(){const e=new Pe;return e.position.set(re.x,0,re.z),e.rotation.y=re.yaw,e.updateMatrixWorld(!0),e}async function zt(e,t,o){const[{solid:i,clear:l,treads:f,signs:c},p]=await Promise.all([$e(),Me("/metro-way-light.webp")]),s=Re(),r=new te,a=se.map(n=>new me(n.flat,n.run,n.depth,0)),g=Se(p,pt,r,a,se.map(n=>new me(n.from,n.to,n.high,n.low)));s.add(new N(ce(i),ee(g)),new N(ce(l),ee(g,{CLEAR:!0},!0)));const b=new N(bt(f),ee(g,{TREADS:!0})),d=s.children[0].geometry.boundingSphere,y=new Ge(new te(S.west,D.platform+2,O.middle),5),h=Ae(),m=_e(c,h),u=Fe();s.add(b,m,u);const F=[s.children[0],s.children[1],b,m];await he(),e.initTexture(p),await he(),e.initTexture(h),await we(e,s.children,t,1,o);const z=new Be().copy(s.matrixWorld).invert(),$=xt(),L=[],q=n=>!Je(r.y,n.y),P={inside:!1,speed:0,tunnel:1,hall:1,crowd:.35,escalators:Ue};let k,R=!1,C;function Z(){C=Ve(async()=>{const{platformHall:n}=await import("./metro-hall-YrdMvrT6.js");return{platformHall:n}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])).then(({platformHall:n})=>n(M=>{const x=[];for(const H of M)H.traverse(I=>{I.isMesh&&x.push(I)});return we(e,x,t,1,o)})),C.catch(n=>{console.warn("Platform hall unavailable",n),setTimeout(()=>{C=void 0},2e4)})}function Q(){E.walk(!1),E.sheltered=!1,E.place=void 0}return{group:s,open(){E.add(s),U.way={update:(...n)=>this.update(...n),people:$},k=Qe({...He,people:(n,M,x)=>R?$(M,x).filter(q):L})},update(n,M){r.copy(n).applyMatrix4(z);const{x,y:H,z:I}=r,J=H<D.platform+3&&(x<S.west-.5||I<O.north-.5||I>O.south+.5||x>S.east);for(const{geometry:W}of F)W.boundingSphere=J?y:d;u.visible=!U.open,R=n.y<3.6&&Ze(n.x,n.z,n.y)>-1/0,R&&!C&&Z();const T=R&&r.z>X.north+.4;E.walk(T),E.sheltered=R,P.tunnel=T?1:.6,P.hall=r.x<K.east+.1&&r.z>K.north?1:.6,E.place=R?P:void 0,se.forEach((W,je)=>{a[je].w=M/W.seconds%1})},away:Q,release(){k==null||k(),U.way=void 0,Q(),E.remove(s),p.dispose(),h.dispose();for(const{geometry:n,material:M}of s.children)n.dispose(),M.dispose()}}}const Pt=Object.freeze(Object.defineProperty({__proto__:null,lightMap:Me,metroMeshes:$e,metroWay:zt,partGeometry:ce,signPicture:Ae,signPlates:_e,slats:Fe,stationGroup:Re,wayMaterial:ee,wayUniforms:Se},Symbol.toStringTag,{value:"Module"}));export{Ae as a,Se as b,_e as c,Fe as d,Pt as e,w as f,Me as l,$e as m,ce as p,Re as s,ee as w};
