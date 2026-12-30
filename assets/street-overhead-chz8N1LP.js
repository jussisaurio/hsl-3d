import{bi as y,ap as G,ar as I}from"./index-CIiZ4WUF.js";import{f as e,a as p,s as q,b as S}from"./signal-plan-bpBFoWa2.js";import{af as M,D as P,ah as z,B as F,cw as j,ag as C,cx as g,cv as L,F as _,cy as D,ck as x,cm as N,a as T}from"./core-ChOuTcgi.js";import{e as V,b as R,f as O,a3 as w,n as U,U as H,d as W,t as k,g as X}from"./kauppatori-BnQPiCH8.js";import{b as B}from"./three-DwJn2kg-.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./carriage-materials-DwkqJ94K.js";function E({vertices:a,index:i,sphere:t}){const o=new F,c=new j(a,S);t&&(o.boundingSphere=I(t)),o.setIndex(new C(i,1));for(const[s,f,r]of[["position",3,0],["normal",3,3],["fixture",4,6]])o.setAttribute(s,new g(c,f,r));return o}function le(a){const i={value:0},t=new M({uniforms:{daylight:B,junctionTime:i,...O},side:P,vertexShader:`
attribute vec4 fixture;
varying vec4 lamp;
varying vec3 vNormal,world;
void main(){
lamp=fixture;world=position;vNormal=normal;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);

float k=floor(fixture.x+.5);
bool lens=${[e.red,e.amber,e.green,e.wait,e.walk,e.tramStop,e.tramReady,e.tramGo].map(l=>`k==${l}.`).join("||")};
if(lens&&dot(normal,cameraPosition-position)<=0.)gl_Position=vec4(2.,2.,2.,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float junctionTime;
varying vec4 lamp;
varying vec3 vNormal,world;
  ${V}
  ${R}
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
}`}),o=new Map;function c(l,m){var n;if(m){o.set(l,{packet:m});return}const d=(n=o.get(l))==null?void 0:n.mesh;if(o.delete(l),d)try{a.remove(d),w.delete(d)}finally{d.geometry.dispose()}}function s(l){if(!l.mesh){const{vertices:m,index:d}=l.packet,n=new z(E(l.packet),t);U(n,H(m,S,d),void 0,!0),w.add(n),n.layers.enable(1),G(n),n.visible=!1,l.mesh=n,a.add(n)}return l.mesh}function f(l,m,d,n){var h;i.value=q(n);for(const v of o.values()){const b=(h=v.mesh)==null?void 0:h.visible;y(d,495,b,50)&&y($(v.packet.bounds,l,m),350,b,55)?s(v).visible=!0:v.mesh&&(v.mesh.visible=!1)}}function r(l,m,d){for(const n of o.values())n.mesh||$(n.packet.bounds,l,m)>700||d(s(n))}return{register:c,update:f,warm:r}}function $({minX:a,minZ:i,maxX:t,maxZ:o},c,s){return Math.hypot(Math.max(a-c,0,c-t),Math.max(i-s,0,s-o))}const A=new T,J=new M({uniforms:{daylight:B,viewport:{value:A}},transparent:!0,side:P,forceSinglePass:!0,vertexShader:`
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
}`}),u=8;function K(a){const i=new Float32Array(Math.ceil(a.length/8/u)*6);for(let t=0;t<i.length;t+=6)for(let o=0;o<3;o++){let c=1/0,s=-1/0;const f=t/6*u*8;for(let r=f;r<Math.min(a.length,f+u*8);r+=8)c=Math.min(c,a[r+o],a[r+3+o]),s=Math.max(s,a[r+o],a[r+3+o]);i[t+o]=c-1,i[t+3+o]=s+1}return i}function ce(a,i){if(!(i!=null&&i.length))return;const t=new L;t.setAttribute("position",new _([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),t.setIndex([0,1,2,2,3,0]);const o=new D(i,8);t.instanceCount=i.length/8,t.setAttribute("startPoint",new g(o,3,0)),t.setAttribute("endPoint",new g(o,3,3)),t.setAttribute("gauge",new g(o,2,6));const c=new x().setFromBufferAttribute(t.attributes.startPoint);c.union(new x().setFromBufferAttribute(t.attributes.endPoint));let s=0;for(let r=0;r<t.instanceCount;r++)s=Math.max(s,t.attributes.gauge.getX(r));t.boundingSphere=c.expandByScalar(s/2).getBoundingSphere(new N);const f=new z(t,J);f.renderOrder=W.wires,f.position.set(a.x*k,0,a.y*k),X(f,u,r=>r.getDrawingBufferSize(A).multiplyScalar(r.drawnShare||1),311)(K(i)),f.visible=!1,a.group.add(f),a.wires=f}export{ce as mountCatenary,le as signals};
