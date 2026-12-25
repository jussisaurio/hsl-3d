const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/metro-hall-B4fih2-f.js","assets/core-BkOVT5Ga.js","assets/kauppatori-C8aQz7XX.js","assets/three-B0yUZc18.js","assets/coach-_CHf2vE4.js","assets/metro-hall-f5Tsjgwh.js","assets/metro-D1B_8gBc.js","assets/vehicle-datum-BI5ijPIe.js","assets/index-D1hIROYf.js","assets/fleet-buffers-D9Jdkqx0.js","assets/portrait-sheet-8mCUkxw9.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/metro-cabin-DzcfUh4K.js","assets/metro-way-DY9BoG3K.js","assets/great-hall-_Rq4M2Pa.js","assets/street-life-CqPZC9zx.js","assets/hall-folk-zxqxhS-3.js","assets/walk-cycle-Z5atAvZa.js","assets/street-random-BXc0GSDN.js","assets/footpath-gf9E4Uiy.js"])))=>i.map(i=>d[i]);
import{cb as je,bc as De,K as Fe,cp as Pe,co as qe,aa as ne,ab as L,a8 as ie,D as Le,a9 as Ce,g as le,ac as U,b0 as Ee,an as fe,V as de,M as Te,cf as Ie}from"./core-BkOVT5Ga.js";import{g as Be,w as Ge}from"./kauppatori-C8aQz7XX.js";import{a as N,p as J,b as W,s as X,h as C,r as Z,c as M,f as D,d as H,l as E,g as _,i as pe,j as ee,e as Oe,w as Ue}from"./metro-way-DY9BoG3K.js";import{M as We,aA as Ve,cO as Je,aU as me,cP as ue,b6 as F,cQ as Ke,bK as He}from"./index-D1hIROYf.js";import{t as he,s as te}from"./great-hall-_Rq4M2Pa.js";import{p as ae}from"./street-life-CqPZC9zx.js";import{s as we,c as ve,t as Ye,p as Qe}from"./hall-folk-zxqxhS-3.js";import{s as Ne,l as Xe}from"./street-random-BXc0GSDN.js";import{r as Ze,n as et,f as tt,b as at}from"./footpath-gf9E4Uiy.js";import{s as ot}from"./walk-cycle-Z5atAvZa.js";const st=1024,rt=360,nt=2.9223,it={width:st,height:rt,peak:nt},w={floor:0,wall:1,ceiling:2,beam:3,lamp:4,steel:5,rubber:6,stone:7,column:9,brown:10,ribbed:11,vault:12,tread:15,rock:16},lt=`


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
}`,ct=`
uniform vec2 lightSize;uniform vec3 colours[18];
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
#ifdef TREADS
${lt}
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
}`,v=e=>e.toFixed(3),oe=({west:e,east:t,north:o,south:r})=>`vec4(${[e,t,o,r].map(v).join(",")})`,ft=`
uniform sampler2D baked,minerals;uniform float peak;uniform vec3 eyeAt;
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
bool within(vec2 p,vec4 b){return p.x>b.x&&p.x<b.y&&p.y>b.z&&p.y<b.w;}

float rows(vec2 q,vec4 across,vec3 along,float blur){
float w=abs(mod(q.y-across.x+.5*across.y,across.y)-.5*across.y)-across.z,u=mod(q.x-along.x,along.y);
float side=1.-smoothstep(-.5*blur,.5*blur,w),run=smoothstep(-.5*blur,.5*blur,min(u,along.z-u));
return side*run*min(1.,2.4*across.z/blur+.25);
}

vec3 mirrored(vec3 p,vec3 r){
float top=2.05;vec4 across=vec4(${v(N.north+.9)},1.675,.1,0.);vec3 along=vec3(${v(N.west+2.75)},4.2,2.9);
vec4 room=${oe(N)};
if(p.y>-.9){top=3.33;across=vec4(${v(J.north+1.5)},2.8,.07,0.);along=vec3(${v(J.west+.6)},3.1,2.5);room=${oe(J)};}
else if(p.y>-3.){top=2.14;across=vec4(${v(W.north+1.8)},4.2,.08,0.);along=vec3(${v(W.west+1.2)},3.6,2.6);room=${oe(W)};}
else if(p.y<-20.){top=-18.86;across=vec4(${v(X.north+1.6)},2.55,.07,0.);along=vec3(${v(C.west+.8)},9.,3.5);room=vec4(-140.,${v(C.foot)},${v(X.north)},${v(X.south)});}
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
vec2 q=at.xz-vec2(${v(Z.u)},${v(Z.w)});float r=length(q)/${v(Z.radius)};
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

vec2 brick=flat2/vec2(.15,.15),aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5,fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
vec2 line=smoothstep(.47-aa,vec2(.5),cut);
c*=1.+(1.1*each-.4*max(line.x,line.y))*fade+.2*cloud;mirror=.5;
}else if(kind==${w.ribbed}.){
float rib=fract((w.x>w.z?at.z:at.x)/.16),aa=fwidth((w.x>w.z?at.z:at.x)/.16);
c*=1.+.5*cos(rib*6.283)*(1.-smoothstep(.25,.8,aa));
}else if(kind==${w.rock}.){

float pit=texture2D(minerals,flat2*.9).r-.5,wash=texture2D(minerals,flat2/7.).r-.5;
c*=1.+(1.1*grain+.8*pit)*near+.35*cloud+.4*wash;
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
}`,dt=34,se=e=>(pe[e][0]+pe[e][1])/2,P=M.lanes.find(({way:e})=>e>0).w,q=M.lanes.find(({way:e})=>e<0).w,O=D.lanes.find(({way:e})=>e>0).w,ge=D.lanes.filter(({way:e})=>e<0).map(({w:e})=>e),xe=[[-22.6,11.2],[-8,7.3],[3.5,11.3],[12,7.4],[-3,11.3]];function pt(e,t,o){const[r,n]=xe[e%xe.length],c=[r+2*t()-1,n],i=.5*t(),f=ge[e%ge.length],s=se(f<34?0:f<36?1:4),l=[-105-9*t(),31.5+8*t()],a=[-50+14*t(),27+20*t()],u=H.open?[{walk:[[M.to-.1,P],[-28,P],[-38,32.5+7*t()],[-52,35.5+t()],[-59.5,O],[D.from+.1,O]]},{ride:D,w:O,way:1},{walk:[[D.to-.1,O],[-96.6,O],[-98.2,se(3)],[-100.6,se(3)],[-103,36],l]},{wait:15+90*t(),at:l,turn:t()<.5?0:Math.PI},{walk:[l,[-102.6,s],[-100.6,s],[-98.2,s],[-96.6,f],[D.to-.1,f]]},{ride:D,w:f,way:-1},{walk:[[D.from+.1,f],[-59.5,f],[-50,38.6+2*t()],[-36,37.5+3*t()],[-28.4,q],[M.to-.1,q]]}]:[{walk:[[M.to-.1,P],[-28,P],[-36,32.5+7*t()],a]},{wait:20+60*t(),at:a,turn:6*t()},{walk:[a,[-36,37.5+3*t()],[-28.4,q],[M.to-.1,q]]}],g=[{wait:8+40*t(),at:c,turn:n>9?Math.PI:0},{walk:[c,[-14.9-i,10.4],[-14.9-i,14],[-14.9-i,21],[-15-i,31],[-16.4,P],[M.from+.1,P]]},{ride:M,w:P,way:1},...u,{ride:M,w:q,way:-1},{walk:[[M.from+.1,q],[-16.2,q],[-13+i,32],[-12.7+i,21],[-12.7+i,14],[-12.7+i,10.4],c]}],p=1.15+.35*t();o.speed=p;const R=ot(o);let b=0;for(const m of g){if(m.walk){const h=Ye(m.walk);m.path=tt({length:h.length,place:(j,x)=>Qe(h,j,x)},{find:ut,height:ye,speed:p,cycle:R})}m.lasts=m.path?m.path.lasts:m.ride?at(m.ride):m.wait,m.starts=b,b+=m.lasts}return{legs:g,total:b,speed:p,shift:b*t()}}function ye([e,t]){return e<D.to?E.platform:e<M.to?E.compass:t<_.from+_.steps*_.tread/2?E.tunnel:E.deck}const mt={p:_.from+_.steps*_.tread,q:_.from,low:E.deck,high:E.tunnel,count:_.steps,first:0},ut=([e,t])=>e>_.west&&e<_.east?{flight:mt,a:t}:void 0;function ht(){let e,t;const o=[],r=[0,0],n=[0,0],c={u:0,y:0,settled:0},i=()=>Array.from({length:dt},(f,s)=>{const l=Ne(Xe([s,1982]));l();const a=We({attendance:Ve(s*7+3),locked:!0,ground:0,phase:l(),size:.92+.12*l(),skin:Math.sqrt(l()),hair:l(),choice:l(),coat:ve[Math.floor(l()*ve.length)]});return a.idles=l()<.6?ae.phone:ae.waiting,a.way=pt(s,l,a),a.stepping=et(),a});return function(s,l){o.length=0,t!==H.open&&(t=H.open,e=i());for(const a of e){const{legs:u,total:g,speed:p,shift:R}=a.way,b=(s+R)%g;let m=u.length-1;for(;u[m].starts>b;)m--;const h=u[m],j=b-h.starts;let x,k,y=0,z=1,T,A=0;if(a.feet=void 0,h.path){const{length:B,along:_e,step:Re,place:Q}=h.path,V=_e(j);if(Q(V,r),Q(Math.min(B,V+.3),n),[x,k]=r,B-V<.3){const ce=Q(B-.3,n);y=x-ce[0],z=k-ce[1]}else y=n[0]-x,z=n[1]-k;T=Re(V,a.feet=a.stepping),A=Math.min(we(j/.6),we((h.lasts-j)/.6)),a.phase=a.feet.phase}else if(h.ride)Ze(h.ride,h.way,j,s-j,c),x=c.u,T=c.y,k=h.w+.12*c.settled,y=-h.way,z=0;else{[x,k]=h.at,T=ye(h.at);const B=h.turn+.35*Math.sin(s*.05+R);y=Math.sin(B),z=Math.cos(B)}const d=Math.hypot(y,z)||1,[$,S]=he(x,k),[G,I]=he(x+y/d,k+z/d),Y=Math.atan2(G-$,I-S);a.dir=Y,a.dx=Math.sin(Y),a.dz=Math.cos(Y),a.walk=A,a.rested=1-A,a.prop=A<.5&&!h.ride?a.idles:ae.none,a.vx=a.dx*p*A,a.vz=a.dz*p*A,a.px=a.ax=$,a.pz=a.az=S,a.y=T,a.ground=0,a.gaze=.4*Math.sin(s*.17+R)*(1-A),a.dt=0,a.time=s,a.wanted=a.attendance<l,o.push(a)}return o}}const wt=[[.8,.795,.77],[.74,.745,.735],[.2,.2,.205],[.15,.15,.155],[1,1,1],[.52,.535,.54],[.035,.036,.038],[.46,.45,.435],[.5,.6,.6],[.74,.73,.7],[.29,.185,.12],[.115,.115,.12],[.72,.72,.7],[.125,.125,.13],[.85,.66,.12],[.16,.165,.17],[.4,.385,.36],[.42,.34,.13]].map(e=>new le(...e));async function be(e){const t=await Be(e);if(!t.ok)throw Error(e+" "+t.status);const o=await createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=new je(o);return r.format=De,r.minFilter=r.magFilter=Fe,r.generateMipmaps=r.flipY=!1,r.needsUpdate=!0,r}function vt(e){const t=[],o=[],r=[],n=[];for(const i of e)for(let f=-1;f<=i.steps;f++){const{x:s,y:l,w:a,h:u}=i.chart;for(const g of[0,1]){const p=t.length/4;for(const[R,b]of g?[[1,0],[1,1]]:[[0,0],[1,0]])for(const m of[-1,1])t.push(i.flight,i.way,i.w,i.half),o.push(f,R,m,b),r.push(g?-Math.max(s,.001):s,l,a,u);n.push(p,p+2,p+1,p+1,p+2,p+3)}}const c=new ne;c.setAttribute("position",new L(new Uint8Array(t.length/4*3),3));for(const[i,f]of Object.entries({lane:t,step:o,chart:r}))c.setAttribute(i,new L(new Float32Array(f),4));return c.setIndex(n),c}function ke(){const e=document.createElement("canvas"),t=e.getContext("2d");e.width=1024,e.height=384;const o=(n,c,i,f,s,l)=>{t.font=f,t.fillStyle=s,t.fillText(n,c,i,l)};t.textBaseline="middle";for(const n of[0,1,2])t.fillStyle="#eef0ee",t.fillRect(0,n*128,1024,128),t.fillStyle="#d2182a",t.fillRect(0,n*128,1024,74);o("Rautatientori",190,39,"bold 44px Arial","#fff"),o("Järnvägstorget",486,39,"44px Arial","#fff"),o("Central Railway Station",795,40,"italic 30px Arial","#fff",220),o("Metro",100,167,"bold 46px Arial","#fff"),o("Rautatientori  Järnvägstorget",262,167,"38px Arial","#fff"),t.fillStyle="#fff",t.fillRect(16,138,58,54),o("M",23,167,"bold 50px Arial","#d2182a"),o("↓",26,229,"bold 44px Arial","#17305a"),o("Ulos",100,295,"bold 46px Arial","#fff"),o("Ut   Exit",218,295,"44px Arial","#fff");for(const[n,c]of["K","L"].entries())t.fillStyle="#17305a",t.fillRect(100+n*74,336,58,44),o(c,116+n*74,360,"bold 36px Arial","#fff");o("↑",26,359,"bold 44px Arial","#17305a");const r=new qe(e);return r.anisotropy=4,r}function gt(e){const t=[],o=[],r=[];for(const{at:c,way:[i,f],size:[s,l],row:a}of e){const u=t.length/3;for(const[g,p]of[[0,0],[1,0],[1,1],[0,1]])t.push(c[0]+i*s*g,c[1]+l*p,c[2]+f*s*g),o.push(g,1-(a+1-p)/3);r.push(u,u+1,u+2,u,u+2,u+3)}const n=new ne;return n.setAttribute("position",new fe(t,3)),n.setAttribute("uv",new fe(o,2)),n.setIndex(r),n}const ze=(e=null)=>Ge(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-DBquOaqo.js",import.meta.url),{type:"module"}),e,e?[e]:[]);function re(e,t=e.inner){const o=new ne;return o.setAttribute("position",new L(e.position,3)),o.setAttribute("normal",new L(e.normal,3,!0)),o.setAttribute("lit",new L(e.lit,2)),o.setAttribute("finish",new L(e.ids,1)),o.setIndex(new L(e.index.slice(0,t),1)),o.computeBoundingSphere(),o}const Me=(e,t,o,r,n,c={})=>({minerals:Je,baked:{value:e},peak:{value:t.peak},lightSize:{value:new Ce(t.width,t.height)},eyeAt:{value:o},colours:{value:wt.map((i,f)=>c[f]?new le(...c[f]):i)},belts:{value:r},ends:{value:n}}),K=(e,t={},o=!1)=>new ie({vertexShader:ct,fragmentShader:ft,uniforms:e,defines:t,transparent:o,depthWrite:!o,side:Le}),Ae=(e,t)=>new U(gt(e),new ie({uniforms:{picture:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}"}));function $e(){const e=new U(new Ee(C.panes[1]-C.panes[0],2.6).rotateY(Math.PI/2),new ie({vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}"}));return e.position.set(C.west+.12,E.platform+1.3,(C.panes[0]+C.panes[1])/2),e}function Se(){const e=new Pe;return e.position.set(te.x,0,te.z),e.rotation.y=te.yaw,e.updateMatrixWorld(!0),e}async function xt(e,t,o){const[{solid:r,clear:n,treads:c,signs:i},f]=await Promise.all([ze(),be("/metro-way-light.webp")]),s=Se(),l=new le,a=ee.map(d=>new de(d.flat,d.run,d.depth,0)),u=Me(f,it,l,a,ee.map(d=>new de(d.from,d.to,d.high,d.low)));s.add(new U(re(r),K(u)),new U(re(n),K(u,{CLEAR:!0},!0)));const g=new U(vt(c),K(u,{TREADS:!0}));g.frustumCulled=!1;const p=ke(),R=Ae(i,p),b=$e();s.add(g,R,b),await me(),e.initTexture(f),await me(),e.initTexture(p),await ue(e,s.children,t,1,o);const m=new Te().copy(s.matrixWorld).invert(),h=ht(),j=[],x={inside:!1,speed:0,tunnel:1,hall:1,crowd:.35,escalators:Oe};let k,y=!1,z;function T(){z=Ie(async()=>{const{platformHall:d}=await import("./metro-hall-B4fih2-f.js");return{platformHall:d}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])).then(({platformHall:d})=>d($=>{const S=[];for(const G of $)G.traverse(I=>{I.isMesh&&S.push(I)});return ue(e,S,t,1,o)})),z.catch(d=>{console.warn("Platform hall unavailable",d),setTimeout(()=>{z=void 0},2e4)})}function A(){F.walk(!1),F.sheltered=!1,F.place=void 0}return{group:s,open(){F.add(s),k=He({...Ue,people:(d,$,S)=>y?h($,S):j})},update(d,$){l.copy(d).applyMatrix4(m),b.visible=!H.open,y=d.y<3.6&&Ke(d.x,d.z,d.y)>-1/0,y&&!z&&T();const S=y&&l.z>J.north+.4;F.walk(S),F.sheltered=y,x.tunnel=S?1:.6,x.hall=l.x<W.east+.1&&l.z>W.north?1:.6,F.place=y?x:void 0,ee.forEach((G,I)=>{a[I].w=$/G.seconds%1})},away:A,release(){k==null||k(),A(),F.remove(s),f.dispose(),p.dispose();for(const{geometry:d,material:$}of s.children)d.dispose(),$.dispose()}}}const jt=Object.freeze(Object.defineProperty({__proto__:null,lightMap:be,metroMeshes:ze,metroWay:xt,partGeometry:re,signPicture:ke,signPlates:Ae,slats:$e,stationGroup:Se,wayMaterial:K,wayUniforms:Me},Symbol.toStringTag,{value:"Module"}));export{ke as a,Me as b,Ae as c,$e as d,jt as e,w as f,be as l,ze as m,re as p,Se as s,K as w};
