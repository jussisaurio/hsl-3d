import{bt as x,ap as q,ar as F}from"./index-EQ6oLl0X.js";import{f as e,a as p,s as j,b as S}from"./signal-plan-bpBFoWa2.js";import{af as M,D as P,ah as z,B as C,cw as L,ag as _,cx as g,cv as D,F as N,cy as T,ck as w,cm as V,a as R}from"./core-ChOuTcgi.js";import{e as O,b as U,f as H,a0 as k,n as W,U as X,d as E,t as $,g as J}from"./kauppatori-CjxHMb_m.js";import{b as B}from"./three-kWXabk0O.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";function K({vertices:i,index:r,sphere:o}){const t=new C,m=new L(i,S);o&&(t.boundingSphere=F(o)),t.setIndex(new _(r,1));for(const[c,f,s]of[["position",3,0],["normal",3,3],["fixture",4,6]])t.setAttribute(c,new g(m,f,s));return t}function de(i){const r={value:0},o=new M({uniforms:{daylight:B,junctionTime:r,...H},side:P,vertexShader:`
attribute vec4 fixture;
varying vec4 lamp;
varying vec3 vNormal,world;
void main(){
lamp=fixture;world=position;vNormal=normal;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);

float k=floor(fixture.x+.5);
bool lens=${[e.red,e.amber,e.green,e.wait,e.walk,e.tramStop,e.tramReady,e.tramGo].map(a=>`k==${a}.`).join("||")};
if(lens&&dot(normal,cameraPosition-position)<=0.)gl_Position=vec4(2.,2.,2.,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float junctionTime;
varying vec4 lamp;
varying vec3 vNormal,world;
  ${O}
  ${U}
float link(vec2 p,vec2 a,vec2 b){
vec2 d=b-a;
return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));
}
float person(vec2 p,float walk){
float torso=link(p,vec2(0.,.32),vec2(.01,-.13))-.132;
float head=length(p-vec2(.0,.56))-.148;
float arms=link(vec2(abs(p.x),p.y),vec2(.09,.28),vec2(.215+.13*walk,-.07+.06*walk))-.063;
float legs=link(vec2(abs(p.x),p.y),vec2(.056,-.12),vec2(.091+.27*walk,-.65))-.081;
return min(min(torso,head),min(arms,legs));
}
void main(){
vec3 n=normalize(vNormal),eye=cameraPosition-world;
float k=floor(lamp.x+.5),d=length(eye);
bool hood=k>=${e.hood}.;
if(hood)k-=${e.hood}.;
float shade=daylight?exposureAt(world,n,1.):0.;
float light=daylight?.59+.54*max(0.,dot(n,sunVector))*shade+.11*n.y:.24+.13*n.y;
vec3 c=k==${e.metal}.?vec3(.49,.53,.55):k==${e.trim}.?vec3(.87,.86,.81):k==${e.button}.?vec3(.91,.594,.056):vec3(.093,.116,.135);
if(hood)c=vec3(.093,.116,.135);
c*=light;
if(k==${e.metal}.)c+=.21*shade*pow(max(0.,dot(normalize(eye),reflect(-sunVector,n))),26.);
bool tram=k==${e.tramStop}.||k==${e.tramReady}.||k==${e.tramGo}.;
bool pedestrian=k==${e.wait}.||k==${e.walk}.;
bool motor=k==${e.red}.||k==${e.amber}.||k==${e.green}.;
if(motor||tram||pedestrian){
const float period=float(${p.period});
bool side=lamp.y<0.;
float t=mod(junctionTime-abs(lamp.y)-(side?float(${p.sideStart}):0.),period);
float stop=side?float(${p.sideGreen}):float(${p.mainGreen});
bool red=t>=stop+float(${p.amber});
bool amber=(t>=stop&&!red)||t>period-float(${p.ready});
bool go=t>=stop+float(${p.pedestrianDelay})&&t<period-float(${p.pedestrianClearance});
bool on=k==${e.red}.||k==${e.tramStop}.?red:k==${e.amber}.||k==${e.tramReady}.?amber:pedestrian?(k==${e.walk}.?go:!go):t<stop;
vec3 tint=tram?vec3(1.,.959,.86):k==${e.red}.||k==${e.wait}.?vec3(1.,.061,.014):k==${e.amber}.?vec3(1.,.588,.013):vec3(.025,.96,.548);
if(hood){

if(on&&!gl_FrontFacing)c+=tint*(daylight?.20:.55)*exp(-1.35*(lamp.z+1.175));
}else{
vec2 p=lamp.zw/1.06;
float near=1.-smoothstep(15.,52.,d);
float icon=1.;
if(pedestrian)icon=1.-smoothstep(-.063,.063,person(p,k==${e.walk}.?1.:0.));
if(k==${e.tramReady}.)icon=1.-smoothstep(.059,.16,abs(p.y));
if(k==${e.tramGo}.)icon=1.-smoothstep(.059,.16,abs(p.x));
if(k==${e.tramStop}.){
vec2 q=p*sign(p.y);
icon=1.-smoothstep(.07,.17,abs(length(q-vec2(0.,.306))-.297)+step(.105,q.x)*step(.32,q.y));
}
float grille=.89+.11*cos(54.*p.x)*cos(54.*p.y)*near;

float bowl=dot(p,p);
c=vec3(.028,.034,.038)+.075*tint*(1.-.6*bowl);
vec2 g=p-vec2(-.30,.46);
c+=(daylight?vec3(.34,.40,.46):vec3(.05,.06,.08))*exp(-9.*dot(g,g))*near;
if(on)c+=tint*mix(1.,icon,near)*grille*(1.22-.42*bowl)*(daylight?1.62:2.7);
}
}
#ifdef SNOW
c=snowCap(c,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),t=new Map;function m(a,n){var u;const d=t.get(a);if((u=d==null?void 0:d.prepared)==null||u.geometry.dispose(),n){t.set(a,{packet:n});return}const l=d==null?void 0:d.mesh;if(t.delete(a),l)try{i.remove(l),k.delete(l)}finally{l.geometry.dispose()}}function c(a){const n=new z(K(a),o);return W(n,X(a.vertices,S,a.index),void 0,!0),n}function f(a){if(!a.mesh){const n=a.prepared??c(a.packet);a.prepared=void 0,k.add(n),n.layers.enable(1),q(n),n.visible=!1,a.mesh=n,i.add(n)}return a.mesh}function s(a,n,d,l){var u;r.value=j(l);for(const v of t.values()){const y=(u=v.mesh)==null?void 0:u.visible;x(d,495,y,50)&&x(b(v.packet.bounds,a,n),350,y,55)?f(v).visible=!0:v.mesh&&(v.mesh.visible=!1)}}function G(a,n,d){for(const l of t.values())if(!l.mesh&&!l.prepared&&b(l.packet.bounds,a,n)<350){l.prepared=c(l.packet),d==null||d(l.prepared);return}}function I(a,n,d){for(const l of t.values())l.mesh||b(l.packet.bounds,a,n)>700||d(f(l))}return{register:m,update:s,prepare:G,warm:I}}function b({minX:i,minZ:r,maxX:o,maxZ:t},m,c){return Math.hypot(Math.max(i-m,0,m-o),Math.max(r-c,0,c-t))}const A=new R,Q=new M({uniforms:{daylight:B,viewport:{value:A}},transparent:!0,side:P,forceSinglePass:!0,vertexShader:`
uniform vec2 viewport;
attribute vec3 startPoint,endPoint;
attribute vec2 gauge;
varying float offset,radius,category,visibility,along;
void main(){
along=position.x*distance(startPoint,endPoint);
vec3 a=(modelViewMatrix*vec4(startPoint,1.)).xyz;
vec3 b=(modelViewMatrix*vec4(endPoint,1.)).xyz;

if(a.z>=-.05&&b.z>=-.05){gl_Position=vec4(2.,2.,2.,1.);return;}
if(a.z>-.05)a=mix(a,b,(-.05-a.z)/(b.z-a.z));
if(b.z>-.05)b=mix(b,a,(-.05-b.z)/(a.z-b.z));
vec4 p=projectionMatrix*vec4(a,1.),q=projectionMatrix*vec4(b,1.);
vec2 axis=(q.xy/q.w-p.xy/p.w)*viewport;
vec2 side=vec2(-axis.y,axis.x)*inversesqrt(max(.0000001,dot(axis,axis)));
vec4 clip=mix(p,q,position.x);
radius=clamp(.25*viewport.y*projectionMatrix[1][1]*gauge.x/clip.w,.0,18.);
offset=(radius+.8)*position.y;
category=gauge.y;
visibility=1.-smoothstep(122.,310.,length(mix(a,b,position.x)));
clip.xy+=side*offset*2.*clip.w/viewport;
gl_Position=clip;
}`,fragmentShader:`
uniform bool daylight;
varying float offset,radius,category,visibility,along;
void main(){
float aa=clamp(fwidth(offset),.88,1.42);
float girth=radius;

float shed=.5+.5*cos(along*92.);
if(category>2.5)girth*=mix(.8,.58+.42*shed,1.-smoothstep(.25,.6,fwidth(along)*15.));
float cover=clamp((girth+.5*aa-abs(offset))/aa,0.,min(1.,2.*girth/aa));
float t=offset/max(.5,girth);
vec3 colour=daylight?vec3(.07,.085,.09)*skyLight:vec3(.031,.041,.058);
if(category>.5){

float glow=exp(-6.*(t+.27)*(t+.27)),rim=t*t*t*t;
vec3 steel=category>2.5?vec3(.15,.098,.072):category>1.5?vec3(.088,.103,.10):vec3(.125,.146,.143);
colour+=steel*(.80+glow*1.75+.55*rim)*(daylight?skyLight.g:.50);
if(category>2.5)colour+=vec3(.34,.33,.30)*glow*glow*(daylight?1.:.4);
if(!daylight)colour+=vec3(.045,.027,.012)*(.6+glow);
}else if(daylight)colour+=vec3(.05,.036,.022)*skyLight*(1.-min(1.,t*t));
if(cover*visibility<.03)discard;
gl_FragColor=vec4(colour,cover*visibility);
}`}),h=8;function Y(i){const r=new Float32Array(Math.ceil(i.length/8/h)*6);for(let o=0;o<r.length;o+=6)for(let t=0;t<3;t++){let m=1/0,c=-1/0;const f=o/6*h*8;for(let s=f;s<Math.min(i.length,f+h*8);s+=8)m=Math.min(m,i[s+t],i[s+3+t]),c=Math.max(c,i[s+t],i[s+3+t]);r[o+t]=m-1,r[o+3+t]=c+1}return r}function me(i,r){if(!(r!=null&&r.length))return;const o=new D;o.setAttribute("position",new N([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,2,3,0]);const t=new T(r,8);o.instanceCount=r.length/8,o.setAttribute("startPoint",new g(t,3,0)),o.setAttribute("endPoint",new g(t,3,3)),o.setAttribute("gauge",new g(t,2,6));const m=new w().setFromBufferAttribute(o.attributes.startPoint);m.union(new w().setFromBufferAttribute(o.attributes.endPoint));let c=0;for(let s=0;s<o.instanceCount;s++)c=Math.max(c,o.attributes.gauge.getX(s));o.boundingSphere=m.expandByScalar(c/2).getBoundingSphere(new V);const f=new z(o,Q);f.renderOrder=E.wires,f.position.set(i.x*$,0,i.y*$),J(f,h,s=>s.getDrawingBufferSize(A).multiplyScalar(s.drawnShare||1),311)(Y(r)),f.visible=!1,i.group.add(f),i.wires=f}export{me as mountCatenary,de as signals};
